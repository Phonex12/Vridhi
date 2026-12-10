import { BUSINESS_INFO } from '../data/businessData.js';
import { forwardToPythonBackend, getPythonConfig } from '../services/pythonBridgeService.js';

export async function getBusinessInfo(_req, res, next) {
  try {
    const pythonConfig = getPythonConfig();
    if (pythonConfig.enabled) {
      try {
        const forwarded = await forwardToPythonBackend('/business-info', 'GET');
        if (forwarded.forwarded && forwarded.data) {
          return res.status(200).json({
            success: true,
            source: 'python-backend',
            data: forwarded.data,
          });
        }
      } catch (err) {
        console.warn('[BusinessInfo] Python backend unavailable, using local module:', err.message);
      }
    }

    return res.status(200).json({
      success: true,
      source: 'node-express',
      data: BUSINESS_INFO,
    });
  } catch (err) {
    return next(err);
  }
}
