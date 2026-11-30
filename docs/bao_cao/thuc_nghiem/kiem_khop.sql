\i e1.sql
CREATE TEMP TABLE kk_kq (ten text, kc_m numeric, s0_max numeric, diem_g1 numeric);
DO $$
DECLARE r record; g geometry; d numeric;
BEGIN
  FOR r IN SELECT tenphuong, geom FROM xebus.phuongxa WHERE tenphuong IN ('Phường Hoàn Kiếm','Phường Từ Liêm','Phường Dương Nội','Xã An Khánh') LOOP
    PERFORM pg_temp.e1_chuanbi(r.geom, 500);
    SELECT ST_Transform(u.geom, 32648), u.tong_diem INTO g, d FROM xebus.fn_ungvien(r.geom, 500, 300, 150, 10, 0.8) u WHERE u.stt = 1;
    INSERT INTO kk_kq SELECT r.tenphuong, round(ST_Distance(g, (SELECT gu FROM e1_diem WHERE s0 > 0.05 ORDER BY s0 DESC, id LIMIT 1))::numeric, 1),
                             (SELECT max(s0) FROM e1_diem), d;
  END LOOP;
END $$;
SELECT * FROM kk_kq;
SELECT maphuong FROM xebus.phuongxa WHERE tenphuong='Phường Từ Liêm';
ROLLBACK;
