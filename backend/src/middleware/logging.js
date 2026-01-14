const { Log } = require('../models');
const logger = require('../config/logger');

const logRequest = async (req, res, next) => {
  const startTime = Date.now();

  res.on('finish', async () => {
    const duration = Date.now() - startTime;
    const logData = {
      action: `${req.method} ${req.path}`,
      level: res.statusCode >= 400 ? 'error' : 'info',
      message: `${req.method} ${req.path} - Status: ${res.statusCode} - Duration: ${duration}ms`,
      user_id: req.user ? req.user.id : null
    };

    // Log to winston
    if (logData.level === 'error') {
      logger.error(logData.message, { 
        method: req.method, 
        path: req.path, 
        status: res.statusCode,
        userId: logData.user_id 
      });
    } else {
      logger.info(logData.message, { 
        method: req.method, 
        path: req.path, 
        status: res.statusCode,
        userId: logData.user_id 
      });
    }

    // Optionally save to database
    try {
      if (logData.level === 'error' || process.env.SAVE_ALL_LOGS === 'true') {
        await Log.create(logData);
      }
    } catch (error) {
      logger.error('Failed to save log to database', { error: error.message });
    }
  });

  next();
};

module.exports = logRequest;
