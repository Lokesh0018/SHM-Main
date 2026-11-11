/**
 * External API Service for SHM Public Internship Portal
 * Connects to the external SHM Admin Backend API via VITE_API_BASE_URL
 */

export interface ApiInternship {
  id: number | string;
  title?: string;
  role_title?: string;
  internship_title?: string;
  department?: string;
  domain?: string;
  location?: string;
  location_mode?: string;
  mode?: string;
  duration?: string;
  internship_duration?: string;
  internshipType?: string;
  type?: string;
  stipend?: string;
  monthly_stipend?: string;
  openings?: number | string;
  applicationDeadline?: string | null;
  deadline?: string | null;
  startDate?: string | null;
  start_date?: string | null;
  start_date_type?: string | null;
  required_skills?: string[] | string;
  job_description?: string;
  description?: string;
  responsibilities?: string[] | string;
  eligibility_criteria?: string;
  education_requirements?: string;
  experience_requirements?: string;
  preferred_qualifications?: string;
  about_company?: string;
  website_url?: string;
  status?: string;
  isPublished?: boolean;
  is_published?: boolean;
  isDeadlinePassed?: boolean;
  is_deadline_passed?: boolean;
  isOpen?: boolean;
  is_open?: boolean;
  [key: string]: any;
}

export interface NormalizedInternship {
  id: number | string;
  displayTitle: string;
  displayDepartment: string;
  displayLocation: string;
  displayMode: string;
  displayDuration: string;
  displayType: string;
  displayStipend: string;
  displayOpenings: number;
  displayDeadline: string;
  rawDeadline: string | null;
  displayStartDate: string;
  requiredSkills: string[];
  jobDescription: string;
  responsibilities: string[];
  eligibilityCriteria: string;
  educationRequirements: string;
  experienceRequirements: string;
  preferredQualifications: string;
  aboutCompany: string;
  websiteUrl: string;
  isAvailable: boolean;
  raw: ApiInternship;
}

export interface ApplicationSubmissionData {
  internshipId: number | string;
  // Personal
  fullName: string;
  email: string;
  mobile: string;
  whatsapp?: string;
  dob: string;
  gender: string;
  city: string;
  state: string;
  permanentAddress?: string;
  // Education
  collegeName: string;
  degree: string;
  otherDegree?: string;
  branch: string;
  academicStatus: string;
  currentSemester: string;
  graduationYear: string;
  cgpa?: string;
  regNumber?: string;
  isAicteApproved: string;
  aicteInstituteId?: string;
  // Internship Preferences
  joiningDate: string;
  availableFullDuration: string;
  availabilityExplanation?: string;
  isAictePortal: string;
  aicteReferenceId?: string;
  // Skills & Experience
  skills: { skill: string; level: 'Beginner' | 'Intermediate' | 'Advanced' }[];
  whyJoin: string;
  projects?: { title: string; desc: string; url: string }[];
  previousExperience?: {
    orgName: string;
    role: string;
    duration: string;
    description: string;
  };
  hasPrevInternship?: string;
  github?: string;
  linkedin?: string;
  portfolio?: string;
  certifications?: string;
  // Declarations
  truthful: boolean;
  noGuarantee: boolean;
  understoodConditions: boolean;
  authorizeUsage: boolean;
  aicteNoFee: boolean;
  termsAgreed: boolean;
  // Documents
  resume: File;
  collegeId: File;
  marksheet?: File | null;
  noc?: File | null;
  certificates?: File | null;
}

export interface ApplicationSubmissionResponse {
  success: boolean;
  message?: string;
  applicationNumber?: string;
  applicationId?: number | string;
  data?: any;
}

export interface ApplicationRecord {
  id?: number | string;
  application_number?: string;
  applicationNumber?: string;
  applicationId?: number | string;
  internship_id?: number | string;
  internshipId?: number | string;
  internship_title?: string;
  role_title?: string;
  full_name?: string;
  fullName?: string;
  email?: string;
  mobile_number?: string;
  phone?: string;
  date_of_birth?: string;
  gender?: string;
  current_city?: string;
  state?: string;
  college_name?: string;
  degree?: string;
  branch_specialization?: string;
  academic_status?: string;
  current_semester?: string;
  graduation_year?: string;
  cgpa_percentage?: string;
  status?: string;
  applied_at?: string;
  monthly_stipend?: string;
  domain?: string;
  location_mode?: string;
  internship_duration?: string;
  documents?: string | any[];
  [key: string]: any;
}

/**
 * Resolves the external API Base URL from environment variables.
 * Automatically appends /api if missing.
 * Default development fallback: http://localhost:5000/api
 */
export const getApiBaseUrl = (): string => {
  const envUrl = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL;
  if (envUrl && typeof envUrl === 'string' && envUrl.trim() !== '') {
    let clean = envUrl.trim().replace(/\/+$/, '');
    if (!clean.endsWith('/api')) {
      clean = `${clean}/api`;
    }
    return clean;
  }
  return 'http://localhost:5000/api';
};

/**
 * Normalizes an API internship entity for consistent frontend rendering.
 */
export function normalizeInternship(raw: any): NormalizedInternship {
  if (!raw) {
    return {
      id: '',
      displayTitle: 'Internship Position',
      displayDepartment: 'Engineering',
      displayLocation: 'Visakhapatnam',
      displayMode: 'Hybrid',
      displayDuration: '3 Months',
      displayType: 'Stipend-Based',
      displayStipend: '₹0',
      displayOpenings: 1,
      displayDeadline: 'Open until filled',
      rawDeadline: null,
      displayStartDate: 'Immediately',
      requiredSkills: [],
      jobDescription: '',
      responsibilities: [],
      eligibilityCriteria: '',
      educationRequirements: '',
      experienceRequirements: '',
      preferredQualifications: '',
      aboutCompany: 'SHM Technologies LLP is an enterprise innovation hub.',
      websiteUrl: 'https://www.shmtechnologies.com',
      isAvailable: false,
      raw: { id: '' } as ApiInternship,
    };
  }

  const displayTitle = raw.title || raw.role_title || raw.internship_title || 'Internship Position';
  const displayDepartment = raw.department || raw.domain || 'Engineering';
  const displayLocation = raw.location || raw.location_mode || 'Visakhapatnam';
  
  let displayMode = raw.mode || 'Hybrid';
  if (raw.location_mode) {
    if (raw.location_mode.toLowerCase().includes('hybrid')) displayMode = 'Hybrid';
    else if (raw.location_mode.toLowerCase().includes('remote')) displayMode = 'Remote';
    else if (raw.location_mode.toLowerCase().includes('on-site') || raw.location_mode.toLowerCase().includes('offline')) displayMode = 'On-Site';
  }

  const displayDuration = raw.duration || raw.internship_duration || '3 Months';
  
  const stipendVal = raw.stipend || raw.monthly_stipend || '₹0';
  const isUnpaid = typeof stipendVal === 'string' && (stipendVal.toLowerCase().includes('unpaid') || stipendVal === '₹0' || stipendVal === '0');
  const displayType = raw.internshipType || raw.type || (isUnpaid ? 'Unpaid' : 'Stipend-Based');
  const displayStipend = isUnpaid ? 'Unpaid' : stipendVal;

  const displayOpenings = typeof raw.openings === 'number' ? raw.openings : (parseInt(String(raw.openings), 10) || 1);
  const rawDeadline = raw.applicationDeadline || raw.deadline || null;
  const displayDeadline = rawDeadline ? new Date(rawDeadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Open until filled';
  
  const displayStartDate = raw.startDate || raw.start_date || raw.start_date_type || 'Immediately';

  // Parse required skills
  let requiredSkills: string[] = [];
  if (Array.isArray(raw.required_skills)) {
    requiredSkills = raw.required_skills;
  } else if (typeof raw.required_skills === 'string') {
    try {
      const parsed = JSON.parse(raw.required_skills);
      if (Array.isArray(parsed)) {
        requiredSkills = parsed.map((s: any) => typeof s === 'string' ? s : s.skill || s.name || String(s));
      } else {
        requiredSkills = raw.required_skills.split(',').map((s: string) => s.trim()).filter(Boolean);
      }
    } catch {
      requiredSkills = raw.required_skills.split(',').map((s: string) => s.trim()).filter(Boolean);
    }
  }

  // Parse responsibilities
  let responsibilities: string[] = [];
  if (Array.isArray(raw.responsibilities)) {
    responsibilities = raw.responsibilities;
  } else if (typeof raw.responsibilities === 'string') {
    try {
      const parsed = JSON.parse(raw.responsibilities);
      if (Array.isArray(parsed)) {
        responsibilities = parsed;
      } else {
        responsibilities = raw.responsibilities.split('\n').map((s: string) => s.replace(/^[-•*]\s*/, '').trim()).filter(Boolean);
      }
    } catch {
      responsibilities = raw.responsibilities.split('\n').map((s: string) => s.replace(/^[-•*]\s*/, '').trim()).filter(Boolean);
    }
  }

  const jobDescription = raw.job_description || raw.description || '';
  const eligibilityCriteria = raw.eligibility_criteria || raw.eligibility || '';
  const educationRequirements = raw.education_requirements || raw.education || '';
  const experienceRequirements = raw.experience_requirements || raw.experience || '';
  const preferredQualifications = raw.preferred_qualifications || '';
  const aboutCompany = raw.about_company || 'SHM Technologies LLP is an enterprise innovation hub dedicated to scalable digital architectures, cybersecurity defense, and artificial intelligence solutions.';
  const websiteUrl = raw.website_url || 'https://www.shmtechnologies.com';

  const isDeadlinePassed = Boolean(raw.isDeadlinePassed || raw.is_deadline_passed);
  const isOpen = raw.isOpen !== false && raw.is_open !== false && raw.status !== 'Closed' && raw.status !== 'Inactive' && !isDeadlinePassed;

  return {
    id: raw.id,
    displayTitle,
    displayDepartment,
    displayLocation,
    displayMode,
    displayDuration,
    displayType,
    displayStipend,
    displayOpenings,
    displayDeadline,
    rawDeadline,
    displayStartDate,
    requiredSkills,
    jobDescription,
    responsibilities,
    eligibilityCriteria,
    educationRequirements,
    experienceRequirements,
    preferredQualifications,
    aboutCompany,
    websiteUrl,
    isAvailable: isOpen,
    raw,
  };
}

/**
 * Handles HTTP error responses and produces user-friendly, actionable error messages.
 */
async function handleHttpError(response: Response): Promise<never> {
  let errorMessage = 'An unexpected error occurred. Please try again.';
  try {
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const errorJson = await response.json();
      errorMessage = errorJson.message || errorJson.error || errorMessage;
    } else {
      const rawText = await response.text();
      if (rawText && rawText.length < 150 && !rawText.includes('<html')) {
        errorMessage = rawText;
      }
    }
  } catch {
    // Fallback to status-based messages
  }

  // Refine messages by HTTP Status
  if (response.status === 400) {
    throw new Error(errorMessage || 'Validation error: Please verify all required form fields.');
  }
  if (response.status === 401 || response.status === 403) {
    throw new Error(errorMessage || 'Access denied or session unauthorized.');
  }
  if (response.status === 404) {
    throw new Error(errorMessage || 'The requested internship is no longer available or could not be found.');
  }
  if (response.status === 409) {
    throw new Error(errorMessage || 'An application with this email or mobile number already exists for this position.');
  }
  if (response.status === 413) {
    throw new Error('File upload exceeds maximum permitted limit (5MB per document). Please compress and retry.');
  }
  if (response.status === 422) {
    throw new Error(errorMessage || 'Invalid data submitted. Please check the values provided.');
  }
  if (response.status === 429) {
    throw new Error('Too many requests. Please wait a minute and try submitting again.');
  }
  if (response.status >= 500) {
    throw new Error(errorMessage || 'The server encountered an error while processing your application. Please try again shortly.');
  }

  throw new Error(errorMessage);
}

/**
 * Fetches the list of all available internships from the backend.
 * GET /api/internships
 */
export async function getInternships(): Promise<NormalizedInternship[]> {
  const baseUrl = getApiBaseUrl();
  const endpoint = `${baseUrl}/internships`;

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      await handleHttpError(response);
    }

    const json = await response.json();
    const rawList = Array.isArray(json) ? json : Array.isArray(json.data) ? json.data : [];
    return rawList.map(normalizeInternship);
  } catch (err: any) {
    if (import.meta.env.DEV) {
      console.warn('[API] Could not fetch internships listing');
    }
    throw err;
  }
}

/**
 * Fetches a single internship by its database ID from the backend.
 * GET /api/internships/:internshipId
 */
export async function getInternshipById(internshipId: string | number): Promise<NormalizedInternship> {
  const baseUrl = getApiBaseUrl();
  const endpoint = `${baseUrl}/internships/${internshipId}`;

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      await handleHttpError(response);
    }

    const json = await response.json();
    const rawItem = json.data || json;
    if (!rawItem || (!rawItem.id && !rawItem.title && !rawItem.role_title)) {
      throw new Error('This internship is no longer available.');
    }
    return normalizeInternship(rawItem);
  } catch (err: any) {
    if (import.meta.env.DEV) {
      console.warn(`[API] Could not fetch internship #${internshipId}`);
    }
    throw err;
  }
}

/**
 * Submits a new internship application to the backend using multipart/form-data.
 * POST /api/applications
 */
export async function submitApplication(data: ApplicationSubmissionData): Promise<ApplicationSubmissionResponse> {
  const baseUrl = getApiBaseUrl();
  const endpoint = `${baseUrl}/applications`;

  const formData = new FormData();

  // Internship Relationship
  formData.append('internshipId', String(data.internshipId));

  // Step 1: Personal Details
  formData.append('fullName', data.fullName.trim());
  formData.append('name', data.fullName.trim());
  formData.append('email', data.email.trim());
  formData.append('mobile', data.mobile.trim());
  formData.append('phone', data.mobile.trim());
  formData.append('mobileNumber', data.mobile.trim());
  if (data.whatsapp) {
    formData.append('whatsapp', data.whatsapp.trim());
  }
  formData.append('dob', data.dob);
  formData.append('dateOfBirth', data.dob);
  formData.append('gender', data.gender);
  formData.append('city', data.city.trim());
  formData.append('currentCity', data.city.trim());
  formData.append('state', data.state);
  if (data.permanentAddress) {
    formData.append('permanentAddress', data.permanentAddress.trim());
  }

  // Step 2: Educational Information
  formData.append('collegeName', data.collegeName.trim());
  formData.append('degree', data.degree);
  if (data.otherDegree) {
    formData.append('otherDegree', data.otherDegree.trim());
    formData.append('otherQualification', data.otherDegree.trim());
  }
  formData.append('branch', data.branch.trim());
  formData.append('branchSpecialization', data.branch.trim());
  formData.append('academicStatus', data.academicStatus);
  formData.append('currentSemester', data.currentSemester);
  formData.append('graduationYear', data.graduationYear);
  if (data.cgpa) {
    formData.append('cgpa', data.cgpa.trim());
    formData.append('cgpaPercentage', data.cgpa.trim());
  }
  if (data.regNumber) {
    formData.append('regNumber', data.regNumber.trim());
    formData.append('collegeRollNumber', data.regNumber.trim());
  }
  formData.append('isAicteApproved', data.isAicteApproved);
  if (data.aicteInstituteId) {
    formData.append('aicteInstituteId', data.aicteInstituteId.trim());
  }

  // Step 3: Internship Preferences
  formData.append('joiningDate', data.joiningDate);
  formData.append('preferredJoiningDate', data.joiningDate);
  formData.append('availableFullDuration', data.availableFullDuration);
  if (data.availabilityExplanation) {
    formData.append('availabilityExplanation', data.availabilityExplanation.trim());
  }
  formData.append('isAictePortal', data.isAictePortal);
  if (data.aicteReferenceId) {
    formData.append('aicteReferenceId', data.aicteReferenceId.trim());
  }

  // Step 4: Skills & Experience
  // MySQL check constraints require JSON strings for skills, projects, previousExperience, certifications
  if (data.skills && data.skills.length > 0) {
    formData.append('skills', JSON.stringify(data.skills));
  }
  formData.append('whyJoin', data.whyJoin.trim());

  if (data.projects && data.projects.length > 0) {
    const validProjects = data.projects.filter(p => p.title && p.title.trim() !== '');
    if (validProjects.length > 0) {
      formData.append('projects', JSON.stringify(validProjects));
    }
  }

  if (data.hasPrevInternship === 'Yes' && data.previousExperience && data.previousExperience.orgName) {
    formData.append('previousExperience', JSON.stringify(data.previousExperience));
  }

  if (data.github) formData.append('github', data.github.trim());
  if (data.linkedin) formData.append('linkedin', data.linkedin.trim());
  if (data.portfolio) formData.append('portfolio', data.portfolio.trim());
  
  if (data.certifications && data.certifications.trim()) {
    const certsArray = data.certifications.split(',').map(s => s.trim()).filter(Boolean);
    formData.append('certifications', JSON.stringify(certsArray.length > 0 ? certsArray : [data.certifications.trim()]));
  }

  // Step 6: Declarations
  formData.append('truthful', String(data.truthful));
  formData.append('noGuarantee', String(data.noGuarantee));
  formData.append('understoodConditions', String(data.understoodConditions));
  formData.append('authorizeUsage', String(data.authorizeUsage));
  formData.append('aicteNoFee', String(data.aicteNoFee));
  formData.append('termsAgreed', String(data.termsAgreed));

  // Step 5: Documents (Multipart Files accepted by Multer: resume, id_card, marksheet, noc, certificates)
  if (data.resume) {
    formData.append('resume', data.resume);
  }
  if (data.collegeId) {
    formData.append('id_card', data.collegeId);
  }
  if (data.marksheet) {
    formData.append('marksheet', data.marksheet);
  }
  if (data.noc) {
    formData.append('noc', data.noc);
  }
  if (data.certificates) {
    formData.append('certificates', data.certificates);
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      await handleHttpError(response);
    }

    const result = await response.json();
    return result;
  } catch (err: any) {
    throw err;
  }
}

/**
 * Fetches submitted application details by reference ID or database ID.
 * GET /api/applications/:applicationId
 */
export async function getApplicationById(applicationId: string | number): Promise<ApplicationRecord> {
  const baseUrl = getApiBaseUrl();
  const endpoint = `${baseUrl}/applications/${applicationId}`;

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      const cached = sessionStorage.getItem(`shm_app_${applicationId}`);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          // ignore
        }
      }
      await handleHttpError(response);
    }

    const json = await response.json();
    return json.data || json;
  } catch (err: any) {
    const cached = sessionStorage.getItem(`shm_app_${applicationId}`);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // ignore
      }
    }
    throw err;
  }
}
