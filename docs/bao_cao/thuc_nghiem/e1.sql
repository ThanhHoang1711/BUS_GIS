-- E1: so sánh 3 chiến lược chọn k vị trí trạm mới trên CÙNG tập ứng viên & cùng điểm số của fn_ungvien v2
--   G  = xebus.fn_ungvien (v2, tham lam: chọn tốt nhất rồi trừ phần đã phủ)
--   I  = chấm điểm độc lập: xếp theo điểm ban đầu, chỉ ràng buộc cách nhau ≥ 300 m (không trừ phần đã phủ)
--   R  = ngẫu nhiên trong các ứng viên có điểm > 0,05, cách nhau ≥ 300 m (30 hạt giống)
-- Thước đo chung: dân chưa được phục vụ nằm trong HỢP các vòng r (chồng lấn chỉ tính 1 lần) + công trình chưa PV được phủ.
-- Chạy trong giao dịch rồi ROLLBACK; chỉ tạo đối tượng tạm (pg_temp). Không ghi bảng nào.
\set ON_ERROR_STOP 1
BEGIN;
SET LOCAL client_min_messages = warning;

-- bước 1–3 của fn_ungvien v2 (chép nguyên điều kiện), lưu vào bảng tạm riêng e1_*
CREATE FUNCTION pg_temp.e1_chuanbi(p_vung geometry, p_bankinh double precision) RETURNS void LANGUAGE plpgsql AS $$
DECLARE v_vung_utm geometry := CASE WHEN p_vung IS NULL THEN NULL ELSE ST_Transform(p_vung, 32648) END;
BEGIN
    DROP TABLE IF EXISTS pg_temp.e1_thieu; DROP TABLE IF EXISTS pg_temp.e1_ct; DROP TABLE IF EXISTS pg_temp.e1_diem;
    CREATE TEMP TABLE e1_thieu AS
        SELECT p.makhu, p.danso, p.dientich_m2, p.chua_pv_utm AS gu
        FROM xebus.fn_phucvu_kdc(p_vung, p_bankinh) p
        WHERE p.tyle_phucvu < 0.8 AND NOT ST_IsEmpty(p.chua_pv_utm) AND p.danso > 0;
    CREATE INDEX ON e1_thieu USING gist (gu); ANALYZE e1_thieu;
    CREATE TEMP TABLE e1_ct AS
        SELECT c.macongtrinh, ST_Transform(c.geom, 32648) AS gu, (l.trongso * coalesce(c.mucdouutien, 1))::numeric AS diem
        FROM xebus.congtrinh c JOIN xebus.loaicongtrinh l USING (maloaicongtrinh)
        WHERE c.trangthai <> 'Ngừng hoạt động'
          AND (v_vung_utm IS NULL OR ST_DWithin(ST_Transform(c.geom, 32648), v_vung_utm, p_bankinh))
          AND NOT EXISTS (SELECT 1 FROM xebus.trambuyt s WHERE s.trangthai <> 'Ngừng hoạt động'
                            AND ST_DWithin(ST_Transform(s.geom, 32648), ST_Transform(c.geom, 32648), p_bankinh));
    CREATE INDEX ON e1_ct USING gist (gu); ANALYZE e1_ct;
    CREATE TEMP TABLE e1_diem (id serial PRIMARY KEY, nguon text, gu geometry, dan0 numeric, diem0 numeric, s0 numeric);
    INSERT INTO e1_diem (nguon, gu)
    SELECT 'Đường', pt.geom
    FROM (SELECT (ST_Dump(ST_Transform(d.geom, 32648))).geom AS g
          FROM xebus.doanduong d
          WHERE d.trangthai <> 'Ngừng hoạt động' AND xebus.fn_duong_dat_duoc_tram(d.tenduong)
            AND (v_vung_utm IS NULL OR ST_Intersects(ST_Transform(d.geom, 32648), v_vung_utm))
            AND (EXISTS (SELECT 1 FROM e1_thieu t WHERE ST_DWithin(t.gu, ST_Transform(d.geom, 32648), p_bankinh))
                 OR EXISTS (SELECT 1 FROM e1_ct c WHERE ST_DWithin(c.gu, ST_Transform(d.geom, 32648), p_bankinh)))) du
    CROSS JOIN LATERAL ST_Dump(CASE WHEN ST_Length(du.g) <= 150 THEN ST_LineInterpolatePoint(du.g, 0.5)
                                    ELSE ST_LineInterpolatePoints(du.g, 150 / ST_Length(du.g)) END) pt
    WHERE ST_Length(du.g) > 0 AND (v_vung_utm IS NULL OR ST_Intersects(pt.geom, v_vung_utm));
    INSERT INTO e1_diem (nguon, gu)
    SELECT 'Khu dân cư', ST_PointOnSurface((SELECT d.geom FROM ST_Dump(x.phan) d ORDER BY ST_Area(d.geom) DESC LIMIT 1))
    FROM e1_thieu t
    CROSS JOIN LATERAL (SELECT CASE WHEN v_vung_utm IS NULL THEN t.gu
                                    ELSE ST_CollectionExtract(ST_Intersection(t.gu, v_vung_utm), 3) END AS phan) x
    WHERE NOT ST_IsEmpty(x.phan) AND NOT EXISTS (SELECT 1 FROM e1_diem u WHERE ST_DWithin(u.gu, t.gu, p_bankinh));
    DELETE FROM e1_diem u
    WHERE EXISTS (SELECT 1 FROM xebus.trambuyt s WHERE s.trangthai <> 'Ngừng hoạt động'
                    AND ST_DWithin(ST_Transform(s.geom, 32648), u.gu, 300))
       OR xebus.fn_tren_mat_nuoc(ST_Transform(u.gu, 4326));
    CREATE INDEX ON e1_diem USING gist (gu);
    -- điểm ban đầu (giống vòng chọn đầu tiên của v2)
    UPDATE e1_diem d SET dan0 = coalesce(dm.dan, 0), diem0 = coalesce(ct.diem, 0),
                         s0 = round((3 * coalesce(dm.dan, 0) / 1000.0 + coalesce(ct.diem, 0))::numeric, 2)
    FROM e1_diem d2
    LEFT JOIN LATERAL (SELECT sum(t.danso * ST_Area(ST_Intersection(t.gu, ST_Buffer(d2.gu, p_bankinh, 8))) / NULLIF(t.dientich_m2, 0)) AS dan
                       FROM e1_thieu t WHERE ST_DWithin(t.gu, d2.gu, p_bankinh)) dm ON true
    LEFT JOIN LATERAL (SELECT sum(c.diem) AS diem FROM e1_ct c WHERE ST_DWithin(c.gu, d2.gu, p_bankinh)) ct ON true
    WHERE d.id = d2.id;
    ANALYZE e1_diem;
END $$;

-- chọn tuần tự theo một thứ tự cho trước, ràng buộc cách nhau ≥ 300 m
CREATE FUNCTION pg_temp.e1_chon(p_thutu text, p_k int) RETURNS geometry[] LANGUAGE plpgsql AS $$
DECLARE chon geometry[] := '{}'; r record; ok boolean; g geometry;
BEGIN
    FOR r IN EXECUTE 'SELECT gu FROM e1_diem WHERE s0 > 0.05 ORDER BY ' || p_thutu LOOP
        ok := true;
        FOREACH g IN ARRAY chon LOOP IF ST_DWithin(g, r.gu, 300) THEN ok := false; EXIT; END IF; END LOOP;
        IF ok THEN chon := chon || r.gu; EXIT WHEN array_length(chon, 1) >= p_k; END IF;
    END LOOP;
    RETURN chon;
END $$;

-- thước đo chung
CREATE FUNCTION pg_temp.e1_do(p_diem geometry[], p_bankinh double precision,
    OUT dan numeric, OUT so_ct int, OUT diem_ct numeric, OUT dan_rieng numeric) LANGUAGE plpgsql AS $$
DECLARE u geometry;
BEGIN
    IF p_diem IS NULL OR cardinality(p_diem) = 0 THEN dan := 0; so_ct := 0; diem_ct := 0; dan_rieng := 0; RETURN; END IF;
    u := ST_Union(ARRAY(SELECT ST_Buffer(x, p_bankinh, 16) FROM unnest(p_diem) x));
    SELECT coalesce(sum(t.danso * ST_Area(ST_Intersection(t.gu, u)) / NULLIF(t.dientich_m2, 0)), 0) INTO dan
      FROM e1_thieu t WHERE ST_Intersects(t.gu, u);
    SELECT count(*), coalesce(sum(c.diem), 0) INTO so_ct, diem_ct
      FROM e1_ct c WHERE EXISTS (SELECT 1 FROM unnest(p_diem) x WHERE ST_DWithin(c.gu, x, p_bankinh));
    SELECT coalesce(sum(v), 0) INTO dan_rieng FROM (
        SELECT (SELECT coalesce(sum(t.danso * ST_Area(ST_Intersection(t.gu, ST_Buffer(x, p_bankinh, 16))) / NULLIF(t.dientich_m2, 0)), 0)
                  FROM e1_thieu t WHERE ST_DWithin(t.gu, x, p_bankinh)) AS v
        FROM unnest(p_diem) x) q;
END $$;

CREATE TEMP TABLE e1_kq (vung text, ma text, k int, cl text, hat int, n int, dan numeric, so_ct int, diem_ct numeric,
                         dan_rieng numeric, n_ungvien int, ms numeric);

-- chạy một vùng
CREATE FUNCTION pg_temp.e1_chay(p_ma text, p_ten text, p_vung geometry, p_k int, p_so_hat int) RETURNS void LANGUAGE plpgsql AS $$
DECLARE t0 timestamptz; g geometry[]; m record; nuv int; s int; tg numeric;
BEGIN
    PERFORM pg_temp.e1_chuanbi(p_vung, 500);
    SELECT count(*) INTO nuv FROM e1_diem WHERE s0 > 0.05;
    -- G
    t0 := clock_timestamp();
    SELECT array_agg(ST_Transform(u.geom, 32648) ORDER BY u.stt) INTO g FROM xebus.fn_ungvien(p_vung, 500, 300, 150, p_k, 0.8) u;
    tg := extract(epoch FROM clock_timestamp() - t0) * 1000;
    m := pg_temp.e1_do(g, 500);
    INSERT INTO e1_kq VALUES (p_ten, p_ma, p_k, 'G', 0, coalesce(cardinality(g), 0), m.dan, m.so_ct, m.diem_ct, m.dan_rieng, nuv, tg);
    -- I
    g := pg_temp.e1_chon('s0 DESC, id', p_k);
    m := pg_temp.e1_do(g, 500);
    INSERT INTO e1_kq VALUES (p_ten, p_ma, p_k, 'I', 0, coalesce(cardinality(g), 0), m.dan, m.so_ct, m.diem_ct, m.dan_rieng, nuv, NULL);
    -- R
    FOR s IN 1..p_so_hat LOOP
        PERFORM setseed(s / 1000.0);
        g := pg_temp.e1_chon('random()', p_k);
        m := pg_temp.e1_do(g, 500);
        INSERT INTO e1_kq VALUES (p_ten, p_ma, p_k, 'R', s, coalesce(cardinality(g), 0), m.dan, m.so_ct, m.diem_ct, m.dan_rieng, nuv, NULL);
    END LOOP;
END $$;
