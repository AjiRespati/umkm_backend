import { Sale, Report } from '../models/index.js';
import ExcelJS from 'exceljs';
import { Op } from 'sequelize';

export const generateReport = async (req, res) => {
  try {
    const { type } = req.params;
    const now = new Date();
    let start, end;

    if (type === 'daily') {
      start = new Date(now.setHours(0, 0, 0, 0));
      end = new Date(now.setHours(23, 59, 59, 999));
    } else {
      start = new Date(now.getFullYear(), now.getMonth(), 1);
      end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    }

    const sales = await Sale.findAll({
      where: { date: { [Op.between]: [start, end] } },
    });

    const totalRevenue = sales.reduce((acc, sale) => acc + sale.total, 0);
    const report = await Report.create({
      report_type: type,
      start_date: start,
      end_date: end,
      total_revenue: totalRevenue,
    });

    // Export XLS
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Report');
    sheet.addRow(['ID', 'Product ID', 'Qty', 'Total', 'Date']);
    sales.forEach(sale =>
      sheet.addRow([sale.id, sale.product_id, sale.qty, sale.total, sale.date])
    );
    sheet.addRow([]);
    sheet.addRow(['Total Revenue', totalRevenue]);

    const filePath = `./uploads/report-${Date.now()}.xlsx`;
    await workbook.xlsx.writeFile(filePath);

    res.json({ message: 'Report generated', report, file: filePath });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};