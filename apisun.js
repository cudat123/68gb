const http = require("http");

const MD_API = "https://md568gb.hacksieucap.pro/md568gb";

// ===== HÀM GỌI API MD =====
async function getMdFull() {
  try {
    const res = await fetch(MD_API);
    const data = await res.json();

    return {
      // ===== META =====
      id: "@tiendataox",

      // ===== PHIÊN =====
      phien_hien_tai: data.phien_dudoan, // đổi tên
      phien: data.phien,
      thoi_gian_phan_tich: data.thoi_gian_phan_tich,

      // ===== DỰ ĐOÁN =====
      du_doan: data.du_doan_van_sau, // đổi tên
      ket_qua_hien_tai: data.ket_qua_hien_tai,
      ty_le_thanh_cong: data.ty_le_thanh_cong,

      // ===== PATTERN =====
      loai_pattern: data.loai_pattern,
      pattern_hien_tai: data.pattern_hien_tai,
      lich_su_gan_nhat: data.lich_su_gan_nhat,

      // ===== GIẢI THÍCH =====
      giai_thich: data.giai_thich,

      // ===== THỐNG KÊ =====
      thong_ke_10_phien_gan: data.thong_ke_10_phien_gan,
      thong_ke_tong_quat: data.thong_ke_tong_quat,

      // ===== HỆ THỐNG =====
      he_thong: "tích hợp 31 module ttoan ai "
    };
  } catch (err) {
    return {
      error: "MD API lỗi hoặc die",
      detail: err.toString()
    };
  }
}

// ===== SERVER HTTP =====
const server = http.createServer(async (req, res) => {
  if (req.url === "/api/md") {
    const data = await getMdFull();

    res.writeHead(200, {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    });

    res.end(JSON.stringify(data, null, 2));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not Found");
  }
});

// ===== START SERVER =====
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`✅ Server chạy: http://localhost:${PORT}/api/md`);
});