import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { 
  User, GraduationCap, Briefcase, Code, FileText, CheckCircle2, 
  ArrowRight, ArrowLeft, ShieldCheck, Plus, Trash2, Upload, AlertCircle, 
  Sparkles, Check, Clock, MapPin, IndianRupee, Users, Calendar, 
  Search, RefreshCw, AlertTriangle, ChevronRight, Building, Award, Eye
} from 'lucide-react';
import { 
  getInternships, 
  getInternshipById, 
  submitApplication, 
  normalizeInternship 
} from '../services/api';
import type { NormalizedInternship } from '../services/api';
import { subscribeToInternshipEvents } from '../services/socket';
import { 
  validateFullName, 
  validateMobileNumber, 
  validateDateOfBirth, 
  validateCity, 
  validatePermanentAddress, 
  validateCollegeName, 
  validateDegree, 
  validateBranch, 
  validateCgpaPercentage, 
  validateRegNumber, 
  validateAicteReferenceId, 
  validateAicteInstituteId, 
  validateSingleTechnicalSkill, 
  validateWhyJoin, 
  validateProjectTitle, 
  validateProjectDescription, 
  validateSafeUrl, 
  validateDocumentFile
} from '../utils/formValidation';

// Indian States dropdown list
const INDIAN_STATES = [
  "Andhra Pradesh", "Telangana", "Karnataka", "Tamil Nadu", "Maharashtra", 
  "Delhi", "Gujarat", "Kerala", "West Bengal", "Odisha", "Madhya Pradesh", 
  "Punjab", "Rajasthan", "Uttar Pradesh", "Bihar", "Other"
];

export function InternshipPage() {
  const navigate = useNavigate();
  const { internshipId } = useParams<{ internshipId?: string }>();
  const formRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // ---------------- CATALOGUE / LISTING STATE ----------------
  const [internshipsList, setInternshipsList] = useState<NormalizedInternship[]>([]);
  const [isListLoading, setIsListLoading] = useState(true);
  const [listError, setListError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModeFilter, setSelectedModeFilter] = useState('All');

  // ---------------- APPLICATION FORM STATE ----------------
  const [selectedInternship, setSelectedInternship] = useState<NormalizedInternship | null>(null);
  const [isInternshipLoading, setIsInternshipLoading] = useState(false);
  const [internshipError, setInternshipError] = useState('');

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stepError, setStepError] = useState('');

  // Granular Field Validation & Error States
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});
  const [fileErrors, setFileErrors] = useState<Record<string, string>>({});
  const [skillInputError, setSkillInputError] = useState('');

  // Step 1: Personal Details
  const [personal, setPersonal] = useState({
    fullName: '',
    email: '',
    mobile: '',
    sameAsMobile: true,
    whatsapp: '',
    dob: '',
    gender: '',
    city: '',
    state: 'Andhra Pradesh',
    permanentAddress: ''
  });

  // Step 2: Education
  const [education, setEducation] = useState({
    collegeName: '',
    degree: 'B.Tech',
    otherDegree: '',
    branch: 'Computer Science Engineering',
    academicStatus: '3rd Year',
    currentSemester: 'Semester 5',
    graduationYear: '2027',
    cgpa: '',
    regNumber: '',
    isAicteApproved: 'Yes',
    aicteInstituteId: ''
  });

  // Step 3: Internship Details
  const [internshipDetails, setInternshipDetails] = useState({
    joiningDate: '',
    availableFullDuration: 'Yes',
    availabilityExplanation: '',
    isAictePortal: 'Yes',
    aicteReferenceId: '',
    aicteInstituteId: ''
  });

  // Step 4: Skills & Experience
  const [skillInput, setSkillInput] = useState('');
  const [skillsList, setSkillsList] = useState<{ skill: string; level: 'Beginner' | 'Intermediate' | 'Advanced' }[]>([
    { skill: 'ReactJS', level: 'Intermediate' },
    { skill: 'Python', level: 'Advanced' }
  ]);
  const [whyJoin, setWhyJoin] = useState('');
  
  // Projects
  const [hasCompletedProjects, setHasCompletedProjects] = useState('Yes');
  const [projectsList, setProjectsList] = useState<Array<{ title: string; desc: string; url: string }>>([
    { title: '', desc: '', url: '' }
  ]);
  const [projectErrors, setProjectErrors] = useState<Array<{ title?: string; desc?: string; url?: string }>>([
    {}
  ]);

  // Previous Internship Experience
  const [hasPrevInternship, setHasPrevInternship] = useState('No');
  const [prevInternship, setPrevInternship] = useState({
    orgName: '',
    role: '',
    duration: '',
    description: ''
  });

  // Profiles
  const [profiles, setProfiles] = useState({
    github: '',
    linkedin: '',
    portfolio: '',
    certifications: ''
  });

  // Step 5: Documents (Files)
  const [documents, setDocuments] = useState<{
    resume: File | null;
    collegeId: File | null;
    marksheet: File | null;
    noc: File | null;
    certificates: File | null;
  }>({
    resume: null,
    collegeId: null,
    marksheet: null,
    noc: null,
    certificates: null
  });

  // Step 6: Declarations
  const [declarations, setDeclarations] = useState({
    truthful: false,
    noGuarantee: false,
    understoodConditions: false,
    authorizeUsage: false,
    aicteNoFee: false,
    termsAgreed: false
  });

  // ---------------- 1. INITIAL REST FETCH FOR LISTING ----------------
  const fetchAllInternships = async () => {
    setIsListLoading(true);
    setListError('');
    try {
      const data = await getInternships();
      setInternshipsList(data);
    } catch (err: any) {
      setListError(err.message || 'Unable to load open internships from server. Please verify network connection and retry.');
    } finally {
      setIsListLoading(false);
    }
  };

  useEffect(() => {
    fetchAllInternships();
  }, []);

  // ---------------- 2. REAL-TIME SOCKET.IO SYNCHRONIZATION ----------------
  useEffect(() => {
    const unsubscribe = subscribeToInternshipEvents({
      onCreated: (rawItem) => {
        const newItem = normalizeInternship(rawItem);
        setInternshipsList((prev) => {
          const exists = prev.some((item) => String(item.id) === String(newItem.id));
          if (exists) {
            return prev.map((item) => (String(item.id) === String(newItem.id) ? newItem : item));
          }
          return [newItem, ...prev];
        });
      },
      onUpdated: (rawItem) => {
        const updatedItem = normalizeInternship(rawItem);
        setInternshipsList((prev) =>
          prev.map((item) => (String(item.id) === String(updatedItem.id) ? updatedItem : item))
        );
        if (internshipId && String(updatedItem.id) === String(internshipId)) {
          if (!updatedItem.isAvailable) {
            setInternshipError('This internship is no longer accepting applications.');
            setSelectedInternship(updatedItem);
          } else {
            setSelectedInternship(updatedItem);
            setInternshipError('');
          }
        }
      },
      onDeleted: (payload) => {
        const deletedId = payload.id || payload.internshipId;
        setInternshipsList((prev) => prev.filter((item) => String(item.id) !== String(deletedId)));
        if (internshipId && String(deletedId) === String(internshipId)) {
          setInternshipError('This internship has been unpublished and is no longer available.');
          setSelectedInternship((prev) => (prev ? { ...prev, isAvailable: false } : null));
        }
      },
    });

    return () => {
      unsubscribe();
    };
  }, [internshipId]);

  // When internshipId is in the URL (/internship/apply/:internshipId), load that specific internship
  useEffect(() => {
    if (internshipId) {
      setIsInternshipLoading(true);
      setInternshipError('');
      setSelectedInternship(null);
      
      getInternshipById(internshipId)
        .then(data => {
          if (!data || !data.isAvailable) {
            setInternshipError('This internship is no longer available or not currently accepting applications.');
          } else {
            setSelectedInternship(data);
          }
        })
        .catch(err => {
          setInternshipError(err.message || 'This internship is no longer available.');
        })
        .finally(() => {
          setIsInternshipLoading(false);
        });
    } else {
      setSelectedInternship(null);
      setInternshipError('');
    }
  }, [internshipId]);

  // ---------------- GRANULAR INLINE VALIDATION HANDLERS ----------------

  const markTouched = (field: string) => {
    setTouchedFields(prev => ({ ...prev, [field]: true }));
  };

  const validateField = (field: string, overrideValue?: any): string | null => {
    let err: string | null = null;
    switch (field) {
      case 'fullName':
        err = validateFullName(overrideValue !== undefined ? overrideValue : personal.fullName);
        break;
      case 'email':
        const emailVal = (overrideValue !== undefined ? overrideValue : personal.email).trim();
        if (!emailVal) {
          err = 'Email address is required.';
        } else if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(emailVal)) {
          err = 'Please enter a valid email address.';
        }
        break;
      case 'mobile':
        err = validateMobileNumber(overrideValue !== undefined ? overrideValue : personal.mobile);
        break;
      case 'whatsapp':
        if (!personal.sameAsMobile) {
          err = validateMobileNumber(overrideValue !== undefined ? overrideValue : personal.whatsapp);
        }
        break;
      case 'dob':
        err = validateDateOfBirth(overrideValue !== undefined ? overrideValue : personal.dob);
        break;
      case 'city':
        err = validateCity(overrideValue !== undefined ? overrideValue : personal.city);
        break;
      case 'permanentAddress':
        err = validatePermanentAddress(overrideValue !== undefined ? overrideValue : personal.permanentAddress);
        break;
      case 'collegeName':
        err = validateCollegeName(overrideValue !== undefined ? overrideValue : education.collegeName);
        break;
      case 'otherDegree':
        if (education.degree === 'Other') {
          err = validateDegree('Other', overrideValue !== undefined ? overrideValue : education.otherDegree);
        }
        break;
      case 'branch':
        err = validateBranch(overrideValue !== undefined ? overrideValue : education.branch);
        break;
      case 'cgpa':
        err = validateCgpaPercentage(overrideValue !== undefined ? overrideValue : education.cgpa);
        break;
      case 'regNumber':
        err = validateRegNumber(overrideValue !== undefined ? overrideValue : education.regNumber);
        break;
      case 'aicteInstituteId':
        err = validateAicteInstituteId(overrideValue !== undefined ? overrideValue : education.aicteInstituteId);
        break;
      case 'joiningDate':
        if (!(overrideValue !== undefined ? overrideValue : internshipDetails.joiningDate)) {
          err = 'Preferred joining date is required.';
        }
        break;
      case 'aicteReferenceId':
        err = validateAicteReferenceId(overrideValue !== undefined ? overrideValue : internshipDetails.aicteReferenceId, internshipDetails.isAictePortal);
        break;
      case 'whyJoin':
        err = validateWhyJoin(overrideValue !== undefined ? overrideValue : whyJoin);
        break;
      case 'github':
        err = validateSafeUrl(overrideValue !== undefined ? overrideValue : profiles.github, 'github');
        break;
      case 'linkedin':
        err = validateSafeUrl(overrideValue !== undefined ? overrideValue : profiles.linkedin, 'linkedin');
        break;
      case 'portfolio':
        err = validateSafeUrl(overrideValue !== undefined ? overrideValue : profiles.portfolio, null);
        break;
    }

    setFieldErrors(prev => {
      const next = { ...prev };
      if (err) next[field] = err;
      else delete next[field];
      return next;
    });

    return err;
  };

  // ---------------- SKILLS & PROJECTS HANDLERS ----------------

  const addSkillTag = () => {
    setSkillInputError('');
    const trimmed = skillInput.trim();
    if (!trimmed) return;

    const validationErr = validateSingleTechnicalSkill(trimmed);
    if (validationErr) {
      setSkillInputError(validationErr);
      return;
    }

    const exists = skillsList.some(s => s.skill.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      setSkillInputError(`Skill "${trimmed}" is already added.`);
      return;
    }

    setSkillsList([...skillsList, { skill: trimmed, level: 'Intermediate' }]);
    setSkillInput('');
    setSkillInputError('');
  };

  const removeSkillTag = (index: number) => {
    setSkillsList(skillsList.filter((_, i) => i !== index));
  };

  const updateSkillLevel = (index: number, level: 'Beginner' | 'Intermediate' | 'Advanced') => {
    const updated = [...skillsList];
    updated[index].level = level;
    setSkillsList(updated);
  };

  const handleAddProject = () => {
    setProjectsList([...projectsList, { title: '', desc: '', url: '' }]);
    setProjectErrors([...projectErrors, {}]);
  };

  const handleRemoveProject = (index: number) => {
    setProjectsList(projectsList.filter((_, i) => i !== index));
    setProjectErrors(projectErrors.filter((_, i) => i !== index));
  };

  const handleProjectChange = (index: number, field: 'title' | 'desc' | 'url', value: string) => {
    const updated = [...projectsList];
    updated[index][field] = value;
    setProjectsList(updated);

    // Validate project field
    const updatedErrors = [...projectErrors];
    if (!updatedErrors[index]) updatedErrors[index] = {};

    if (field === 'title') {
      updatedErrors[index].title = validateProjectTitle(value) || undefined;
    } else if (field === 'desc') {
      updatedErrors[index].desc = validateProjectDescription(value) || undefined;
    } else if (field === 'url') {
      updatedErrors[index].url = validateSafeUrl(value, null) || undefined;
    }
    setProjectErrors(updatedErrors);
  };

  // ---------------- DOCUMENT UPLOAD HANDLERS ----------------
  const handleFileUpload = (
    field: 'resume' | 'collegeId' | 'marksheet' | 'noc' | 'certificates',
    file: File | null,
    isRequired: boolean,
    label: string
  ) => {
    if (!file) {
      setDocuments(prev => ({ ...prev, [field]: null }));
      if (isRequired) {
        setFileErrors(prev => ({ ...prev, [field]: `${label} is required.` }));
      } else {
        setFileErrors(prev => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
      return;
    }

    const err = validateDocumentFile(file, isRequired, label);
    if (err) {
      setFileErrors(prev => ({ ...prev, [field]: err }));
      setDocuments(prev => ({ ...prev, [field]: null }));
    } else {
      setFileErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
      setDocuments(prev => ({ ...prev, [field]: file }));
    }
  };

  // ---------------- COMPREHENSIVE STEP VALIDATION ----------------
  const validateStep = (step: number): boolean => {
    setStepError('');

    if (step === 1) {
      const eName = validateField('fullName');
      const eEmail = validateField('email');
      const eMobile = validateField('mobile');
      const eWhatsapp = !personal.sameAsMobile ? validateField('whatsapp') : null;
      const eDob = validateField('dob');
      const eCity = validateField('city');
      const eAddr = validateField('permanentAddress');

      markTouched('fullName');
      markTouched('email');
      markTouched('mobile');
      markTouched('dob');
      markTouched('city');
      markTouched('permanentAddress');

      if (!personal.gender) {
        setStepError('Please select your gender.');
        return false;
      }

      const firstErr = eName || eEmail || eMobile || eWhatsapp || eDob || eCity || eAddr;
      if (firstErr) {
        setStepError(firstErr);
        return false;
      }
      return true;
    }

    if (step === 2) {
      const eCol = validateField('collegeName');
      const eDeg = education.degree === 'Other' ? validateField('otherDegree') : null;
      const eBranch = validateField('branch');
      const eCgpa = validateField('cgpa');
      const eReg = validateField('regNumber');
      const eInst = education.isAicteApproved === 'Yes' ? validateField('aicteInstituteId') : null;

      markTouched('collegeName');
      markTouched('otherDegree');
      markTouched('branch');
      markTouched('cgpa');
      markTouched('regNumber');
      markTouched('aicteInstituteId');

      const firstErr = eCol || eDeg || eBranch || eCgpa || eReg || eInst;
      if (firstErr) {
        setStepError(firstErr);
        return false;
      }
      return true;
    }

    if (step === 3) {
      if (!selectedInternship) {
        setStepError('Internship details not loaded. Please select an active internship.');
        return false;
      }
      const eJoin = validateField('joiningDate');
      const eRef = internshipDetails.isAictePortal === 'Yes' ? validateField('aicteReferenceId') : null;

      markTouched('joiningDate');
      markTouched('aicteReferenceId');

      if (internshipDetails.availableFullDuration === 'No' && !internshipDetails.availabilityExplanation.trim()) {
        setStepError('Please provide a brief explanation of your duration availability.');
        return false;
      }

      const firstErr = eJoin || eRef;
      if (firstErr) {
        setStepError(firstErr);
        return false;
      }
      return true;
    }

    if (step === 4) {
      if (skillsList.length === 0) {
        setStepError('Please add at least one technical skill.');
        return false;
      }
      for (const item of skillsList) {
        const sErr = validateSingleTechnicalSkill(item.skill);
        if (sErr) {
          setStepError(sErr);
          return false;
        }
      }

      const eWhy = validateField('whyJoin');
      markTouched('whyJoin');
      if (eWhy) {
        setStepError(eWhy);
        return false;
      }

      if (hasCompletedProjects === 'Yes') {
        for (let i = 0; i < projectsList.length; i++) {
          const p = projectsList[i];
          if (p.title || p.desc || p.url) {
            const tErr = validateProjectTitle(p.title);
            if (tErr) {
              setStepError(`Project #${i + 1}: ${tErr}`);
              return false;
            }
            const dErr = validateProjectDescription(p.desc);
            if (dErr) {
              setStepError(`Project #${i + 1}: ${dErr}`);
              return false;
            }
            const uErr = validateSafeUrl(p.url, null);
            if (uErr) {
              setStepError(`Project #${i + 1}: ${uErr}`);
              return false;
            }
          }
        }
      }

      const eGit = validateField('github');
      const eLin = validateField('linkedin');
      const ePort = validateField('portfolio');

      const urlErr = eGit || eLin || ePort;
      if (urlErr) {
        setStepError(urlErr);
        return false;
      }
      return true;
    }

    if (step === 5) {
      const eResume = validateDocumentFile(documents.resume, true, 'Resume / CV');
      const eCollegeId = validateDocumentFile(documents.collegeId, true, 'College ID Card');
      const eMarksheet = validateDocumentFile(documents.marksheet, false, 'Latest Marksheet');
      const eNoc = validateDocumentFile(documents.noc, false, 'College NOC');
      const eCerts = validateDocumentFile(documents.certificates, false, 'Relevant Certificates');

      const firstDocErr = eResume || eCollegeId || eMarksheet || eNoc || eCerts;
      if (firstDocErr) {
        setStepError(firstDocErr);
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 6));
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handlePrevStep = () => {
    setStepError('');
    setCurrentStep(prev => Math.max(prev - 1, 1));
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // ---------------- FINAL APPLICATION SUBMISSION ----------------
  const handleFinalSubmit = async () => {
    if (!selectedInternship) {
      setStepError('Internship record missing. Please reload the page.');
      return;
    }

    // Comprehensive Re-Validation Across All 6 Steps
    for (let s = 1; s <= 5; s++) {
      if (!validateStep(s)) {
        setCurrentStep(s);
        if (formRef.current) formRef.current.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    // Step 6: Check mandatory declarations
    if (!declarations.truthful || !declarations.noGuarantee || !declarations.understoodConditions || !declarations.authorizeUsage || !declarations.termsAgreed) {
      setStepError('Please check all mandatory applicant declarations to proceed.');
      return;
    }

    if (internshipDetails.isAictePortal === 'Yes' && !declarations.aicteNoFee) {
      setStepError('Please confirm the AICTE No-Fee policy declaration.');
      return;
    }

    if (!documents.resume || !documents.collegeId) {
      setStepError('Resume and College ID are required.');
      setCurrentStep(5);
      return;
    }

    setIsSubmitting(true);
    setStepError('');

    try {
      const response = await submitApplication({
        internshipId: selectedInternship.id,
        fullName: personal.fullName.trim(),
        email: personal.email.trim(),
        mobile: personal.mobile.trim(),
        whatsapp: personal.sameAsMobile ? personal.mobile.trim() : (personal.whatsapp ? personal.whatsapp.trim() : undefined),
        dob: personal.dob,
        gender: personal.gender,
        city: personal.city.trim(),
        state: personal.state,
        permanentAddress: personal.permanentAddress ? personal.permanentAddress.trim() : undefined,
        collegeName: education.collegeName.trim(),
        degree: education.degree,
        otherDegree: education.otherDegree ? education.otherDegree.trim() : undefined,
        branch: education.branch.trim(),
        academicStatus: education.academicStatus,
        currentSemester: education.currentSemester,
        graduationYear: education.graduationYear,
        cgpa: education.cgpa.trim(),
        regNumber: education.regNumber ? education.regNumber.trim() : undefined,
        isAicteApproved: education.isAicteApproved,
        aicteInstituteId: education.aicteInstituteId ? education.aicteInstituteId.trim() : undefined,
        joiningDate: internshipDetails.joiningDate,
        availableFullDuration: internshipDetails.availableFullDuration,
        availabilityExplanation: internshipDetails.availabilityExplanation ? internshipDetails.availabilityExplanation.trim() : undefined,
        isAictePortal: internshipDetails.isAictePortal,
        aicteReferenceId: internshipDetails.aicteReferenceId ? internshipDetails.aicteReferenceId.trim() : undefined,
        skills: skillsList,
        whyJoin: whyJoin.trim(),
        projects: hasCompletedProjects === 'Yes' ? projectsList.filter(p => p.title.trim() !== '') : [],
        hasPrevInternship: hasPrevInternship,
        previousExperience: hasPrevInternship === 'Yes' && prevInternship.orgName ? prevInternship : undefined,
        github: profiles.github ? profiles.github.trim() : undefined,
        linkedin: profiles.linkedin ? profiles.linkedin.trim() : undefined,
        portfolio: profiles.portfolio ? profiles.portfolio.trim() : undefined,
        certifications: profiles.certifications ? profiles.certifications.trim() : undefined,
        truthful: declarations.truthful,
        noGuarantee: declarations.noGuarantee,
        understoodConditions: declarations.understoodConditions,
        authorizeUsage: declarations.authorizeUsage,
        aicteNoFee: declarations.aicteNoFee,
        termsAgreed: declarations.termsAgreed,
        resume: documents.resume,
        collegeId: documents.collegeId,
        marksheet: documents.marksheet,
        noc: documents.noc,
        certificates: documents.certificates,
      });

      const returnedAppId = response.applicationNumber || response.applicationId || (response.data && (response.data.application_number || response.data.id)) || 'APP-2026-CONFIRMED';

      // Persist in sessionStorage for refresh resiliency
      const sessionPayload = {
        applicationId: returnedAppId,
        applicationNumber: response.applicationNumber || (response.data && response.data.application_number) || returnedAppId,
        applicantName: personal.fullName,
        email: personal.email,
        mobile: personal.mobile,
        internshipRole: selectedInternship.displayTitle,
        department: selectedInternship.displayDepartment,
        stipend: selectedInternship.displayStipend,
        appliedAt: new Date().toISOString(),
        status: 'Received',
        data: response.data || null,
      };

      try {
        sessionStorage.setItem(`shm_app_${returnedAppId}`, JSON.stringify(sessionPayload));
        if (response.data && response.data.id) {
          sessionStorage.setItem(`shm_app_${response.data.id}`, JSON.stringify(sessionPayload));
        }
      } catch {
        // ignore sessionStorage errors
      }

      // Navigate to dedicated success page
      navigate(`/internships/application-success/${returnedAppId}`, {
        state: sessionPayload
      });
    } catch (err: any) {
      setIsSubmitting(false);
      setStepError(err.message || 'Failed to submit application. Please verify all details and try again.');
    }
  };

  const stepsList = [
    { num: 1, title: "Personal Details", icon: <User size={14} /> },
    { num: 2, title: "Education", icon: <GraduationCap size={14} /> },
    { num: 3, title: "Internship", icon: <Briefcase size={14} /> },
    { num: 4, title: "Skills", icon: <Code size={14} /> },
    { num: 5, title: "Documents", icon: <FileText size={14} /> },
    { num: 6, title: "Review", icon: <ShieldCheck size={14} /> },
  ];

  const filteredInternships = internshipsList.filter(item => {
    const query = searchQuery.toLowerCase();
    const skillsText = item.requiredSkills.join(' ').toLowerCase();
    const matchesSearch = item.displayTitle.toLowerCase().includes(query) ||
      item.displayDepartment.toLowerCase().includes(query) ||
      item.displayLocation.toLowerCase().includes(query) ||
      skillsText.includes(query);
    const matchesMode = selectedModeFilter === 'All' || item.displayMode.toLowerCase().includes(selectedModeFilter.toLowerCase());
    return matchesSearch && matchesMode;
  });

  // =========================================================================
  // VIEW 1: INVALID / CLOSED INTERNSHIP ERROR SCREEN (Apply URL)
  // =========================================================================
  if (internshipId && internshipError && !isInternshipLoading) {
    return (
      <div className="relative min-h-screen pt-32 pb-24 px-4 sm:px-6 bg-background overflow-hidden flex items-center justify-center">
        <div className="absolute w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px] -top-20 -left-20 pointer-events-none" />
        <div className="max-w-xl w-full relative z-10 text-center">
          <Card hoverGlow={false} sweep={false} className="bg-white border-slate-200 shadow-xl p-8 sm:p-12 text-center">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-200">
              <AlertTriangle size={32} />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0B2545] mb-2">
              This internship is no longer available.
            </h2>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              The requested internship track (ID: <span className="font-mono font-bold text-slate-800">{internshipId}</span>) does not exist, has expired, or is no longer accepting new applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/internship">
                <Button variant="primary" className="gap-2 text-xs font-bold w-full sm:w-auto">
                  <Briefcase size={14} /> Browse All Open Internships
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: LOADING SKELETON (SPECIFIC INTERNSHIP APPLICATION)
  // =========================================================================
  if (internshipId && isInternshipLoading) {
    return (
      <div className="relative min-h-screen pt-32 pb-24 px-4 sm:px-6 bg-background overflow-hidden flex items-center justify-center">
        <div className="max-w-md w-full text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#00A8E8] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="font-montserrat font-bold text-sm text-[#0B2545] tracking-wide">
            Loading Internship Application...
          </p>
          <span className="text-xs text-slate-500 font-medium">Fetching verified position from SHM API</span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: APPLICATION FORM FOR LOCKED INTERNSHIP (/internship/apply/:id)
  // =========================================================================
  if (internshipId && selectedInternship) {
    return (
      <div className="relative min-h-screen pt-32 pb-24 px-4 sm:px-6 bg-background overflow-hidden text-left">
        {/* Background Glows */}
        <div className="absolute w-[500px] h-[500px] bg-[#00A8E8]/10 rounded-full blur-[120px] -top-20 -left-20 pointer-events-none" />
        <div className="absolute w-[400px] h-[400px] bg-[#0B2545]/10 rounded-full blur-[100px] bottom-10 right-[-10%] pointer-events-none" />

        <div className="max-w-4xl mx-auto w-full relative z-10" ref={formRef}>
          
          {/* Breadcrumb Navigation */}
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/internship" className="hover:text-[#00A8E8] transition-colors flex items-center gap-1">
              <ArrowLeft size={13} /> All Internships
            </Link>
            <ChevronRight size={14} />
            <Link to={`/internship/${selectedInternship.id}`} className="hover:text-[#00A8E8] transition-colors">
              {selectedInternship.displayTitle}
            </Link>
            <ChevronRight size={14} />
            <span className="text-[#0B2545] font-bold">Application Form</span>
          </div>

          {/* PAGE HEADER */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#00A8E8]/30 bg-[#00A8E8]/10 text-[#0B2545] mb-3 text-xs font-bold font-orbitron tracking-widest uppercase shadow-sm">
              <GraduationCap className="w-4 h-4 text-[#00A8E8]" />
              Official Internship Application
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0B2545] tracking-tight mb-2">
              Apply for {selectedInternship.displayTitle}
            </h1>
            <p className="text-sm text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
              Complete your student application below. All fields marked with * are required.
            </p>
          </div>

          {/* NON-EDITABLE INTERNSHIP BADGE SUMMARY */}
          <div className="mb-8 p-5 bg-gradient-to-r from-[#0B2545] to-[#011627] text-white rounded-2xl shadow-lg border border-slate-700/50">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3 mb-3">
              <div>
                <span className="text-[10px] font-orbitron font-extrabold tracking-widest text-[#00A8E8] uppercase block">
                  Target Position #{selectedInternship.id}
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-white">
                  {selectedInternship.displayTitle}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[11px] font-bold font-orbitron px-3 py-1 rounded-full uppercase border ${
                  selectedInternship.displayType === 'Stipend-Based' 
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                    : 'bg-white/10 text-slate-200 border-white/20'
                }`}>
                  {selectedInternship.displayType}
                </span>
                <span className="text-[11px] font-bold font-orbitron px-3 py-1 rounded-full uppercase bg-[#00A8E8]/20 text-[#00A8E8] border border-[#00A8E8]/40">
                  {selectedInternship.displayMode}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-medium text-slate-300">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Department</span>
                <span className="text-white font-bold">{selectedInternship.displayDepartment}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Location</span>
                <span className="text-white font-bold">{selectedInternship.displayLocation}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Duration</span>
                <span className="text-white font-bold">{selectedInternship.displayDuration}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Monthly Stipend</span>
                <span className="text-[#00A8E8] font-extrabold text-sm">{selectedInternship.displayStipend}</span>
              </div>
            </div>
          </div>

          {/* PROGRESS INDICATOR STEP BAR */}
          <div className="mb-10 p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
            <div className="flex items-center justify-between min-w-[620px] px-2">
              {stepsList.map((step, idx) => {
                const isActive = currentStep === step.num;
                const isCompleted = currentStep > step.num;

                return (
                  <div key={step.num} className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        if (step.num < currentStep) setCurrentStep(step.num);
                      }}
                      disabled={step.num > currentStep}
                      className={`flex items-center gap-2 transition-all ${
                        isActive 
                          ? 'text-[#00A8E8] font-bold' 
                          : isCompleted 
                            ? 'text-[#0B2545] font-semibold cursor-pointer' 
                            : 'text-slate-400 font-medium opacity-60'
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                        isActive 
                          ? 'bg-[#00A8E8] text-white shadow-md' 
                          : isCompleted 
                            ? 'bg-[#0B2545] text-white' 
                            : 'bg-slate-200 text-slate-600'
                      }`}>
                        {isCompleted ? <Check size={14} /> : step.num}
                      </div>
                      <span className="text-xs whitespace-nowrap">{step.title}</span>
                    </button>

                    {idx < stepsList.length - 1 && (
                      <div className={`h-[2px] w-8 sm:w-12 transition-all ${
                        currentStep > step.num ? 'bg-[#0B2545]' : 'bg-slate-200'
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* FORM CONTAINER CARD */}
          <Card hoverGlow sweep={false} className="bg-white border-slate-200 shadow-xl p-6 sm:p-10 text-left relative">
            
            {/* STEP ERROR DISPLAY */}
            {stepError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-600 text-xs font-semibold animate-shake">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{stepError}</span>
              </div>
            )}

            {/* ================= STEP 1: PERSONAL DETAILS ================= */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545]">
                    Step 1 — Personal Information
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Please provide your personal details accurately.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Input
                      label="Full Name *"
                      maxLength={80}
                      counter={{ current: personal.fullName.length, max: 80 }}
                      placeholder="e.g. Rahul Kumar"
                      error={fieldErrors.fullName}
                      hint="Official name as per college records. Alphabets and spaces only."
                      value={personal.fullName}
                      onBlur={() => validateField('fullName')}
                      onChange={e => {
                        setPersonal({ ...personal, fullName: e.target.value });
                        if (touchedFields.fullName) validateField('fullName', e.target.value);
                      }}
                    />
                  </div>

                  <Input
                    label="Email Address *"
                    type="email"
                    placeholder="yourname@example.com"
                    error={fieldErrors.email}
                    hint="Official email for selection notifications."
                    value={personal.email}
                    onBlur={() => validateField('email')}
                    onChange={e => {
                      setPersonal({ ...personal, email: e.target.value });
                      if (touchedFields.email) validateField('email', e.target.value);
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    label="Mobile Number *"
                    maxLength={16}
                    placeholder="+91 9876543210"
                    error={fieldErrors.mobile}
                    hint="Country code followed by 10 numeric digits."
                    value={personal.mobile}
                    onBlur={() => validateField('mobile')}
                    onChange={e => {
                      setPersonal({ ...personal, mobile: e.target.value });
                      if (touchedFields.mobile) validateField('mobile', e.target.value);
                    }}
                  />

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      WhatsApp Number
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700 font-medium my-1">
                      <input
                        type="checkbox"
                        checked={personal.sameAsMobile}
                        onChange={e => setPersonal({ ...personal, sameAsMobile: e.target.checked })}
                        className="w-4 h-4 rounded text-[#00A8E8] focus:ring-[#00A8E8]"
                      />
                      <span>Same as Mobile Number</span>
                    </label>
                    {!personal.sameAsMobile && (
                      <Input
                        maxLength={16}
                        placeholder="+91 9876543210"
                        error={fieldErrors.whatsapp}
                        hint="Country code followed by 10 digits."
                        value={personal.whatsapp}
                        onBlur={() => validateField('whatsapp')}
                        onChange={e => {
                          setPersonal({ ...personal, whatsapp: e.target.value });
                          if (touchedFields.whatsapp) validateField('whatsapp', e.target.value);
                        }}
                      />
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      aria-invalid={Boolean(fieldErrors.dob)}
                      className={`w-full px-4 py-3 bg-white border rounded-xl text-[#0B2545] focus:outline-none focus:border-[#00A8E8] text-sm font-medium ${
                        fieldErrors.dob ? 'border-red-500 bg-red-50/50' : 'border-slate-300'
                      }`}
                      value={personal.dob}
                      onBlur={() => validateField('dob')}
                      onChange={e => {
                        setPersonal({ ...personal, dob: e.target.value });
                        if (touchedFields.dob) validateField('dob', e.target.value);
                      }}
                    />
                    <span className="text-[11px] text-slate-500 font-medium">
                      Applicant must be at least 16 years of age.
                    </span>
                    {fieldErrors.dob && (
                      <span className="text-xs text-red-600 font-medium tracking-wide">
                        {fieldErrors.dob}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Gender *
                    </label>
                    <select
                      className="w-full px-4 py-3.5 bg-white border border-slate-300 rounded-xl text-[#0B2545] focus:outline-none focus:border-[#00A8E8] text-sm font-medium"
                      value={personal.gender}
                      onChange={e => setPersonal({ ...personal, gender: e.target.value })}
                    >
                      <option value="">Select Gender ▼</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <Input
                    label="Current City *"
                    maxLength={30}
                    counter={{ current: personal.city.length, max: 30 }}
                    placeholder="e.g. Visakhapatnam"
                    error={fieldErrors.city}
                    hint="Alphabets and spaces only."
                    value={personal.city}
                    onBlur={() => validateField('city')}
                    onChange={e => {
                      setPersonal({ ...personal, city: e.target.value });
                      if (touchedFields.city) validateField('city', e.target.value);
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      State *
                    </label>
                    <select
                      className="w-full px-4 py-3.5 bg-white border border-slate-300 rounded-xl text-[#0B2545] focus:outline-none focus:border-[#00A8E8] text-sm font-medium"
                      value={personal.state}
                      onChange={e => setPersonal({ ...personal, state: e.target.value })}
                    >
                      {INDIAN_STATES.map(st => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <Textarea
                      label="Permanent Address (Optional)"
                      maxLength={120}
                      rows={3}
                      counter={{ current: personal.permanentAddress.length, max: 120 }}
                      placeholder="e.g. 12-4/56, MG Road, Hyderabad"
                      error={fieldErrors.permanentAddress}
                      hint="Optional. Only letters, numbers, spaces, and /, -, , characters."
                      value={personal.permanentAddress}
                      onBlur={() => validateField('permanentAddress')}
                      onChange={e => {
                        setPersonal({ ...personal, permanentAddress: e.target.value });
                        if (touchedFields.permanentAddress) validateField('permanentAddress', e.target.value);
                      }}
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-100">
                  <Button variant="accent" onClick={handleNextStep} className="gap-2 text-xs font-bold">
                    Continue <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            )}

            {/* ================= STEP 2: EDUCATIONAL INFORMATION ================= */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545]">
                    Step 2 — Educational Information
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Enter details regarding your academic institution and qualification.
                  </p>
                </div>

                <Input
                  label="College / University Name *"
                  maxLength={60}
                  counter={{ current: education.collegeName.length, max: 60 }}
                  placeholder="e.g. Andhra University"
                  error={fieldErrors.collegeName}
                  hint="Official institution name. Alphabets and spaces only."
                  value={education.collegeName}
                  onBlur={() => validateField('collegeName')}
                  onChange={e => {
                    setEducation({ ...education, collegeName: e.target.value });
                    if (touchedFields.collegeName) validateField('collegeName', e.target.value);
                  }}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Degree / Qualification *
                    </label>
                    <select
                      className="w-full px-4 py-3.5 bg-white border border-slate-300 rounded-xl text-[#0B2545] focus:outline-none focus:border-[#00A8E8] text-sm font-medium"
                      value={education.degree}
                      onChange={e => setEducation({ ...education, degree: e.target.value })}
                    >
                      <option value="B.Tech">B.Tech</option>
                      <option value="B.E.">B.E.</option>
                      <option value="BCA">BCA</option>
                      <option value="MCA">MCA</option>
                      <option value="B.Sc">B.Sc</option>
                      <option value="M.Sc">M.Sc</option>
                      <option value="M.Tech">M.Tech</option>
                      <option value="Diploma">Diploma</option>
                      <option value="MBA">MBA</option>
                      <option value="BBA">BBA</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {education.degree === 'Other' && (
                    <Input
                      label="If Other, Specify Qualification *"
                      maxLength={60}
                      placeholder="e.g. Integrated M.Tech"
                      error={fieldErrors.otherDegree}
                      value={education.otherDegree}
                      onBlur={() => validateField('otherDegree')}
                      onChange={e => {
                        setEducation({ ...education, otherDegree: e.target.value });
                        if (touchedFields.otherDegree) validateField('otherDegree', e.target.value);
                      }}
                    />
                  )}

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Branch / Specialization *
                    </label>
                    <select
                      className="w-full px-4 py-3.5 bg-white border border-slate-300 rounded-xl text-[#0B2545] focus:outline-none focus:border-[#00A8E8] text-sm font-medium"
                      value={education.branch}
                      onChange={e => setEducation({ ...education, branch: e.target.value })}
                    >
                      <option value="Computer Science Engineering">Computer Science Engineering</option>
                      <option value="Information Technology">Information Technology</option>
                      <option value="Cybersecurity">Cybersecurity</option>
                      <option value="Artificial Intelligence & ML">Artificial Intelligence & ML</option>
                      <option value="Data Science">Data Science</option>
                      <option value="Electronics & Communication">Electronics & Communication</option>
                      <option value="Electrical & Electronics">Electrical & Electronics</option>
                      <option value="Mechanical">Mechanical</option>
                      <option value="Other">Other Specialization</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Current Academic Status *
                    </label>
                    <select
                      className="w-full px-4 py-3.5 bg-white border border-slate-300 rounded-xl text-[#0B2545] focus:outline-none focus:border-[#00A8E8] text-sm font-medium"
                      value={education.academicStatus}
                      onChange={e => setEducation({ ...education, academicStatus: e.target.value })}
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                      <option value="Final Year">Final Year</option>
                      <option value="Graduated">Graduated</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Current Semester
                    </label>
                    <select
                      className="w-full px-4 py-3.5 bg-white border border-slate-300 rounded-xl text-[#0B2545] focus:outline-none focus:border-[#00A8E8] text-sm font-medium"
                      value={education.currentSemester}
                      onChange={e => setEducation({ ...education, currentSemester: e.target.value })}
                    >
                      {[1,2,3,4,5,6,7,8].map(s => (
                        <option key={s} value={`Semester ${s}`}>Semester {s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Expected / Graduation Year *
                    </label>
                    <select
                      className="w-full px-4 py-3.5 bg-white border border-slate-300 rounded-xl text-[#0B2545] focus:outline-none focus:border-[#00A8E8] text-sm font-medium"
                      value={education.graduationYear}
                      onChange={e => setEducation({ ...education, graduationYear: e.target.value })}
                    >
                      {['2024','2025','2026','2027','2028','2029'].map(y => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    label="Current CGPA / Percentage *"
                    maxLength={6}
                    placeholder="e.g. 8.75 or 85"
                    error={fieldErrors.cgpa}
                    hint="Digits and single decimal point only (e.g. 8.75 or 85)."
                    value={education.cgpa}
                    onBlur={() => validateField('cgpa')}
                    onChange={e => {
                      setEducation({ ...education, cgpa: e.target.value });
                      if (touchedFields.cgpa) validateField('cgpa', e.target.value);
                    }}
                  />
                  <Input
                    label="College Roll / Registration Number (Optional)"
                    maxLength={18}
                    placeholder="e.g. 21A91A0501"
                    error={fieldErrors.regNumber}
                    hint="Optional. Alphanumeric only (no spaces or symbols)."
                    value={education.regNumber}
                    onBlur={() => validateField('regNumber')}
                    onChange={e => {
                      setEducation({ ...education, regNumber: e.target.value });
                      if (touchedFields.regNumber) validateField('regNumber', e.target.value);
                    }}
                  />
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545] block">
                    Is your institution AICTE affiliated/approved?
                  </label>
                  <div className="flex items-center gap-6">
                    {['Yes', 'No', "Don't Know"].map(opt => (
                      <label key={opt} className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                        <input
                          type="radio"
                          name="aicteApproved"
                          value={opt}
                          checked={education.isAicteApproved === opt}
                          onChange={e => setEducation({ ...education, isAicteApproved: e.target.value })}
                          className="text-[#00A8E8] focus:ring-[#00A8E8]"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>

                  {education.isAicteApproved === 'Yes' && (
                    <div className="mt-3 pt-3 border-t border-slate-200">
                      <Input
                        label="AICTE Institute ID (Optional)"
                        maxLength={16}
                        placeholder="e.g. 1-234567890"
                        error={fieldErrors.aicteInstituteId}
                        hint="Optional. Alphanumeric only (max 16 characters)."
                        value={education.aicteInstituteId}
                        onBlur={() => validateField('aicteInstituteId')}
                        onChange={e => {
                          setEducation({ ...education, aicteInstituteId: e.target.value });
                          if (touchedFields.aicteInstituteId) validateField('aicteInstituteId', e.target.value);
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <Button variant="secondary" onClick={handlePrevStep} className="gap-2 text-xs font-bold">
                    <ArrowLeft size={14} /> Previous
                  </Button>
                  <Button variant="accent" onClick={handleNextStep} className="gap-2 text-xs font-bold">
                    Continue <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            )}

            {/* ================= STEP 3: INTERNSHIP DETAILS ================= */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545]">
                    Step 3 — Internship Preferences
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Review your assigned internship parameters and specify your availability.
                  </p>
                </div>

                {/* NON-EDITABLE INTERNSHIP DETAILS CARD */}
                <div className="p-5 bg-[#00A8E8]/5 border border-[#00A8E8]/30 rounded-2xl relative overflow-hidden text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#00A8E8]/20 pb-3 mb-3">
                    <div>
                      <span className="text-[10px] font-orbitron font-extrabold tracking-wider text-[#00A8E8] uppercase block">
                        Verified Position (Database ID #{selectedInternship.id})
                      </span>
                      <h4 className="font-montserrat font-extrabold text-lg text-[#0B2545]">
                        {selectedInternship.displayTitle}
                      </h4>
                    </div>
                    <span className={`text-xs font-bold font-orbitron px-3 py-1 rounded-full uppercase border ${
                      selectedInternship.displayType === 'Stipend-Based' 
                        ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30' 
                        : 'bg-slate-200 text-slate-700 border-slate-300'
                    }`}>
                      {selectedInternship.displayType}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold text-slate-700">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block">Department</span>
                      <span className="text-[#0B2545]">{selectedInternship.displayDepartment}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block">Location &amp; Mode</span>
                      <span className="text-[#0B2545]">{selectedInternship.displayLocation} ({selectedInternship.displayMode})</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block">Duration</span>
                      <span className="text-[#0B2545]">{selectedInternship.displayDuration}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block">Stipend</span>
                      <span className="text-[#00A8E8] font-extrabold">{selectedInternship.displayStipend}</span>
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-[#00A8E8]/10 text-[11px] text-slate-500 font-medium">
                    Application Deadline: <span className="font-bold text-slate-700">{selectedInternship.displayDeadline}</span> • Openings: <span className="font-bold text-slate-700">{selectedInternship.displayOpenings}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Preferred Joining Date *
                    </label>
                    <input
                      type="date"
                      aria-invalid={Boolean(fieldErrors.joiningDate)}
                      className={`w-full px-4 py-3 bg-white border rounded-xl text-[#0B2545] focus:outline-none focus:border-[#00A8E8] text-sm font-medium ${
                        fieldErrors.joiningDate ? 'border-red-500 bg-red-50/50' : 'border-slate-300'
                      }`}
                      value={internshipDetails.joiningDate}
                      onBlur={() => validateField('joiningDate')}
                      onChange={e => {
                        setInternshipDetails({ ...internshipDetails, joiningDate: e.target.value });
                        if (touchedFields.joiningDate) validateField('joiningDate', e.target.value);
                      }}
                    />
                    {fieldErrors.joiningDate && (
                      <span className="text-xs text-red-600 font-medium tracking-wide">
                        {fieldErrors.joiningDate}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Available for full duration ({selectedInternship.displayDuration})? *
                    </label>
                    <div className="flex items-center gap-6 py-2">
                      {['Yes', 'No'].map(val => (
                        <label key={val} className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                          <input
                            type="radio"
                            name="availFull"
                            value={val}
                            checked={internshipDetails.availableFullDuration === val}
                            onChange={e => setInternshipDetails({ ...internshipDetails, availableFullDuration: e.target.value })}
                            className="text-[#00A8E8] focus:ring-[#00A8E8]"
                          />
                          <span>{val}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {internshipDetails.availableFullDuration === 'No' && (
                  <Textarea
                    label="Explain Your Availability *"
                    maxLength={150}
                    placeholder="Enter availability details e.g., semester exams from Dec 10-20..."
                    value={internshipDetails.availabilityExplanation}
                    onChange={e => setInternshipDetails({ ...internshipDetails, availabilityExplanation: e.target.value })}
                  />
                )}

                {/* AICTE PORTAL CONDITIONAL SECTION */}
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545] block">
                    Are you applying through the AICTE National Internship Portal? *
                  </label>
                  <div className="flex items-center gap-6">
                    {['Yes', 'No'].map(val => (
                      <label key={val} className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                        <input
                          type="radio"
                          name="aictePortal"
                          value={val}
                          checked={internshipDetails.isAictePortal === val}
                          onChange={e => setInternshipDetails({ ...internshipDetails, isAictePortal: e.target.value })}
                          className="text-[#00A8E8] focus:ring-[#00A8E8]"
                        />
                        <span>{val}</span>
                      </label>
                    ))}
                  </div>

                  {internshipDetails.isAictePortal === 'Yes' && (
                    <div className="mt-4 pt-4 border-t border-slate-200 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          label="AICTE Internship/Application Reference ID *"
                          maxLength={16}
                          placeholder="e.g. AICTE2026ABC123"
                          error={fieldErrors.aicteReferenceId}
                          hint="Alphanumeric only (max 16 characters)."
                          value={internshipDetails.aicteReferenceId}
                          onBlur={() => validateField('aicteReferenceId')}
                          onChange={e => {
                            setInternshipDetails({ ...internshipDetails, aicteReferenceId: e.target.value });
                            if (touchedFields.aicteReferenceId) validateField('aicteReferenceId', e.target.value);
                          }}
                        />
                        <Input
                          label="AICTE Institute ID (Optional)"
                          maxLength={16}
                          placeholder="e.g. 1-234567890"
                          error={fieldErrors.aicteInstituteId}
                          hint="Optional. Alphanumeric only (max 16 characters)."
                          value={internshipDetails.aicteInstituteId}
                          onBlur={() => validateField('aicteInstituteId')}
                          onChange={e => {
                            setInternshipDetails({ ...internshipDetails, aicteInstituteId: e.target.value });
                            if (touchedFields.aicteInstituteId) validateField('aicteInstituteId', e.target.value);
                          }}
                        />
                      </div>

                      <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-left">
                        <span className="font-orbitron font-extrabold text-[10px] text-amber-700 tracking-wider uppercase block mb-1">
                          AICTE Internship Applicant Notice
                        </span>
                        <p className="text-xs text-amber-900 leading-relaxed font-semibold">
                          SHM Technologies LLP does not collect any registration fee, training fee, security deposit, or other charges from students for internship opportunities offered through the AICTE National Internship Portal.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <Button variant="secondary" onClick={handlePrevStep} className="gap-2 text-xs font-bold">
                    <ArrowLeft size={14} /> Previous
                  </Button>
                  <Button variant="accent" onClick={handleNextStep} className="gap-2 text-xs font-bold">
                    Continue <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            )}

            {/* ================= STEP 4: SKILLS & EXPERIENCE ================= */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545]">
                    Step 4 — Skills &amp; Experience
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Add your core technical skills, projects, and professional background.
                  </p>
                </div>

                {/* TECHNICAL SKILLS TAG INPUT */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Technical Skills * (Max 8 characters per skill, Alphanumeric only)
                    </label>
                    <span className="text-[11px] font-mono text-slate-400">
                      {skillInput.length} / 8 chars
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      maxLength={8}
                      placeholder="e.g. Python, ReactJS, NodeJS"
                      className={`flex-1 px-4 py-3 bg-white border rounded-xl text-[#0B2545] focus:outline-none focus:border-[#00A8E8] text-sm font-medium ${
                        skillInputError ? 'border-red-500 bg-red-50/50' : 'border-slate-300'
                      }`}
                      value={skillInput}
                      onChange={e => {
                        setSkillInput(e.target.value);
                        setSkillInputError('');
                      }}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addSkillTag();
                        }
                      }}
                    />
                    <Button variant="secondary" onClick={addSkillTag} className="text-xs font-bold shrink-0">
                      <Plus size={14} /> Add Skill
                    </Button>
                  </div>

                  {skillInputError && (
                    <span className="text-xs text-red-600 font-medium tracking-wide">
                      {skillInputError}
                    </span>
                  )}

                  {/* SKILL TAGS WITH LEVEL MAPPING */}
                  <div className="flex flex-wrap gap-3 mt-3">
                    {skillsList.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 border border-slate-300 rounded-xl text-xs font-semibold">
                        <span className="text-[#0B2545] font-bold">{item.skill}</span>
                        <select
                          className="bg-white border border-slate-300 rounded-md text-[10px] px-1.5 py-0.5 text-slate-700 font-bold focus:outline-none"
                          value={item.level}
                          onChange={e => updateSkillLevel(idx, e.target.value as any)}
                        >
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                        </select>
                        <button 
                          type="button" 
                          onClick={() => removeSkillTag(idx)} 
                          className="text-slate-400 hover:text-red-500 transition-colors ml-1"
                          title="Remove skill"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <Textarea
                  label="Why do you want to join this internship? *"
                  maxLength={100}
                  counter={{ current: whyJoin.length, max: 100 }}
                  placeholder="Explain why you want to join (between 30 and 100 characters, alphabets and spaces only)..."
                  error={fieldErrors.whyJoin}
                  hint="Must be between 30 and 100 characters. Alphabets and spaces only."
                  value={whyJoin}
                  onBlur={() => validateField('whyJoin')}
                  onChange={e => {
                    setWhyJoin(e.target.value);
                    if (touchedFields.whyJoin) validateField('whyJoin', e.target.value);
                  }}
                />

                {/* PROJECTS SECTION */}
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545] block">
                    Have you completed any technical projects?
                  </label>
                  <div className="flex items-center gap-6">
                    {['Yes', 'No'].map(val => (
                      <label key={val} className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                        <input
                          type="radio"
                          name="hasProjects"
                          value={val}
                          checked={hasCompletedProjects === val}
                          onChange={e => setHasCompletedProjects(e.target.value)}
                          className="text-[#00A8E8] focus:ring-[#00A8E8]"
                        />
                        <span>{val}</span>
                      </label>
                    ))}
                  </div>

                  {hasCompletedProjects === 'Yes' && (
                    <div className="space-y-4 pt-3 border-t border-slate-200">
                      {projectsList.map((proj, pIdx) => (
                        <div key={pIdx} className="p-4 bg-white border border-slate-200 rounded-xl space-y-3 relative">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#00A8E8] uppercase">Project #{pIdx + 1}</span>
                            {projectsList.length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveProject(pIdx)}
                                className="text-xs text-red-500 hover:underline flex items-center gap-1 font-semibold"
                              >
                                <Trash2 size={12} /> Remove
                              </button>
                            )}
                          </div>

                          <Input
                            label="Project Title"
                            maxLength={18}
                            counter={{ current: proj.title.length, max: 18 }}
                            placeholder="e.g. Student Portal"
                            error={projectErrors[pIdx]?.title}
                            hint="Max 18 characters. Alphabets and spaces only."
                            value={proj.title}
                            onChange={e => handleProjectChange(pIdx, 'title', e.target.value)}
                          />

                          <Textarea
                            label="Project Description"
                            maxLength={200}
                            counter={{ current: proj.desc.length, max: 200 }}
                            placeholder="Describe project technologies, features, and contributions (40 to 200 characters)..."
                            error={projectErrors[pIdx]?.desc}
                            hint="Must be between 40 and 200 characters. Letters, numbers, and spaces only."
                            value={proj.desc}
                            onChange={e => handleProjectChange(pIdx, 'desc', e.target.value)}
                          />

                          <Input
                            label="Project URL / GitHub Link"
                            placeholder="https://github.com/example/project"
                            error={projectErrors[pIdx]?.url}
                            hint="Valid HTTP or HTTPS URL."
                            value={proj.url}
                            onChange={e => handleProjectChange(pIdx, 'url', e.target.value)}
                          />
                        </div>
                      ))}

                      <Button variant="secondary" onClick={handleAddProject} className="text-xs font-bold gap-1">
                        <Plus size={14} /> Add Another Project
                      </Button>
                    </div>
                  )}
                </div>

                {/* PREVIOUS INTERNSHIP EXPERIENCE */}
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545] block">
                    Have you completed an internship before?
                  </label>
                  <div className="flex items-center gap-6">
                    {['Yes', 'No'].map(val => (
                      <label key={val} className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                        <input
                          type="radio"
                          name="prevIntern"
                          value={val}
                          checked={hasPrevInternship === val}
                          onChange={e => setHasPrevInternship(e.target.value)}
                          className="text-[#00A8E8] focus:ring-[#00A8E8]"
                        />
                        <span>{val}</span>
                      </label>
                    ))}
                  </div>

                  {hasPrevInternship === 'Yes' && (
                    <div className="space-y-4 pt-3 border-t border-slate-200">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          label="Organization Name"
                          maxLength={60}
                          placeholder="Company name"
                          value={prevInternship.orgName}
                          onChange={e => setPrevInternship({ ...prevInternship, orgName: e.target.value })}
                        />
                        <Input
                          label="Role / Internship Title"
                          maxLength={60}
                          placeholder="e.g. Web Developer Intern"
                          value={prevInternship.role}
                          onChange={e => setPrevInternship({ ...prevInternship, role: e.target.value })}
                        />
                      </div>
                      <Input
                        label="Duration"
                        maxLength={40}
                        placeholder="e.g. 2 Months (May - July 2025)"
                        value={prevInternship.duration}
                        onChange={e => setPrevInternship({ ...prevInternship, duration: e.target.value })}
                      />
                      <Textarea
                        label="Description of Responsibilities"
                        maxLength={200}
                        placeholder="Key tasks completed during your previous internship..."
                        value={prevInternship.description}
                        onChange={e => setPrevInternship({ ...prevInternship, description: e.target.value })}
                      />
                    </div>
                  )}
                </div>

                {/* PROFILES & PORTFOLIO */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    label="GitHub Profile (Optional)"
                    placeholder="https://github.com/username"
                    error={fieldErrors.github}
                    hint="Optional. Valid GitHub profile URL on github.com."
                    value={profiles.github}
                    onBlur={() => validateField('github')}
                    onChange={e => {
                      setProfiles({ ...profiles, github: e.target.value });
                      if (touchedFields.github) validateField('github', e.target.value);
                    }}
                  />
                  <Input
                    label="LinkedIn Profile (Optional)"
                    placeholder="https://www.linkedin.com/in/username"
                    error={fieldErrors.linkedin}
                    hint="Optional. Valid LinkedIn profile URL on linkedin.com."
                    value={profiles.linkedin}
                    onBlur={() => validateField('linkedin')}
                    onChange={e => {
                      setProfiles({ ...profiles, linkedin: e.target.value });
                      if (touchedFields.linkedin) validateField('linkedin', e.target.value);
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    label="Portfolio / Personal Website (Optional)"
                    placeholder="https://yourportfolio.com"
                    error={fieldErrors.portfolio}
                    hint="Optional. Complete portfolio URL starting with https://."
                    value={profiles.portfolio}
                    onBlur={() => validateField('portfolio')}
                    onChange={e => {
                      setProfiles({ ...profiles, portfolio: e.target.value });
                      if (touchedFields.portfolio) validateField('portfolio', e.target.value);
                    }}
                  />
                  <Input
                    label="Certifications (Optional)"
                    maxLength={100}
                    placeholder="e.g. AWS Certified, CEH, Cisco CCNA"
                    value={profiles.certifications}
                    onChange={e => setProfiles({ ...profiles, certifications: e.target.value })}
                  />
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <Button variant="secondary" onClick={handlePrevStep} className="gap-2 text-xs font-bold">
                    <ArrowLeft size={14} /> Previous
                  </Button>
                  <Button variant="accent" onClick={handleNextStep} className="gap-2 text-xs font-bold">
                    Continue <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            )}

            {/* ================= STEP 5: DOCUMENTS ================= */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545]">
                    Step 5 — Documents &amp; Proofs
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Upload your resume, college ID card, and academic proofs. Max size: 2 MB per file. Allowed formats: PDF, DOC, JPG, JPEG, PNG.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Resume Upload */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Resume / CV * (PDF, DOC, JPG, PNG, Max 2MB)
                    </label>
                    <div className={`relative border-2 border-dashed rounded-xl p-5 bg-slate-50 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      fileErrors.resume ? 'border-red-400 bg-red-50/40' : 'border-slate-300 hover:border-[#00A8E8]'
                    }`}>
                      <input
                        type="file"
                        accept=".pdf,.doc,.jpg,.jpeg,.png"
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        onChange={e => {
                          const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
                          handleFileUpload('resume', file, true, 'Resume / CV');
                        }}
                      />
                      <Upload className="text-[#00A8E8] mb-2" size={24} />
                      <span className="text-xs font-bold text-[#0B2545] text-center px-2">
                        {documents.resume ? documents.resume.name : "Click or Drag Resume Here"}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium mt-1">
                        Allowed: PDF, DOC, JPG, JPEG, PNG (Max: 2MB)
                      </span>
                    </div>
                    {fileErrors.resume && (
                      <span className="text-xs text-red-600 font-medium tracking-wide">
                        {fileErrors.resume}
                      </span>
                    )}
                  </div>

                  {/* College ID Card */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      College ID Card * (PDF, DOC, JPG, PNG, Max 2MB)
                    </label>
                    <div className={`relative border-2 border-dashed rounded-xl p-5 bg-slate-50 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      fileErrors.collegeId ? 'border-red-400 bg-red-50/40' : 'border-slate-300 hover:border-[#00A8E8]'
                    }`}>
                      <input
                        type="file"
                        accept=".pdf,.doc,.jpg,.jpeg,.png"
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        onChange={e => {
                          const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
                          handleFileUpload('collegeId', file, true, 'College ID Card');
                        }}
                      />
                      <Upload className="text-[#00A8E8] mb-2" size={24} />
                      <span className="text-xs font-bold text-[#0B2545] text-center px-2">
                        {documents.collegeId ? documents.collegeId.name : "Upload College ID Card"}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium mt-1">
                        Allowed: PDF, DOC, JPG, JPEG, PNG (Max: 2MB)
                      </span>
                    </div>
                    {fileErrors.collegeId && (
                      <span className="text-xs text-red-600 font-medium tracking-wide">
                        {fileErrors.collegeId}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Latest Marksheet */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      Latest Marksheet (Optional)
                    </label>
                    <div className={`relative border-2 border-dashed rounded-xl p-4 bg-slate-50 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      fileErrors.marksheet ? 'border-red-400 bg-red-50/40' : 'border-slate-300 hover:border-[#00A8E8]'
                    }`}>
                      <input
                        type="file"
                        accept=".pdf,.doc,.jpg,.jpeg,.png"
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        onChange={e => {
                          const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
                          handleFileUpload('marksheet', file, false, 'Latest Marksheet');
                        }}
                      />
                      <span className="text-xs font-bold text-[#0B2545] text-center px-2">
                        {documents.marksheet ? documents.marksheet.name : "Upload Marksheet (Max 2MB)"}
                      </span>
                    </div>
                    {fileErrors.marksheet && (
                      <span className="text-xs text-red-600 font-medium tracking-wide">
                        {fileErrors.marksheet}
                      </span>
                    )}
                  </div>

                  {/* College NOC */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                      College NOC / Permission Letter (Optional)
                    </label>
                    <div className={`relative border-2 border-dashed rounded-xl p-4 bg-slate-50 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      fileErrors.noc ? 'border-red-400 bg-red-50/40' : 'border-slate-300 hover:border-[#00A8E8]'
                    }`}>
                      <input
                        type="file"
                        accept=".pdf,.doc,.jpg,.jpeg,.png"
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        onChange={e => {
                          const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
                          handleFileUpload('noc', file, false, 'College NOC');
                        }}
                      />
                      <span className="text-xs font-bold text-[#0B2545] text-center px-2">
                        {documents.noc ? documents.noc.name : "Upload NOC Letter (Max 2MB)"}
                      </span>
                    </div>
                    {fileErrors.noc && (
                      <span className="text-xs text-red-600 font-medium tracking-wide">
                        {fileErrors.noc}
                      </span>
                    )}
                  </div>
                </div>

                {/* Additional Certificates */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                    Certifications / Supporting Proofs (Optional)
                  </label>
                  <div className={`relative border-2 border-dashed rounded-xl p-4 bg-slate-50 flex flex-col items-center justify-center cursor-pointer transition-all ${
                    fileErrors.certificates ? 'border-red-400 bg-red-50/40' : 'border-slate-300 hover:border-[#00A8E8]'
                  }`}>
                    <input
                      type="file"
                      accept=".pdf,.doc,.jpg,.jpeg,.png"
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      onChange={e => {
                        const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
                        handleFileUpload('certificates', file, false, 'Relevant Certificates');
                      }}
                    />
                    <span className="text-xs font-bold text-[#0B2545] text-center px-2">
                      {documents.certificates ? documents.certificates.name : "Upload Certificate Proofs (Max 2MB)"}
                    </span>
                  </div>
                  {fileErrors.certificates && (
                    <span className="text-xs text-red-600 font-medium tracking-wide">
                      {fileErrors.certificates}
                    </span>
                  )}
                </div>

                {/* SECURITY NOTICE BANNER */}
                <div className="p-4 bg-slate-100 border border-slate-200 rounded-xl text-left flex items-start gap-3">
                  <ShieldCheck size={18} className="text-[#00A8E8] shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-600 font-medium leading-relaxed">
                    <span className="font-bold text-[#0B2545]">Document Security:</span> All uploaded files undergo automated MIME and magic-byte signature validation and are stored securely with randomized identifiers.
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <Button variant="secondary" onClick={handlePrevStep} className="gap-2 text-xs font-bold">
                    <ArrowLeft size={14} /> Previous
                  </Button>
                  <Button variant="accent" onClick={handleNextStep} className="gap-2 text-xs font-bold">
                    Review Application <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            )}

            {/* ================= STEP 6: REVIEW & DECLARATION ================= */}
            {currentStep === 6 && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545]">
                    Step 6 — Review &amp; Declaration
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Please review your information carefully before final submission.
                  </p>
                </div>

                {/* READ-ONLY SUMMARY CARDS */}
                <div className="space-y-4">
                  {/* Personal Summary */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                    <div className="text-xs text-slate-700">
                      <span className="font-orbitron font-extrabold text-[10px] text-[#00A8E8] uppercase block">Personal Details</span>
                      <p className="font-bold text-[#0B2545] text-sm mt-0.5">{personal.fullName}</p>
                      <p>{personal.email} • {personal.mobile}</p>
                      <p>{personal.city}, {personal.state}</p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => setCurrentStep(1)} className="text-[11px] font-bold">
                      Edit
                    </Button>
                  </div>

                  {/* Education Summary */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                    <div className="text-xs text-slate-700">
                      <span className="font-orbitron font-extrabold text-[10px] text-[#00A8E8] uppercase block">Educational Details</span>
                      <p className="font-bold text-[#0B2545] text-sm mt-0.5">{education.collegeName}</p>
                      <p>{education.degree} – {education.branch} ({education.academicStatus})</p>
                      <p>Graduation: {education.graduationYear} • CGPA / %: {education.cgpa}</p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => setCurrentStep(2)} className="text-[11px] font-bold">
                      Edit
                    </Button>
                  </div>

                  {/* Internship Summary */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                    <div className="text-xs text-slate-700">
                      <span className="font-orbitron font-extrabold text-[10px] text-[#00A8E8] uppercase block">Target Position</span>
                      <p className="font-bold text-[#0B2545] text-sm mt-0.5">{selectedInternship.displayTitle} (ID: #{selectedInternship.id})</p>
                      <p>Department: {selectedInternship.displayDepartment} • Mode: {selectedInternship.displayMode} • Duration: {selectedInternship.displayDuration}</p>
                      <p>Stipend: <span className="text-[#00A8E8] font-bold">{selectedInternship.displayStipend}</span> • Preferred Joining: {internshipDetails.joiningDate}</p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => setCurrentStep(3)} className="text-[11px] font-bold">
                      Edit
                    </Button>
                  </div>

                  {/* Skills Summary */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                    <div className="text-xs text-slate-700">
                      <span className="font-orbitron font-extrabold text-[10px] text-[#00A8E8] uppercase block">Technical Skills</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {skillsList.map((s, idx) => (
                          <span key={idx} className="bg-slate-200 text-[#0B2545] px-2 py-0.5 rounded text-[10px] font-bold">
                            {s.skill} ({s.level})
                          </span>
                        ))}
                      </div>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => setCurrentStep(4)} className="text-[11px] font-bold">
                      Edit
                    </Button>
                  </div>

                  {/* Documents Summary */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                    <div className="text-xs text-slate-700">
                      <span className="font-orbitron font-extrabold text-[10px] text-[#00A8E8] uppercase block">Attached Documents</span>
                      <p>✓ Resume: {documents.resume?.name || "Not uploaded"}</p>
                      <p>✓ College ID: {documents.collegeId?.name || "Not uploaded"}</p>
                      {documents.marksheet && <p>✓ Marksheet: {documents.marksheet.name}</p>}
                      {documents.noc && <p>✓ NOC: {documents.noc.name}</p>}
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => setCurrentStep(5)} className="text-[11px] font-bold">
                      Edit
                    </Button>
                  </div>
                </div>

                {/* MANDATORY APPLICANT DECLARATION CHECKBOXES */}
                <div className="p-5 bg-sky-50/50 border border-[#00A8E8]/20 rounded-2xl space-y-3 text-left">
                  <h4 className="font-montserrat font-extrabold text-sm text-[#0B2545] mb-3">
                    Applicant Declarations &amp; Confirmations *
                  </h4>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-0.5 w-4 h-4 text-[#00A8E8] rounded focus:ring-[#00A8E8]"
                      checked={declarations.truthful}
                      onChange={e => setDeclarations({ ...declarations, truthful: e.target.checked })}
                    />
                    <span className="text-xs text-slate-700 font-semibold leading-relaxed">
                      I declare that the information provided in this application is true and accurate to the best of my knowledge.
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-0.5 w-4 h-4 text-[#00A8E8] rounded focus:ring-[#00A8E8]"
                      checked={declarations.noGuarantee}
                      onChange={e => setDeclarations({ ...declarations, noGuarantee: e.target.checked })}
                    />
                    <span className="text-xs text-slate-700 font-semibold leading-relaxed">
                      I understand that submitting this application does not guarantee selection for an internship at SHM Technologies LLP.
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-0.5 w-4 h-4 text-[#00A8E8] rounded focus:ring-[#00A8E8]"
                      checked={declarations.understoodConditions}
                      onChange={e => setDeclarations({ ...declarations, understoodConditions: e.target.checked })}
                    />
                    <span className="text-xs text-slate-700 font-semibold leading-relaxed">
                      I confirm that I have reviewed and understood the internship role, duration, work mode, stipend and other applicable conditions before submitting my application.
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-0.5 w-4 h-4 text-[#00A8E8] rounded focus:ring-[#00A8E8]"
                      checked={declarations.authorizeUsage}
                      onChange={e => setDeclarations({ ...declarations, authorizeUsage: e.target.checked })}
                    />
                    <span className="text-xs text-slate-700 font-semibold leading-relaxed">
                      I authorize SHM Technologies LLP to use the information and documents submitted through this form for internship evaluation, communication, selection and onboarding purposes.
                    </span>
                  </label>

                  {/* Conditional AICTE Declaration */}
                  {internshipDetails.isAictePortal === 'Yes' && (
                    <label className="flex items-start gap-3 cursor-pointer bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20">
                      <input
                        type="checkbox"
                        className="mt-0.5 w-4 h-4 text-amber-600 rounded focus:ring-amber-500"
                        checked={declarations.aicteNoFee}
                        onChange={e => setDeclarations({ ...declarations, aicteNoFee: e.target.checked })}
                      />
                      <span className="text-xs text-amber-900 font-bold leading-relaxed">
                        I understand that SHM Technologies LLP does not charge students any fee for internship opportunities offered through the AICTE National Internship Portal.
                      </span>
                    </label>
                  )}

                  <label className="flex items-start gap-3 cursor-pointer pt-2">
                    <input
                      type="checkbox"
                      className="mt-0.5 w-4 h-4 text-[#00A8E8] rounded focus:ring-[#00A8E8]"
                      checked={declarations.termsAgreed}
                      onChange={e => setDeclarations({ ...declarations, termsAgreed: e.target.checked })}
                    />
                    <span className="text-xs text-[#0B2545] font-extrabold leading-relaxed">
                      I agree to the Privacy Policy and Terms &amp; Conditions of SHM Technologies LLP.
                    </span>
                  </label>
                </div>

                {/* FINAL SUBMIT BUTTON */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <Button variant="secondary" onClick={handlePrevStep} className="gap-2 text-xs font-bold" disabled={isSubmitting}>
                    <ArrowLeft size={14} /> Previous
                  </Button>
                  <Button 
                    variant="accent" 
                    size="lg"
                    onClick={handleFinalSubmit}
                    isLoading={isSubmitting}
                    disabled={isSubmitting}
                    className="gap-2 text-xs font-extrabold uppercase tracking-widest shadow-md py-4 px-8"
                  >
                    <Sparkles size={16} /> {isSubmitting ? 'SUBMITTING APPLICATION...' : 'SUBMIT APPLICATION'}
                  </Button>
                </div>
              </div>
            )}

          </Card>

        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 4: PUBLIC INTERNSHIP LISTING (when no internshipId in URL or /internship)
  // =========================================================================
  return (
    <div className="relative min-h-screen pt-32 pb-24 px-4 sm:px-6 bg-background overflow-hidden text-left">
      {/* Ambient background glows */}
      <div className="absolute w-[500px] h-[500px] bg-[#00A8E8]/10 rounded-full blur-[120px] -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-[#0B2545]/10 rounded-full blur-[100px] bottom-10 right-[-10%] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* HERO BANNER */}
        <motion.div 
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00A8E8]/30 bg-[#00A8E8]/10 text-[#0B2545] mb-4 text-xs font-bold font-orbitron tracking-widest uppercase shadow-xs">
            <Award className="w-4 h-4 text-[#00A8E8]" />
            SHM Technical Internship Programs 2026
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#0B2545] tracking-tight mb-4 leading-tight">
            Launch Your Career in <br />
            <span className="text-gradient-cyan-blue">Enterprise Tech &amp; AI</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
            Gain verified hands-on industry experience building scalable cloud microservices, cyber defense systems, and AI evaluation engines with SHM Technologies LLP.
          </p>
        </motion.div>

        {/* SEARCH & FILTERS BAR */}
        <motion.div 
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08, ease: "easeOut" }}
          className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm mb-10"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search by role, tech stack, or location..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-[#0B2545] focus:outline-none focus:border-[#00A8E8] transition-all shadow-xs"
              />
            </div>

            {/* Mode Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {['All', 'Hybrid', 'Remote', 'On-Site'].map(mode => (
                <button
                  key={mode}
                  onClick={() => setSelectedModeFilter(mode)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 whitespace-nowrap cursor-pointer active:scale-95 ${
                    selectedModeFilter === mode
                      ? 'bg-[#0B2545] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {mode}
                </button>
              ))}
              
              <button
                onClick={fetchAllInternships}
                title="Refresh listings from database"
                className="p-2 text-slate-500 hover:text-[#00A8E8] rounded-xl hover:bg-slate-100 transition-colors cursor-pointer shrink-0 active:scale-90"
              >
                <RefreshCw size={16} className={isListLoading ? 'animate-spin text-[#00A8E8]' : ''} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* =========================================================================
            STATE A: LOADING SKELETON
            ========================================================================= */}
        {isListLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(k => (
              <Card key={k} className="p-6 bg-white border-slate-200 animate-pulse space-y-4">
                <div className="h-4 bg-slate-200 rounded w-1/3" />
                <div className="h-6 bg-slate-200 rounded w-3/4" />
                <div className="space-y-2 py-3 border-y border-slate-100">
                  <div className="h-3 bg-slate-200 rounded w-1/2" />
                  <div className="h-3 bg-slate-200 rounded w-2/3" />
                  <div className="h-3 bg-slate-200 rounded w-1/2" />
                </div>
                <div className="flex gap-2 pt-2">
                  <div className="h-10 bg-slate-200 rounded-xl w-1/2" />
                  <div className="h-10 bg-slate-200 rounded-xl w-1/2" />
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* =========================================================================
            STATE B: API ERROR STATE
            ========================================================================= */}
        {!isListLoading && listError && (
          <div className="p-8 sm:p-12 bg-red-50/80 border border-red-200 rounded-3xl text-center max-w-xl mx-auto shadow-sm">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={32} />
            </div>
            <h3 className="text-xl font-extrabold text-red-900 mb-2">
              Unable to Load Internship Openings
            </h3>
            <p className="text-xs text-red-700 font-medium mb-6 leading-relaxed">
              {listError}
            </p>
            <Button variant="secondary" onClick={fetchAllInternships} className="gap-2 text-xs font-bold mx-auto">
              <RefreshCw size={14} /> Retry Connection
            </Button>
          </div>
        )}

        {/* =========================================================================
            STATE C: EMPTY STATE
            ========================================================================= */}
        {!isListLoading && !listError && filteredInternships.length === 0 && (
          <div className="p-12 bg-white border border-slate-200 rounded-3xl text-center max-w-md mx-auto shadow-sm">
            <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase size={28} />
            </div>
            <h3 className="text-xl font-extrabold text-[#0B2545] mb-2">
              No Open Internships Found
            </h3>
            <p className="text-xs text-slate-500 font-medium mb-6">
              {searchQuery || selectedModeFilter !== 'All' 
                ? 'No positions match your current search or filter criteria. Try resetting filters.' 
                : 'There are currently no active internship openings published by the administration.'}
            </p>
            {(searchQuery || selectedModeFilter !== 'All') && (
              <Button 
                variant="secondary" 
                onClick={() => { setSearchQuery(''); setSelectedModeFilter('All'); }}
                className="text-xs font-bold"
              >
                Reset Filters
              </Button>
            )}
          </div>
        )}

        {/* =========================================================================
            STATE D: REAL INTERNSHIPS GRID (WITH "VIEW MORE" & "APPLY NOW")
            ========================================================================= */}
        {!isListLoading && !listError && filteredInternships.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            <AnimatePresence mode="popLayout">
              {filteredInternships.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.25), ease: "easeOut" }}
                  whileHover={shouldReduceMotion || !item.isAvailable ? undefined : { y: -3, transition: { duration: 0.2 } }}
                  className="h-full flex"
                >
                  <Card 
                    hoverGlow={false} 
                    sweep={false} 
                    className={`w-full bg-white border-slate-200 shadow-sm hover:border-[#00A8E8] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group ${
                      !item.isAvailable ? 'opacity-70 bg-slate-50' : ''
                    }`}
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
                        <div className="flex items-center gap-1.5">
                          <Building size={14} className="text-[#00A8E8]" />
                          <span className="font-orbitron text-[11px] font-bold text-[#0B2545] tracking-wider uppercase">
                            {item.displayDepartment}
                          </span>
                        </div>
                        <span className={`text-[10px] font-bold font-orbitron tracking-wider px-2.5 py-0.5 rounded-full uppercase border ${
                          item.displayType === 'Stipend-Based' 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}>
                          {item.displayType}
                        </span>
                      </div>

                      {/* Title & Location */}
                      <h3 className="text-lg font-extrabold text-[#0B2545] mb-2 leading-snug group-hover:text-[#00A8E8] transition-colors duration-200">
                        {item.displayTitle}
                      </h3>

                      <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold mb-4">
                        <div className="flex items-center gap-1">
                          <MapPin size={13} className="text-[#00A8E8]" />
                          <span>{item.displayLocation}</span>
                        </div>
                        <span>•</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px] font-bold uppercase">
                          {item.displayMode}
                        </span>
                      </div>

                      {/* Description / Job Details */}
                      {item.jobDescription && (
                        <p className="text-xs text-slate-600 font-medium mb-4 line-clamp-2 leading-relaxed">
                          {item.jobDescription}
                        </p>
                      )}

                      {/* Key Properties Grid */}
                      <div className="grid grid-cols-2 gap-2.5 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs font-semibold mb-6">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Duration</span>
                          <div className="flex items-center gap-1 text-[#0B2545]">
                            <Clock size={12} className="text-[#00A8E8]" />
                            <span>{item.displayDuration}</span>
                          </div>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Stipend</span>
                          <div className="flex items-center gap-1 text-[#00A8E8] font-bold">
                            <IndianRupee size={12} />
                            <span>{item.displayStipend}</span>
                          </div>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Openings</span>
                          <div className="flex items-center gap-1 text-slate-700">
                            <Users size={12} className="text-slate-500" />
                            <span>{item.displayOpenings} Slots</span>
                          </div>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Deadline</span>
                          <div className="flex items-center gap-1 text-slate-700 text-[11px]">
                            <Calendar size={12} className="text-slate-500" />
                            <span>{item.displayDeadline}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Dual Action Buttons: VIEW MORE & APPLY NOW */}
                    <div className="pt-2 flex items-center gap-2.5">
                      <Link to={`/internship/${item.id}`} className="w-1/2 block">
                        <Button variant="secondary" className="w-full text-xs font-bold uppercase tracking-wider py-3 border border-slate-300 hover:border-[#00A8E8] group/btn">
                          <Eye size={13} className="mr-1 text-[#00A8E8] transition-transform duration-200 group-hover/btn:-translate-y-0.5" /> View More
                        </Button>
                      </Link>

                      {item.isAvailable ? (
                        <Link to={`/internship/apply/${item.id}`} className="w-1/2 block">
                          <Button variant="accent" className="w-full text-xs font-extrabold uppercase tracking-wider py-3 shadow-xs group/btn">
                            Apply Now <ArrowRight size={13} className="ml-1 transition-transform duration-200 group-hover/btn:translate-x-1" />
                          </Button>
                        </Link>
                      ) : (
                        <Button variant="secondary" disabled className="w-1/2 text-[10px] font-bold uppercase py-3 opacity-60 cursor-not-allowed">
                          Closed
                        </Button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

      </div>
    </div>
  );
}

export default InternshipPage;
