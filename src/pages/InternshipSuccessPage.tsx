import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  CheckCircle2, Home, FileText, ArrowRight, ShieldCheck, 
  Calendar, User, Briefcase, Mail, Phone, Building, IndianRupee, 
  Download, Clock, Check, RefreshCw
} from 'lucide-react';
import { getApplicationById } from '../services/api';
import type { ApplicationRecord } from '../services/api';

export function InternshipSuccessPage() {
  const { applicationId: routeAppId } = useParams<{ applicationId?: string }>();
  const location = useLocation();
  const stateData = location.state || {};

  const effectiveAppId = routeAppId || stateData.applicationId || stateData.applicationNumber || 'APP-2026-CONFIRMED';

  const [applicationData, setApplicationData] = useState<ApplicationRecord | null>(stateData.data || null);
  const [isLoading, setIsLoading] = useState(!stateData.applicantName && Boolean(routeAppId));
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (routeAppId) {
      // First check sessionStorage cache
      const cached = sessionStorage.getItem(`shm_app_${routeAppId}`);
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          if (parsed) {
            setApplicationData(parsed.data || parsed);
          }
        } catch {
          // ignore
        }
      }

      // Also attempt to fetch fresh from backend API
      getApplicationById(routeAppId)
        .then(data => {
          if (data) {
            setApplicationData(data);
          }
        })
        .catch(() => {
          // If server returned 404 or offline, keep local state or cached data silently
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [routeAppId]);

  // Normalize displayed values
  const appNumber = applicationData?.application_number || 
    applicationData?.applicationNumber || 
    stateData.applicationNumber || 
    effectiveAppId;

  const applicantName = applicationData?.full_name || 
    applicationData?.fullName || 
    stateData.applicantName || 
    'Internship Applicant';

  const email = applicationData?.email || stateData.email || '';
  const mobile = applicationData?.mobile_number || applicationData?.phone || stateData.mobile || '';

  const internshipTitle = applicationData?.role_title || 
    applicationData?.internship_title || 
    stateData.internshipRole || 
    'Technical Internship';

  const department = applicationData?.domain || stateData.department || 'Engineering & Technology';
  const stipend = applicationData?.monthly_stipend || stateData.stipend || '';
  const appliedDate = applicationData?.applied_at 
    ? new Date(applicationData.applied_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-4 sm:px-6 bg-background overflow-hidden flex items-center justify-center">
      {/* Background Decorative Glows */}
      <div className="absolute w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-[#00A8E8]/10 rounded-full blur-[100px] bottom-10 right-[-10%] pointer-events-none" />

      <div className="max-w-2xl w-full relative z-10 text-center">
        <Card hoverGlow={false} sweep={false} className="bg-white border-slate-200 shadow-2xl p-6 sm:p-10 text-left">
          
          {/* Header Icon */}
          <div className="flex flex-col items-center text-center border-b border-slate-100 pb-6">
            <div className="w-16 h-16 bg-emerald-50 rounded-full border border-emerald-200 flex items-center justify-center text-emerald-600 mb-3 shadow-sm animate-bounce">
              <CheckCircle2 size={36} />
            </div>
            <span className="text-2xl">🎉</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1 mb-1">
              Application Submitted Successfully
            </h1>
            <p className="text-slate-600 font-medium text-xs sm:text-sm max-w-lg">
              Thank you for applying for an internship at SHM Technologies LLP. Your application has been logged in our systems.
            </p>
          </div>

          {/* Reference ID Card */}
          <div className="my-6 p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-2xl flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-orbitron font-extrabold text-slate-500 uppercase tracking-wider block">
                Official Application Reference ID
              </span>
              <span className="font-mono text-lg sm:text-xl font-extrabold text-[#00A8E8]">
                {appNumber}
              </span>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-300 px-3 py-1 rounded-full uppercase tracking-wider">
              ✓ Received / In Review
            </span>
          </div>

          {/* Summary Details */}
          <div className="space-y-3 py-2 text-xs font-semibold text-slate-700">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="flex items-center gap-2 text-slate-500">
                <User size={14} className="text-[#00A8E8]" /> Applicant Name:
              </span>
              <span className="font-bold text-[#0B2545]">{applicantName}</span>
            </div>

            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="flex items-center gap-2 text-slate-500">
                <Briefcase size={14} className="text-[#00A8E8]" /> Position Applied:
              </span>
              <span className="font-bold text-[#0B2545]">{internshipTitle}</span>
            </div>

            {department && (
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <span className="flex items-center gap-2 text-slate-500">
                  <Building size={14} className="text-[#00A8E8]" /> Department:
                </span>
                <span className="font-bold text-[#0B2545]">{department}</span>
              </div>
            )}

            {email && (
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <span className="flex items-center gap-2 text-slate-500">
                  <Mail size={14} className="text-[#00A8E8]" /> Registered Email:
                </span>
                <span className="font-bold text-[#0B2545]">{email}</span>
              </div>
            )}

            {mobile && (
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <span className="flex items-center gap-2 text-slate-500">
                  <Phone size={14} className="text-[#00A8E8]" /> Contact Number:
                </span>
                <span className="font-bold text-[#0B2545]">{mobile}</span>
              </div>
            )}

            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="flex items-center gap-2 text-slate-500">
                <Calendar size={14} className="text-[#00A8E8]" /> Submission Date:
              </span>
              <span className="font-bold text-[#0B2545]">{appliedDate}</span>
            </div>
          </div>

          {/* What Happens Next */}
          <div className="my-6 p-5 bg-sky-50/70 border border-[#00A8E8]/20 rounded-2xl">
            <h4 className="font-montserrat font-extrabold text-sm text-[#0B2545] mb-2 flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#00A8E8]" />
              What Happens Next?
            </h4>
            <ul className="text-xs text-slate-600 font-medium space-y-2 list-disc list-inside">
              <li>Our technical hiring committee reviews your academic credentials and submitted projects.</li>
              <li>Shortlisted candidates will receive an interview invitation or technical evaluation link via email within 3–5 working days.</li>
              <li>Please keep your application reference ID (<span className="font-mono font-bold text-[#0B2545]">{appNumber}</span>) for all future communications.</li>
              <li>SHM Technologies LLP does not collect any registration or training fee for internship opportunities.</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-slate-100">
            <Link to="/" className="w-full sm:w-1/2">
              <Button variant="secondary" className="w-full text-xs font-bold gap-2 py-3">
                <Home size={14} /> Back to Homepage
              </Button>
            </Link>
            <Link to="/internship" className="w-full sm:w-1/2">
              <Button variant="accent" className="w-full text-xs font-bold gap-2 py-3">
                Browse All Internships <ArrowRight size={14} />
              </Button>
            </Link>
          </div>

        </Card>
      </div>
    </div>
  );
}

export default InternshipSuccessPage;
