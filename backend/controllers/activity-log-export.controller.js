const db = require("../config/db");
const ExcelJS = require("exceljs");
const PDFDocument = require("pdfkit");

exports.exportExcel = async (req, res) => {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Admin Logs");

  ws.columns = [
    { header: "Waktu", key: "created_at" },
    { header: "Email", key: "admin_email" },
    { header: "Role", key: "role" },
    { header: "Aksi", key: "action" },
    { header: "IP", key: "ip_address" }
  ];

  const [rows] = await db.promise().query(
    "SELECT * FROM admin_activity_logs ORDER BY created_at DESC"
  );

  rows.forEach(r => ws.addRow(r));

  res.setHeader("Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  res.setHeader("Content-Disposition",
    "attachment; filename=admin-logs.xlsx");

  await wb.xlsx.write(res);
  res.end();
};

exports.exportPDF = (req, res) => {
  const doc = new PDFDocument({ margin: 30 });
  res.setHeader("Content-Disposition", "attachment; filename=admin-logs.pdf");
  doc.pipe(res);

  db.query(
    "SELECT * FROM admin_activity_logs ORDER BY created_at DESC",
    (e, rows) => {
      rows.forEach(r => {
        doc.text(
          `${r.created_at} | ${r.admin_email} | ${r.role} | ${r.action} | ${r.ip_address}`
        );
        doc.moveDown(0.5);
      });
      doc.end();
    }
  );
};