const { StockMovement, Product, User } = require('../models');
const logger = require('../config/logger');
const { Op } = require('sequelize');
const { stringify } = require('csv-stringify/sync');
const PDFDocument = require('pdfkit');

const generateDailyReport = async (req, res) => {
  try {
    const { date, format = 'csv' } = req.query;

    if (!date) {
      return res.status(400).json({ error: 'Date parameter is required (format: YYYY-MM-DD)' });
    }

    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const movements = await StockMovement.findAll({
      where: {
        movement_date: {
          [Op.gte]: startDate,
          [Op.lte]: endDate
        }
      },
      include: [
        { model: Product, as: 'product', attributes: ['id', 'sku', 'name', 'category', 'unit_price'] },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] }
      ],
      order: [['movement_date', 'ASC']]
    });

    logger.info('Daily report generated', { date, format, count: movements.length, userId: req.user.id });

    if (format === 'pdf') {
      const doc = new PDFDocument();
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=daily-report-${date}.pdf`);
      doc.pipe(res);

      doc.fontSize(20).text(`Daily Stock Report - ${date}`, { align: 'center' });
      doc.moveDown();
      doc.fontSize(12).text(`Total Movements: ${movements.length}`, { align: 'left' });
      doc.moveDown();

      if (movements.length === 0) {
        doc.text('No movements found for this date.');
      } else {
        movements.forEach((movement, index) => {
          doc.fontSize(10);
          doc.text(`Movement ${index + 1}:`, { continued: false });
          doc.text(`  Product: ${movement.product.sku} - ${movement.product.name}`, { indent: 20 });
          doc.text(`  Type: ${movement.type}`, { indent: 20 });
          doc.text(`  Quantity: ${movement.qty}`, { indent: 20 });
          doc.text(`  User: ${movement.user.name} (${movement.user.email})`, { indent: 20 });
          doc.text(`  Time: ${new Date(movement.movement_date).toLocaleString()}`, { indent: 20 });
          if (movement.note) {
            doc.text(`  Note: ${movement.note}`, { indent: 20 });
          }
          doc.moveDown(0.5);
        });
      }

      doc.end();
    } else {
      // CSV format
      const csvData = [
        ['ID', 'Product SKU', 'Product Name', 'Category', 'Type', 'Quantity', 'Unit Price', 'Total', 'User', 'Date', 'Note']
      ];

      movements.forEach(movement => {
        const total = parseFloat(movement.product.unit_price) * movement.qty;
        csvData.push([
          movement.id,
          movement.product.sku,
          movement.product.name,
          movement.product.category,
          movement.type,
          movement.qty,
          movement.product.unit_price,
          total.toFixed(2),
          movement.user.name,
          new Date(movement.movement_date).toLocaleString(),
          movement.note || ''
        ]);
      });

      const csv = stringify(csvData);
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', `attachment; filename=daily-report-${date}.csv`);
      res.send(csv);
    }
  } catch (error) {
    logger.error('Daily report generation error', { error: error.message, stack: error.stack, userId: req.user.id });
    res.status(500).json({ error: 'Failed to generate daily report', details: error.message });
  }
};

const generateMonthlyReport = async (req, res) => {
  try {
    const { month, format = 'csv' } = req.query;

    if (!month || !/^\d{4}-\d{2}$/.test(month)) {
      return res.status(400).json({ error: 'Month parameter is required (format: YYYY-MM)' });
    }

    const [year, monthNum] = month.split('-').map(Number);
    const startDate = new Date(year, monthNum - 1, 1);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(year, monthNum, 0);
    endDate.setHours(23, 59, 59, 999);

    const movements = await StockMovement.findAll({
      where: {
        movement_date: {
          [Op.gte]: startDate,
          [Op.lte]: endDate
        }
      },
      include: [
        { model: Product, as: 'product', attributes: ['id', 'sku', 'name', 'category', 'unit_price'] },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] }
      ],
      order: [['movement_date', 'ASC']]
    });

    // Calculate summary
    const summary = {
      totalIn: movements.filter(m => m.type === 'IN').reduce((sum, m) => sum + m.qty, 0),
      totalOut: movements.filter(m => m.type === 'OUT').reduce((sum, m) => sum + m.qty, 0),
      totalMovements: movements.length,
      totalValue: movements.reduce((sum, m) => {
        return sum + (parseFloat(m.product.unit_price) * m.qty * (m.type === 'IN' ? 1 : -1));
      }, 0)
    };

    logger.info('Monthly report generated', { month, format, count: movements.length, userId: req.user.id });

    if (format === 'pdf') {
      const doc = new PDFDocument();
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=monthly-report-${month}.pdf`);
      doc.pipe(res);

      doc.fontSize(20).text(`Monthly Stock Report - ${month}`, { align: 'center' });
      doc.moveDown();
      doc.fontSize(12);
      doc.text(`Summary:`, { underline: true });
      doc.text(`Total Movements: ${summary.totalMovements}`);
      doc.text(`Total IN: ${summary.totalIn} units`);
      doc.text(`Total OUT: ${summary.totalOut} units`);
      doc.text(`Net Value: $${summary.totalValue.toFixed(2)}`);
      doc.moveDown();

      if (movements.length === 0) {
        doc.text('No movements found for this month.');
      } else {
        doc.text('Movements:', { underline: true });
        doc.moveDown(0.5);
        movements.forEach((movement, index) => {
          doc.fontSize(9);
          doc.text(`${index + 1}. ${movement.product.sku} - ${movement.type} ${movement.qty} units by ${movement.user.name} on ${new Date(movement.movement_date).toLocaleDateString()}`);
        });
      }

      doc.end();
    } else {
      // CSV format
      const csvData = [
        ['MONTHLY REPORT SUMMARY'],
        ['Month', month],
        ['Total Movements', summary.totalMovements],
        ['Total IN (units)', summary.totalIn],
        ['Total OUT (units)', summary.totalOut],
        ['Net Value', `$${summary.totalValue.toFixed(2)}`],
        [],
        ['DETAILED MOVEMENTS'],
        ['ID', 'Product SKU', 'Product Name', 'Category', 'Type', 'Quantity', 'Unit Price', 'Total', 'User', 'Date', 'Note']
      ];

      movements.forEach(movement => {
        const total = parseFloat(movement.product.unit_price) * movement.qty;
        csvData.push([
          movement.id,
          movement.product.sku,
          movement.product.name,
          movement.product.category,
          movement.type,
          movement.qty,
          movement.product.unit_price,
          total.toFixed(2),
          movement.user.name,
          new Date(movement.movement_date).toLocaleString(),
          movement.note || ''
        ]);
      });

      const csv = stringify(csvData);
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', `attachment; filename=monthly-report-${month}.csv`);
      res.send(csv);
    }
  } catch (error) {
    logger.error('Monthly report generation error', { error: error.message, stack: error.stack, userId: req.user.id });
    res.status(500).json({ error: 'Failed to generate monthly report', details: error.message });
  }
};

module.exports = {
  generateDailyReport,
  generateMonthlyReport
};
