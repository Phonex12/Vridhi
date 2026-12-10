import { saveEnquiryRecord } from '../services/enquiryStoreService.js';
import { forwardToPythonBackend, getPythonConfig } from '../services/pythonBridgeService.js';

export async function submitContactEnquiry(req, res, next) {
  try {
    const payload = req.sanitizedContact;
    const savedRecord = await saveEnquiryRecord(payload);

    let pythonSync = { forwarded: false };
    const pythonConfig = getPythonConfig();
    if (pythonConfig.enabled) {
      try {
        pythonSync = await forwardToPythonBackend('/contact', 'POST', {
          referenceId: savedRecord.referenceId,
          ...payload,
        });
      } catch (err) {
        console.warn('[Contact] Python backend sync failed (enquiry still saved locally):', err.message);
        pythonSync = { forwarded: false, warning: err.message };
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Your enquiry has been received by our Express API.',
      data: {
        referenceId: savedRecord.referenceId,
        receivedAt: savedRecord.receivedAt,
        name: savedRecord.name,
        businessName: savedRecord.businessName,
        serviceRequired: savedRecord.serviceRequired,
        businessCategory: savedRecord.businessCategory,
        selectedFeatures: savedRecord.selectedFeatures,
        projectStatus: savedRecord.projectStatus,
        emailProviderDelivered: savedRecord.emailProviderDelivered,
        pythonBackendSynced: Boolean(pythonSync.forwarded),
      },
    });
  } catch (err) {
    return next(err);
  }
}
