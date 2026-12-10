import { apiRequest } from './apiClient';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s()-]{6,18}$/;

export function validateContactForm(form) {
  const errors = {};

  if (!form.name || form.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!form.businessName || form.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your business name.';
  }
  if (!form.phone || !PHONE_REGEX.test(form.phone.trim())) {
    errors.phone = 'Please enter a valid phone number (7–18 digits).';
  }
  if (!form.email || !EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.serviceRequired || !form.serviceRequired.trim()) {
    errors.serviceRequired = 'Please select the service you need.';
  }

  return errors;
}

export async function submitContactForm(form) {
  return apiRequest('/contact', {
    method: 'POST',
    body: JSON.stringify({
      name: form.name.trim(),
      businessName: form.businessName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      serviceRequired: form.serviceRequired.trim(),
      businessCategory: form.businessCategory || '',
      selectedFeatures: Array.isArray(form.selectedFeatures) ? form.selectedFeatures : [],
      projectStatus: form.projectStatus || '',
      message: (form.message || '').trim(),
    }),
  });
}
