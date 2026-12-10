import { getPythonConfig } from '../services/pythonBridgeService.js';

export function getHealth(_req, res) {
  const pythonConfig = getPythonConfig();
  res.status(200).json({
    success: true,
    service: 'progbuild-api',
    status: 'healthy',
    timestamp: new Date().toISOString(),
    integrations: {
      pythonBackendReady: true,
      pythonBackendConnected: pythonConfig.enabled,
      emailProviderReady: true,
      emailProviderEnabled: process.env.EMAIL_PROVIDER_ENABLED === 'true',
    },
  });
}
