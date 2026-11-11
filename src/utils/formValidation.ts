/**
 * Strict Form Validation & Sanitization Utility for SHM Internship Application Portal
 * Enforces all business rules and input constraints on the client side.
 */

export interface ValidationErrorMap {
  [key: string]: string;
}

export interface SkillItem {
  skill: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface ProjectItem {
  title: string;
  desc: string;
  url: string;
}

/**
 * 1. Full Name: Max 80 chars, Alphabets and spaces only. No numbers, no special symbols.
 */
export function validateFullName(name: string): string | null {
  const trimmed = (name || '').trim();
  if (!trimmed) {
    return 'Full Name is required.';
  }
  if (name.length > 80) {
    return 'Full Name cannot exceed 80 characters.';
  }
  // Allow only alphabets and single/multiple spaces between words
  if (!/^[A-Za-z\s]+$/.test(name)) {
    return 'Full Name can contain alphabets and spaces only (no numbers or special characters).';
  }
  return null;
}

/**
 * 2. Mobile Number: Country code + exactly 10 local digits.
 */
export function validateMobileNumber(mobile: string): string | null {
  const trimmed = (mobile || '').trim();
  if (!trimmed) {
    return 'Mobile Number is required.';
  }
  // Strip whitespace and optional leading '+' or country code prefix like '+91 '
  // Check if string contains any alphabetic or invalid special characters
  if (/[a-zA-Z]/.test(trimmed)) {
    return 'Mobile number cannot contain letters or alphabets.';
  }

  // Matches formats: +91 9876543210, +919876543210, 9876543210, +1 9876543210
  const cleanDigits = trimmed.replace(/\D/g, '');
  if (cleanDigits.length < 10) {
    return 'Mobile number must contain exactly 10 digits (excluding country code).';
  }

  // If starts with country code (e.g. 91 or 1), check the last 10 digits
  const localDigits = cleanDigits.slice(-10);
  if (localDigits.length !== 10) {
    return 'Please enter a valid 10-digit mobile number.';
  }

  // Ensure format strictly follows prefix + 10 digits
  if (!/^(?:\+?\d{1,4}[-\s]?)?\d{10}$/.test(trimmed)) {
    return 'Invalid mobile number format. Please enter country code followed by 10 digits (e.g. +91 9876543210).';
  }

  return null;
}

/**
 * 3. Date of Birth: Minimum age 16 years.
 * Must calculate exact age using current date and birth date.
 */
export function validateDateOfBirth(dob: string): string | null {
  if (!dob) {
    return 'Date of Birth is required.';
  }
  const birthDate = new Date(dob);
  if (isNaN(birthDate.getTime())) {
    return 'Please enter a valid Date of Birth.';
  }

  const today = new Date();
  if (birthDate > today) {
    return 'Date of Birth cannot be in the future.';
  }

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  if (age < 16) {
    return 'Applicant must be at least 16 years of age on the date of application.';
  }

  if (age > 100) {
    return 'Please enter a realistic Date of Birth.';
  }

  return null;
}

/**
 * 4. Current City: Max 30 chars, Alphabets and spaces only. No numbers or symbols.
 */
export function validateCity(city: string): string | null {
  const trimmed = (city || '').trim();
  if (!trimmed) {
    return 'Current City is required.';
  }
  if (city.length > 30) {
    return 'City name cannot exceed 30 characters.';
  }
  if (!/^[A-Za-z\s]+$/.test(city)) {
    return 'Current City can contain alphabets and spaces only.';
  }
  return null;
}

/**
 * 5. Permanent Address: Optional. Max 120 chars.
 * Allowed characters strictly: A-Z, a-z, 0-9, space, /, -, ,
 */
export function validatePermanentAddress(address?: string): string | null {
  if (!address || !address.trim()) {
    return null; // Optional
  }
  if (address.length > 120) {
    return 'Permanent Address cannot exceed 120 characters.';
  }
  if (!/^[A-Za-z0-9\s/,\-]*$/.test(address)) {
    return 'Permanent Address can only contain letters, numbers, spaces, and /, -, , characters.';
  }
  return null;
}

/**
 * 6. College / University Name: Max 60 chars, Alphabets and spaces only.
 */
export function validateCollegeName(name: string): string | null {
  const trimmed = (name || '').trim();
  if (!trimmed) {
    return 'College / University name is required.';
  }
  if (name.length > 60) {
    return 'College / University name cannot exceed 60 characters.';
  }
  if (!/^[A-Za-z\s]+$/.test(name)) {
    return 'College / University name can contain alphabets and spaces only.';
  }
  return null;
}

/**
 * 7. Degree / Other Qualification
 */
export function validateDegree(degree: string, otherDegree?: string): string | null {
  if (!degree) {
    return 'Please select a degree / qualification.';
  }
  if (degree === 'Other') {
    const trimmedOther = (otherDegree || '').trim();
    if (!trimmedOther) {
      return 'Please specify your qualification.';
    }
    if (trimmedOther.length > 60) {
      return 'Qualification cannot exceed 60 characters.';
    }
    if (!/^[A-Za-z0-9\s\.\,\-\/\&]+$/.test(trimmedOther)) {
      return 'Please enter a valid qualification name.';
    }
  }
  return null;
}

/**
 * 8. Branch / Specialization
 */
export function validateBranch(branch: string): string | null {
  const trimmed = (branch || '').trim();
  if (!trimmed) {
    return 'Branch / Specialization is required.';
  }
  if (branch.length > 80) {
    return 'Branch name cannot exceed 80 characters.';
  }
  return null;
}

/**
 * 9. Current CGPA / Percentage: Digits and single decimal point only.
 */
export function validateCgpaPercentage(value: string): string | null {
  const trimmed = (value || '').trim();
  if (!trimmed) {
    return 'Current CGPA or Percentage is required.';
  }
  // Reject letters, commas, multiple dots, %, currency symbols
  if (!/^\d+(\.\d+)?$/.test(trimmed)) {
    return 'CGPA / Percentage must contain only numbers and at most one decimal point (e.g. 8.75 or 85).';
  }
  const num = parseFloat(trimmed);
  if (isNaN(num) || num < 0) {
    return 'Please enter a valid positive numeric value.';
  }
  if (num > 100) {
    return 'Value cannot exceed 100 (for percentage) or 10.0 (for CGPA).';
  }
  return null;
}

/**
 * 10. College / Registration Number: Optional, Max 18 chars, Alphanumeric only. No spaces, no symbols.
 */
export function validateRegNumber(regNumber?: string): string | null {
  if (!regNumber || !regNumber.trim()) {
    return null; // Optional
  }
  const trimmed = regNumber.trim();
  if (trimmed.length > 18) {
    return 'College Registration Number cannot exceed 18 characters.';
  }
  if (!/^[A-Za-z0-9]+$/.test(trimmed)) {
    return 'Registration Number must be alphanumeric only (no spaces or special characters).';
  }
  return null;
}

/**
 * 11. AICTE Internship Reference ID: Max 16 chars, Alphanumeric only. No spaces, no symbols.
 */
export function validateAicteReferenceId(refId?: string, isAictePortal = 'Yes'): string | null {
  if (isAictePortal !== 'Yes') {
    return null;
  }
  const trimmed = (refId || '').trim();
  if (!trimmed) {
    return 'AICTE Internship Reference ID is required for AICTE portal applicants.';
  }
  if (trimmed.length > 16) {
    return 'AICTE Reference ID cannot exceed 16 characters.';
  }
  if (!/^[A-Za-z0-9]+$/.test(trimmed)) {
    return 'AICTE Reference ID must be alphanumeric only (no spaces or special characters).';
  }
  return null;
}

/**
 * 12. AICTE Institute ID: Optional, Max 16 chars, Alphanumeric only. No spaces, no symbols.
 */
export function validateAicteInstituteId(instId?: string): string | null {
  if (!instId || !instId.trim()) {
    return null; // Optional
  }
  const trimmed = instId.trim();
  if (trimmed.length > 16) {
    return 'AICTE Institute ID cannot exceed 16 characters.';
  }
  if (!/^[A-Za-z0-9]+$/.test(trimmed)) {
    return 'AICTE Institute ID must be alphanumeric only (no spaces or special characters).';
  }
  return null;
}

/**
 * 13. Technical Skill: Max 8 characters PER SKILL, Alphanumeric only. No spaces, no symbols.
 */
export function validateSingleTechnicalSkill(skill: string): string | null {
  const trimmed = (skill || '').trim();
  if (!trimmed) {
    return 'Skill name cannot be empty.';
  }
  if (trimmed.length > 8) {
    return `Skill "${trimmed}" exceeds the maximum limit of 8 characters.`;
  }
  if (!/^[A-Za-z0-9]+$/.test(trimmed)) {
    return `Skill "${trimmed}" must be alphanumeric only (e.g. Python, ReactJS, NodeJS).`;
  }
  return null;
}

/**
 * 14. Why do you want to join: Min 30, Max 100 characters. Alphabets and spaces only.
 */
export function validateWhyJoin(text: string): string | null {
  const trimmed = (text || '').trim();
  if (!trimmed) {
    return 'Please provide a statement explaining why you want to join.';
  }
  if (text.length < 30) {
    return `Statement is too short (${text.length}/30 characters minimum). Please provide at least 30 characters.`;
  }
  if (text.length > 100) {
    return `Statement exceeds the maximum length (${text.length}/100 characters).`;
  }
  if (!/^[A-Za-z\s]+$/.test(text)) {
    return 'Why Join statement can contain alphabets and spaces only (no numbers or special characters).';
  }
  return null;
}

/**
 * 15. Project Title: Optional, Max 18 characters. Alphabets and spaces only. No digits, no symbols.
 */
export function validateProjectTitle(title?: string): string | null {
  if (!title || !title.trim()) {
    return null; // Optional
  }
  if (title.length > 18) {
    return 'Project Title cannot exceed 18 characters.';
  }
  if (!/^[A-Za-z\s]+$/.test(title)) {
    return 'Project Title can contain alphabets and spaces only (no digits or special symbols).';
  }
  return null;
}

/**
 * 16. Project Description: Optional/Required when project present.
 * Min 40, Max 200 characters. Alphabets, numbers and spaces only.
 */
export function validateProjectDescription(desc?: string): string | null {
  if (!desc || !desc.trim()) {
    return null; // Optional
  }
  if (desc.length < 40) {
    return `Project Description is too short (${desc.length}/40 characters minimum).`;
  }
  if (desc.length > 200) {
    return `Project Description cannot exceed 200 characters (${desc.length}/200).`;
  }
  if (!/^[A-Za-z0-9\s]+$/.test(desc)) {
    return 'Project Description can contain only letters, numbers, and spaces (no special characters).';
  }
  return null;
}

/**
 * 17. Safe URL Validator: Parses with URL constructor.
 * Rejects javascript:, data:, file:, vbscript:. Prefers https/http.
 */
export function validateSafeUrl(
  url?: string,
  requiredDomain?: 'github' | 'linkedin' | null
): string | null {
  if (!url || !url.trim()) {
    return null; // Optional
  }
  const trimmed = url.trim();

  // Basic sanity check against dangerous protocols
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('file:') ||
    lower.startsWith('vbscript:')
  ) {
    return 'Unsafe or dangerous URL protocol rejected.';
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return 'Please enter a valid complete URL starting with https:// (e.g. https://example.com).';
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return 'URL must use HTTP or HTTPS protocol.';
  }

  if (requiredDomain === 'github') {
    const host = parsed.hostname.toLowerCase();
    if (host !== 'github.com' && host !== 'www.github.com') {
      return 'GitHub profile URL must be on github.com (e.g. https://github.com/username).';
    }
  }

  if (requiredDomain === 'linkedin') {
    const host = parsed.hostname.toLowerCase();
    if (host !== 'linkedin.com' && !host.endsWith('.linkedin.com')) {
      return 'LinkedIn profile URL must be on linkedin.com (e.g. https://www.linkedin.com/in/username).';
    }
  }

  return null;
}

/**
 * 18. Document Upload Validation:
 * Allowed Extensions: .pdf, .doc, .jpg, .jpeg, .png
 * Max Size: 2 MB (2,097,152 bytes)
 */
export const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.jpg', '.jpeg', '.png'];
export const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

export function validateDocumentFile(
  file: File | null,
  isRequired: boolean,
  documentLabel: string
): string | null {
  if (!file) {
    if (isRequired) {
      return `${documentLabel} is required.`;
    }
    return null;
  }

  // 1. Check Extension
  const fileName = file.name || '';
  const lastDot = fileName.lastIndexOf('.');
  if (lastDot === -1) {
    return `Invalid file format for ${documentLabel}. Allowed: PDF, DOC, JPG, JPEG, PNG.`;
  }
  const ext = fileName.substring(lastDot).toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return `Only PDF, DOC, JPG, JPEG, and PNG files are allowed for ${documentLabel}.`;
  }

  // 2. Check File Size (<= 2MB)
  if (file.size > MAX_FILE_SIZE_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    return `${documentLabel} exceeds the maximum allowed file size of 2 MB (Current: ${sizeMb} MB).`;
  }

  // 3. Check MIME type if present
  const validMimes = [
    'application/pdf',
    'application/msword',
    'image/jpeg',
    'image/png',
  ];
  if (file.type && !validMimes.includes(file.type.toLowerCase())) {
    // Note: Some systems omit MIME or send generic octet-stream for doc
    if (file.type !== 'application/octet-stream' && !file.type.includes('word')) {
      return `Invalid file type for ${documentLabel}. Please upload a valid PDF, DOC, JPG, or PNG document.`;
    }
  }

  return null;
}
