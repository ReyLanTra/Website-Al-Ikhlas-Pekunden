const db = require("../config/db");
const PDFDocument = require("pdfkit");
const ExcelJS = require("exceljs");
const path = require("path");

exports.exportPDF = async (req, res) => {
  const { userId } = req.params;

  const [rows] = await db.query(
    "SELECT * FROM login_audit WHERE user_id=? ORDER BY created_at DESC",
    [userId]
  );

  const doc = new PDFDocument({ size: "A4", margin: 40 });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "attachment; filename=login-history.pdf");
  doc.pipe(res);

  // LOGO
  doc.image(path.join(__dirname, "../assets/logo.png"), 40, 30, { width: 70 });

  // JUDUL
  doc.fontSize(18).text("History Login User", 130, 40);
  doc.fontSize(12).text("Mushola Al-Ikhlas Pekunden", 130, 65);

  // WATERMARK
  doc.opacity(0.1)
    .fontSize(50)
    .rotate(-30, { origin: [300, 400] })
    .text("MUSHOLA AL-IKHLAS PEKUNDEN", 80, 400, { align: "center" })
    .rotate(30)
    .opacity(1);

  let y = 120;
  doc.fontSize(10);

  rows.forEach((r, i) => {
    const d = new Date(r.created_at);
    if (y > 760) { doc.addPage(); y = 50; }

    doc.text(
      `${i + 1}. ${d.toLocaleString("id-ID")} | IP: ${r.ip}`,
      40,
      y
    );
    y += 15;
  });

  doc.end();
};

exports.exportExcel = async (req, res) => {
  const { userId } = req.params;
  const [rows] = await db.query(
    "SELECT * FROM login_audit WHERE user_id=? ORDER BY created_at DESC",
    [userId]
  );

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Login History");

  // LOGO
  const logoId = wb.addImage({
    filename: path.join(__dirname, "../assets/logo.png"),
    extension: "png"
  });

  ws.addImage(logoId, {
    tl: { col: 0, row: 0 },
    ext: { width: 120, height: 120 }
  });

  ws.mergeCells("C1:H1");
  ws.getCell("C1").value = "History Login - Mushola Al-Ikhlas Pekunden";
  ws.getCell("C1").font = { size: 16, bold: true };

  ws.addRow([]);
  ws.addRow([]);

  ws.columns = [
    { header: "No", width: 5 },
    { header: "Tanggal & Waktu", width: 25 },
    { header: "IP", width: 20 },
    { header: "Lokasi", width: 30 }
  ];

  rows.forEach((r, i) => {
    const d = new Date(r.created_at);
    const geo = JSON.parse(r.geo || "{}");

    ws.addRow([
      i + 1,
      d.toLocaleString("id-ID"),
      r.ip,
      `${geo.city || "-"}, ${geo.country || "-"}`
    ]);
  });

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader(
    "Content-Disposition",
    "attachment; filename=login-history.xlsx"
  );

  await wb.xlsx.write(res);
  res.end();
};