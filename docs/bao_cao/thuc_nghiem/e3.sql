\set ON_ERROR_STOP 1
BEGIN;
SET LOCAL client_min_messages = warning;
CREATE TEMP TABLE e3 (phep text, vung text, luot int, ms numeric, so_dong int);
-- 3 phường theo phân vị diện tích (Q1, trung vị, Q3)
CREATE TEMP TABLE e3_vung AS
WITH p AS (SELECT maphuong, tenphuong, geom, dientichkm2, ntile(4) OVER (ORDER BY dientichkm2) nt,
                  percent_rank() OVER (ORDER BY dientichkm2) pr FROM xebus.phuongxa)
SELECT DISTINCT ON (m) m, tenphuong || ' (' || round(dientichkm2::numeric, 1) || ' km²)' AS ten, geom
FROM (SELECT p.*, x.m, abs(p.pr - x.v) d FROM p, (VALUES ('Q1', 0.25), ('Q2', 0.5), ('Q3', 0.75)) x(m, v)) q
ORDER BY m, d;
INSERT INTO e3_vung SELECT 'V50', 'Vùng tròn 50 km² quanh Hồ Gươm',
       ST_Transform(ST_Buffer(ST_Transform(ST_SetSRID(ST_MakePoint(105.8524, 21.0287), 4326), 32648), sqrt(50e6 / pi()), 32), 4326);
CREATE FUNCTION pg_temp.do_(p_phep text, p_vung text, p_sql text, p_n int) RETURNS void LANGUAGE plpgsql AS $$
DECLARE t0 timestamptz; n int; i int;
BEGIN
  EXECUTE p_sql;              -- lượt làm nóng (không ghi)
  FOR i IN 1..p_n LOOP
    t0 := clock_timestamp();
    EXECUTE 'SELECT count(*) FROM (' || p_sql || ') q' INTO n;
    INSERT INTO e3 VALUES (p_phep, p_vung, i, extract(epoch FROM clock_timestamp() - t0) * 1000, n);
  END LOOP;
END $$;
SELECT pg_temp.do_('fn_ungvien k=10', v.ten, format('SELECT * FROM xebus.fn_ungvien(%L::geometry, 500, 300, 150, 10, 0.8)', v.geom), 10)
  FROM e3_vung v WHERE m IN ('Q1','Q2','Q3');
SELECT pg_temp.do_('fn_chon_vitri', v.ten, format('SELECT * FROM xebus.fn_chon_vitri(%L::geometry, 500, 50)', v.geom), 10) FROM e3_vung v;
SELECT pg_temp.do_('fn_ungvien k=10', 'Toàn thành phố', 'SELECT * FROM xebus.fn_ungvien(NULL, 500, 300, 150, 10, 0.8)', 10);
SELECT pg_temp.do_('fn_khuvuc_thieutram', 'Toàn thành phố', 'SELECT * FROM xebus.fn_khuvuc_thieutram(NULL, 500, 0.8)', 10);
SELECT pg_temp.do_('fn_thongke_phuong', 'Toàn thành phố (126 phường/xã)', 'SELECT * FROM xebus.fn_thongke_phuong(500)', 10);
SELECT pg_temp.do_('fn_vung_phucvu', 'Toàn thành phố', 'SELECT * FROM xebus.fn_vung_phucvu(500, NULL)', 10);
\copy (SELECT phep, vung, count(*) n, max(so_dong) dong, round(percentile_cont(0.25) within group (order by ms)::numeric) q1, round(percentile_cont(0.5) within group (order by ms)::numeric) tv, round(percentile_cont(0.75) within group (order by ms)::numeric) q3, round(max(ms)) mx FROM e3 GROUP BY phep, vung ORDER BY phep, tv) TO 'e3_kq.csv' WITH (FORMAT csv, HEADER)
ROLLBACK;
