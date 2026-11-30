// Danh mục tài liệu (APA 7). Số [n] gán tự động theo thứ tự trích dẫn đầu tiên trong văn.
// Đã kiểm 2026-11: DOI, tác giả, năm, tập, trang khớp Crossref / trang nhà xuất bản. Mục nào chỉ đọc được tóm tắt thì trong văn ghi "theo tóm tắt".
// Mục có trong đây nhưng không được trích (vd murray2001) không vào danh mục; xem Phụ lục F.
module.exports = {
  longley: 'Longley, P. A., Goodchild, M. F., Maguire, D. J., & Rhind, D. W. (2015). *Geographic information science and systems* (4th ed.). Wiley.',
  postgis: 'PostGIS Project Steering Committee. (2024). *PostGIS 3.5 manual*. https://postgis.net/docs/ (tài liệu kỹ thuật, không bình duyệt)',
  pgrouting: 'pgRouting Contributors. (2024). *pgRouting 3.8 documentation*. https://docs.pgrouting.org/ (tài liệu kỹ thuật, không bình duyệt)',
  osm: 'OpenStreetMap contributors. (2024). *OpenStreetMap* [Cơ sở dữ liệu, giấy phép ODbL 1.0]. https://www.openstreetmap.org',
  tcqsm: 'Kittelson & Associates, Inc., Parsons Brinckerhoff, KFH Group, Inc., Texas A&M Transportation Institute, & Arup. (2013). *Transit capacity and quality of service manual* (3rd ed., TCRP Report 165). Transportation Research Board. https://doi.org/10.17226/24766 (tài liệu hướng dẫn, không bình duyệt)',
  toregas: 'Toregas, C., Swain, R., ReVelle, C., & Bergman, L. (1971). The location of emergency service facilities. *Operations Research, 19*(6), 1363–1373. https://doi.org/10.1287/opre.19.6.1363',
  church: 'Church, R., & ReVelle, C. (1974). The maximal covering location problem. *Papers of the Regional Science Association, 32*(1), 101–118. https://doi.org/10.1007/BF01942293',
  nemhauser: 'Nemhauser, G. L., Wolsey, L. A., & Fisher, M. L. (1978). An analysis of approximations for maximizing submodular set functions—I. *Mathematical Programming, 14*(1), 265–294. https://doi.org/10.1007/BF01588971',
  murray2001: 'Murray, A. T. (2001). Strategic analysis of public transport coverage. *Socio-Economic Planning Sciences, 35*(3), 175–188. https://doi.org/10.1016/S0038-0121(01)00004-0',
  murray1998: 'Murray, A. T., Davis, R., Stimson, R. J., & Ferreira, L. (1998). Public transportation access. *Transportation Research Part D: Transport and Environment, 3*(5), 319–328. https://doi.org/10.1016/S1361-9209(98)00010-8',
  malczewski: 'Malczewski, J. (2006). GIS-based multicriteria decision analysis: A survey of the literature. *International Journal of Geographical Information Science, 20*(7), 703–726. https://doi.org/10.1080/13658810600661508',
  saaty: 'Saaty, T. L. (1980). *The analytic hierarchy process*. McGraw-Hill.',
  mennis: 'Mennis, J. (2003). Generating surface models of population using dasymetric mapping. *The Professional Geographer, 55*(1), 31–42. https://doi.org/10.1111/0033-0124.10042',
  chen: 'Chen, P. P.-S. (1976). The entity-relationship model—Toward a unified view of data. *ACM Transactions on Database Systems, 1*(1), 9–36. https://doi.org/10.1145/320434.320440',
  codd: 'Codd, E. F. (1970). A relational model of data for large shared data banks. *Communications of the ACM, 13*(6), 377–387. https://doi.org/10.1145/362384.362685',
  sandhu: 'Sandhu, R. S., Coyne, E. J., Feinstein, H. L., & Youman, C. E. (1996). Role-based access control models. *Computer, 29*(2), 38–47. https://doi.org/10.1109/2.485845',
  kendall: 'Kendall, M. G. (1938). A new measure of rank correlation. *Biometrika, 30*(1–2), 81–93. https://doi.org/10.1093/biomet/30.1-2.81',
  wilcoxon: 'Wilcoxon, F. (1945). Individual comparisons by ranking methods. *Biometrics Bulletin, 1*(6), 80–83. https://doi.org/10.2307/3001968',
  nhom5: 'Nhóm 5. (2026). *Hệ thống GIS hỗ trợ quản lý, phân tích, thiết lập trạm xe buýt – Báo cáo khảo sát, phân tích và thiết kế hệ thống* [Báo cáo môn học]. [CẦN BỔ SUNG: tên trường, khoa]',
  nqhn: 'Ủy ban Thường vụ Quốc hội. (2025, ngày 16 tháng 6). *Nghị quyết số 1656/NQ-UBTVQH15 về việc sắp xếp các đơn vị hành chính cấp xã của thành phố Hà Nội năm 2025*. https://luatvietnam.vn/co-cau-to-chuc/nghi-quyet-1656-nq-ubtvqh15-2025-sap-xep-don-vi-hanh-chinh-cap-xa-ha-noi-403020-d1.html',
  // ---- tài liệu cho mục 1.2.2 (đã kiểm thông tin xuất bản qua Crossref / trang tạp chí, 2026-11)
  doNu: 'Đỗ, T. N., Hoàng, V. T., & Lê, H. L. (2020). Xây dựng hệ thông tin địa lý quản lý các tuyến xe buýt khu vực nội thành Hà Nội. *Tạp chí Khoa học Tài nguyên và Môi trường*, (29), 60–69. https://tapchikhtnmt.hunre.edu.vn/index.php/tapchikhtnmt/article/view/217',
  buczek: 'Buczek, M. M., Szlapińska, S. A., & Nguyễn, Q. M. (2018). Using GIS for public transport analysis – the case study of Hanoi, Vietnam. *Geoinformatica Polonica, 17*, 77–90. https://doi.org/10.4467/21995923GP.18.007.9637',
  lePL: 'Le, T. P. L. (2026). Uneven bus-based accessibility to essential opportunities in Hanoi, Vietnam. *Findings*. https://doi.org/10.32866/001c.165485',
  hoangLinh: 'Hoang, T. L., Nguyen, T. H. H., Phan, T. T. H., & Nguyen, H. T. (2022). Accessibility to public transport from the perspective of the aged people in developing countries: A case study in Hanoi, Vietnam. *Transport and Communications Science Journal, 73*(4), 344–358. https://doi.org/10.47869/tcsj.73.4.1',
  ngoPhuong: 'Ngo, T. P., Kikuchi, M., Kojima, A., & Kubota, H. (2024). Neighborhood influence on walking acceptability to bus stops in Hanoi, Vietnam. *IATSS Research, 48*(3), 367–377. https://doi.org/10.1016/j.iatssr.2024.07.001',
  vuTuan: 'Vu, A. T., & Duong, T. S. (2015). Accessibility to public transport systems in developing countries: An empirical study in Ho Chi Minh City, Vietnam. *Journal of the Eastern Asia Society for Transportation Studies, 11*, 1240–1258. https://doi.org/10.11175/easts.11.1240',
  phanVu: 'Phan, H. V., Phạm, T. L., & Nguyễn, T. A. (2016). Ứng dụng GIS và AHP xác định vị trí trạm dừng xe buýt nhanh: Tuyến Võ Văn Kiệt – Mai Chí Thọ, Tp. Hồ Chí Minh. *Tạp chí Phát triển Khoa học và Công nghệ, 19*(K4), 89–96. https://doi.org/10.32508/stdj.v19i2.672',
};
