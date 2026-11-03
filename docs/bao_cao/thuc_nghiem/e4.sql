\pset footer off
\echo '--- (1) dân KDC ước tính so với dân phường (không phường nào vượt)'
SELECT count(*) AS so_phuong, sum(x.danso) dan_phuong, sum(k.dan_kdc) dan_kdc, count(*) FILTER (WHERE k.dan_kdc > x.danso) phuong_vuot
FROM xebus.phuongxa x LEFT JOIN (SELECT maphuong, sum(danso) dan_kdc FROM xebus.khudancu GROUP BY 1) k USING (maphuong);
\echo '--- (2) dasymetric fn_dancu_chua_pv bán kính 1 m (gần như toàn bộ chưa PV) – tổng so với dân phường'
SELECT round(sum(d.tong)::numeric) tong_dasy, sum(x.danso) dan_phuong, round((100 * sum(d.tong) / sum(x.danso))::numeric, 2) pct,
       round(min(d.tong / NULLIF(x.danso,0))::numeric, 3) min_ty, round(max(d.tong / NULLIF(x.danso,0))::numeric, 3) max_ty
FROM xebus.phuongxa x CROSS JOIN LATERAL (
   SELECT sum(c.md * ST_Area(ST_Intersection(c.gu, ST_Transform(x.geom, 32648)))) tong FROM xebus.fn_dancu_chua_pv(x.geom, 1) c) d;
\echo '--- (3) gán phường: trạm / KDC / công trình / đoạn đường thiếu maphuong'
SELECT (SELECT count(*) FROM xebus.trambuyt WHERE maphuong IS NULL) tram, (SELECT count(*) FROM xebus.khudancu WHERE maphuong IS NULL) kdc,
       (SELECT count(*) FROM xebus.congtrinh WHERE maphuong IS NULL) ct, (SELECT count(*) FROM xebus.doanduong WHERE maphuong IS NULL) doan;
\echo '--- (4) số quyền theo nhóm người dùng'
SELECT n.tennhom, count(q.idquyen) so_quyen, count(DISTINCT q.machucnang) so_chuc_nang
FROM xebus.n_ngdung n LEFT JOIN xebus.quyen_nnd qn USING (idnhom) LEFT JOIN xebus.quyen q USING (idquyen) GROUP BY n.idnhom, n.tennhom ORDER BY n.idnhom;
\echo '--- (5) tuyến: số trạm trên tuyến, hình tuyến có/không'
SELECT t.matuyen, t.tentuyen, count(tt.matram) so_tram, t.geom IS NOT NULL co_hinh, round((ST_Length(t.geom::geography)/1000)::numeric, 1) km
FROM xebus.tuyenbuyt t LEFT JOIN xebus.tuyen_tram tt USING (matuyen) GROUP BY t.matuyen ORDER BY 1;
\echo '--- (6) hiện trạng phục vụ toàn TP r = 300/500/800'
SELECT r, sum(danso) dan_kdc, round(sum(danso * tyle_phucvu)::numeric) dan_pv, round((100 * sum(danso * tyle_phucvu) / sum(danso))::numeric, 1) pct
FROM (VALUES (300), (500), (800)) v(r) CROSS JOIN LATERAL xebus.fn_phucvu_kdc(NULL, v.r) GROUP BY r ORDER BY r;
\echo '--- (7) phường/xã chưa có trạm'
SELECT count(*), string_agg(tenphuong, '; ' ORDER BY tenphuong) FROM xebus.phuongxa x
WHERE NOT EXISTS (SELECT 1 FROM xebus.trambuyt s WHERE s.maphuong = x.maphuong AND s.trangthai <> 'Ngừng hoạt động');
\echo '--- (8) 10 phường có dân KDC > dân phường: chi tiết'
SELECT x.tenphuong, x.danso, k.dan_kdc, k.so_kdc, round(x.dientichkm2::numeric,1) km2, round(k.dt_kdc::numeric,2) km2_kdc
FROM xebus.phuongxa x JOIN (SELECT maphuong, sum(danso) dan_kdc, count(*) so_kdc, sum(ST_Area(geom::geography))/1e6 dt_kdc FROM xebus.khudancu GROUP BY 1) k USING (maphuong)
WHERE k.dan_kdc > x.danso ORDER BY k.dan_kdc - x.danso DESC;
