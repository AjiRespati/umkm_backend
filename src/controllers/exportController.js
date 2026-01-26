import ExcelJS from 'exceljs';
import { Sale, Product, User } from '../models/index.js';
import logger from '../config/logger.js';

export const exportSalesExcel = async (req, res) => {
    try {
        const sales = await Sale.findAll({
            include: [
                { model: Product },
                {
                    model: User,
                    as: 'cashier',
                    attributes: ['id', 'name', 'email']
                },
            ],
            order: [['createdAt', 'DESC']],
        });

        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet('Sales Report');

        sheet.columns = [
            { header: 'Sale ID', key: 'id', width: 10 },
            { header: 'Date', key: 'date', width: 20 },
            { header: 'Product', key: 'product', width: 25 },
            { header: 'Quantity', key: 'qty', width: 10 },
            { header: 'Total', key: 'total', width: 15 },
            { header: 'Cashier', key: 'cashier', width: 20 },
        ];

        sales.forEach((s) => {
            sheet.addRow({
                id: s.id,
                date: s.createdAt.toISOString().slice(0, 10),
                product: s.Product?.name ?? 'Unknown',
                qty: s.qty,
                total: s.total,
                cashier: s.User?.name ?? '-',
            });
        });

        res.setHeader(
            'Content-Type',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        );
        res.setHeader(
            'Content-Disposition',
            'attachment; filename=sales_report.xlsx'
        );

        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        logger.error(`[EXPORT] Sales Excel error: ${error.message}`);
        res.status(500).json({ message: 'Failed to export sales' });
    }
};

export const exportProductsExcel = async (req, res) => {
    try {
        const products = await Product.findAll({
            order: [['name', 'ASC']],
        });

        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet('Products');

        sheet.columns = [
            { header: 'Product ID', key: 'id', width: 10 },
            { header: 'Name', key: 'name', width: 25 },
            { header: 'Price', key: 'price', width: 15 },
            { header: 'Stock', key: 'stock', width: 10 },
        ];

        products.forEach((p) => {
            sheet.addRow({
                id: p.id,
                name: p.name,
                price: p.price,
                stock: p.stock,
            });
        });

        res.setHeader(
            'Content-Type',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        );
        res.setHeader(
            'Content-Disposition',
            'attachment; filename=products.xlsx'
        );

        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        logger.error(`[EXPORT] Products Excel error: ${error.message}`);
        res.status(500).json({ message: 'Failed to export products' });
    }
};