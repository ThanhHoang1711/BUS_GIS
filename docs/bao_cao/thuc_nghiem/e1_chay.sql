\i e1.sql
SELECT count(*) FROM (SELECT pg_temp.e1_chay(maphuong, tenphuong, geom, 5, 30) FROM xebus.phuongxa ORDER BY maphuong) q;
SELECT pg_temp.e1_chay('TP', 'Toàn thành phố', NULL, 10, 10);
SELECT pg_temp.e1_chay('TP', 'Toàn thành phố', NULL, 20, 10);
\copy (SELECT * FROM e1_kq ORDER BY ma, k, cl, hat) TO 'e1_kq.csv' WITH (FORMAT csv, HEADER)
ROLLBACK;
