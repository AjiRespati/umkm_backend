import { Sale, Report } from '../models/index.js';
import { generateExcelReport } from '../utils/excelExport.js';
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

    const totalRevenue = sales.reduce((acc, s) => acc + s.total, 0);
    const report = await Report.create({
      report_type: type,
      start_date: start,
      end_date: end,
      total_revenue: totalRevenue,
    });

    const { filePath, filename } = await generateExcelReport(sales, {
      type,
      start: start.toLocaleDateString(),
      end: end.toLocaleDateString()
    });

    res.json({
      message: 'Report generated successfully',
      totalRevenue,
      report,
      file: `/api/files/reports/${filename}`
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
