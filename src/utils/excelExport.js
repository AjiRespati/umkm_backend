import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';
import { buildStorage } from './fileHandler.js';

const reportDir = path.join(process.cwd(), 'uploads', 'reports');
if (!fs.existsSync(reportDir)) fs.mkdirSync(reportDir, { recursive: true });

export const generateExcelReport = async (sales, meta = {}) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Sales Report');

  // Header Row
  sheet.mergeCells('A1', 'E1');
  sheet.getCell('A1').value = 'UMKM Sederhana Sales Report';
  sheet.getCell('A1').font = { size: 16, bold: true };
  sheet.getCell('A1').alignment = { vertical: 'middle', horizontal: 'center' };

  sheet.addRow([]);
  sheet.addRow(['Report Type', meta.type]);
  sheet.addRow(['Generated On', new Date().toLocaleString()]);
  sheet.addRow(['Date Range', `${meta.start} - ${meta.end}`]);
  sheet.addRow([]);
  sheet.addRow(['ID', 'Product ID', 'Quantity', 'Total (Rp)', 'Date']);

  // Data Rows
  sales.forEach((sale) => {
    sheet.addRow([
      sale.id,
      sale.product_id,
      sale.qty,
      sale.total,
      sale.date.toLocaleString()
    ]);
  });

  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);
  sheet.addRow([]);
  sheet.addRow(['', '', '', 'Total Revenue', totalRevenue]);

  // Formatting
  sheet.columns.forEach(col => { col.width = 18; });
  sheet.eachRow((row, rowNum) => {
    row.alignment = { vertical: 'middle', horizontal: 'center' };
    if (rowNum === 6) row.font = { bold: true };
  });

  // Save to file
  const filename = `report-${meta.type}-${Date.now()}.xlsx`;
  const filePath = path.join(reportDir, filename);
  await workbook.xlsx.writeFile(filePath);

  return { filePath, filename };
};
