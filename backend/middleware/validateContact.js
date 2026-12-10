const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s()-]{6,18}$/;

export function validateContact(req, res, next) {
  const {
    name,
    businessName,
    restaurantName,
    phone,
    email,
    serviceRequired,
    businessCategory,
    selectedFeatures,
    projectStatus,
    message,
  } = req.body || {};
  const resolvedBusinessName = businessName ?? restaurantName;

  const errors = {};

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!resolvedBusinessName || typeof resolvedBusinessName !== 'string' || resolvedBusinessName.trim().length < 2) {
    errors.businessName = 'Please enter your business name.';
  }

  if (!phone || typeof phone !== 'string' || !PHONE_REGEX.test(phone.trim())) {
    errors.phone = 'Please enter a valid phone number (7–18 digits).';
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!serviceRequired || typeof serviceRequired !== 'string' || !serviceRequired.trim()) {
    errors.serviceRequired = 'Please select the service you require.';
  }

  if (message !== undefined && typeof message !== 'string') {
    errors.message = 'Message must be plain text.';
  } else if (message && message.trim().length > 2000) {
    errors.message = 'Message cannot exceed 2000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Please correct the highlighted fields and try again.',
      errors,
    });
  }

  const sanitizedFeatures = Array.isArray(selectedFeatures)
    ? selectedFeatures.filter((item) => typeof item === 'string' && item.trim()).map((item) => item.trim()).slice(0, 10)
    : [];

  req.sanitizedContact = {
    name: name.trim(),
    businessName: resolvedBusinessName.trim(),
    phone: phone.trim(),
    email: email.trim().toLowerCase(),
    serviceRequired: serviceRequired.trim(),
    businessCategory: typeof businessCategory === 'string' ? businessCategory.trim() : '',
    selectedFeatures: sanitizedFeatures,
    projectStatus: typeof projectStatus === 'string' ? projectStatus.trim() : '',
    message: (message || '').trim(),
  };

  return next();
}
