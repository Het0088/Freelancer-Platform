'use client';

import Link from 'next/link';
import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { signIn } from 'next-auth/react';

const UserTypeCard = ({ title, description, selected, onClick }: {
  title: string;
  description: string;
  selected: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`p-4 border rounded-lg text-center transition-all duration-200 ease-in-out w-full h-full flex flex-col justify-center items-center
                ${
                  selected
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-foreground)] ring-2 ring-[var(--color-primary)]'
                    : 'border-[var(--card-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/5 text-[var(--color-foreground)]'
                }`}
  >
    <div className="font-semibold text-lg">{title}</div>
    <div className="text-xs mt-1 text-[var(--color-secondary-foreground)]">{description}</div>
  </button>
);

export default function RegisterPage() {
  const router = useRouter();
  const [userType, setUserType] = useState<'FREELANCER' | 'BUSINESS' | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    website: '',
    industry: '',
    bio: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  
  const commonFieldsValid = useMemo(() => {
    if (!userType) {
      setError('Please select whether you are a Freelancer or a Business.');
      return false;
    }
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill out your name, email, and password fields.');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match. Please re-enter.');
      return false;
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long for security.');
      return false;
    }
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(formData.email)) {
        setError('Please enter a valid email address.');
        return false;
    }
    setError(null); // Clear error if all good
    return true;
  }, [userType, formData.name, formData.email, formData.password, formData.confirmPassword]);

  const goToNextStep = () => {
    if (commonFieldsValid) {
      setStep(2);
    }
  };
  
  const goToPrevStep = () => setStep(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) { // Ensure final validation if somehow submit is pressed on step 1
        if(commonFieldsValid) setStep(2);
        return;
    }

    setError(null);
    setLoading(true);

    try {
      const registrationData: any = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: userType,
        bio: formData.bio, // Common field
      };

      if (userType === 'BUSINESS') {
        registrationData.companyName = formData.companyName || formData.name; // Default to user name if company name empty
        registrationData.website = formData.website;
        registrationData.industry = formData.industry;
      }
      // Freelancer specific fields like skills would be added here if part of this form

      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registrationData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        // Handle different error formats
        let errorMessage = "Registration failed. Please try again.";
        
        if (typeof data.error === 'string') {
          errorMessage = data.error;
        } else if (data.error && typeof data.error === 'object') {
          // Handle nested error objects from Zod or other validators
          if (data.error.issues) {
            errorMessage = data.error.issues.map((i: any) => i.message).join(', ');
          } else if (data.error.message) {
            errorMessage = data.error.message;
          }
          
          // Add details if available
          if (data.details) {
            errorMessage += `: ${data.details}`;
          }
        }
        
        throw new Error(errorMessage);
      }
      
      const signInResult = await signIn('credentials', {
        redirect: false,
        email: formData.email,
        password: formData.password,
      });

      if (signInResult?.error) {
        console.error("Auto-login failed:", signInResult.error);
        setError('Account created, but automatic login failed. Please try logging in manually.');
        setTimeout(() => {
          router.push('/login');
        }, 2000);
        return;
      }
      
      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      console.error("Registration submit error:", err);
      setError(err.message || 'Failed to create account. Please try again later.');
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-[var(--color-foreground)] mb-2">I am registering as a:</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <UserTypeCard 
            title="Freelancer" 
            description="Offer your skills and services" 
            selected={userType === 'FREELANCER'} 
            onClick={() => setUserType('FREELANCER')}
          />
          <UserTypeCard 
            title="Business" 
            description="Hire talented freelancers for your projects" 
            selected={userType === 'BUSINESS'} 
            onClick={() => setUserType('BUSINESS')}
          />
        </div>
      </div>

      <Input 
        id="name" 
        name="name" 
        type="text" 
        label="Full Name"
        required 
        value={formData.name} 
        onChange={handleChange} 
        placeholder="John Doe" 
        disabled={loading} 
      />
      <Input 
        id="email" 
        name="email" 
        type="email" 
        label="Email Address"
        required 
        value={formData.email} 
        onChange={handleChange} 
        placeholder="john@example.com" 
        disabled={loading} 
      />
      <Input 
        id="password" 
        name="password" 
        type="password" 
        label="Password (min. 8 characters)"
        required 
        value={formData.password} 
        onChange={handleChange} 
        placeholder="••••••••" 
        disabled={loading} 
      />
      <Input 
        id="confirmPassword" 
        name="confirmPassword" 
        type="password" 
        label="Confirm Password"
        required 
        value={formData.confirmPassword} 
        onChange={handleChange} 
        placeholder="••••••••" 
        disabled={loading} 
      />
      
      {error && (
        <div className="rounded-md bg-red-50 p-3 border border-red-200">
          <p className="text-sm font-medium text-red-800">
            {error}
            {loading && <span className="inline-block ml-2 animate-pulse">...</span>}
          </p>
        </div>
      )}

      <Button type="button" onClick={goToNextStep} className="w-full" disabled={loading || !userType}>
        Continue
      </Button>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      {userType === 'FREELANCER' && (
        <div>
          <Textarea 
            id="bio" 
            name="bio" 
            label="Your Bio (Optional)"
            rows={4} 
            value={formData.bio} 
            onChange={handleChange} 
            placeholder="Tell clients about your skills and experience..." 
            disabled={loading} 
          />
        </div>
      )}
      {userType === 'BUSINESS' && (
        <>
          <Input 
            id="companyName" 
            name="companyName" 
            type="text" 
            label="Company Name (Optional, defaults to your name)"
            value={formData.companyName} 
            onChange={handleChange} 
            placeholder="Your Company Inc." 
            disabled={loading} 
          />
          <Input 
            id="website" 
            name="website" 
            type="url" 
            label="Company Website (Optional)"
            value={formData.website} 
            onChange={handleChange} 
            placeholder="https://yourcompany.com" 
            disabled={loading} 
          />
          <Input 
            id="industry" 
            name="industry" 
            type="text" 
            label="Industry (Optional)"
            value={formData.industry} 
            onChange={handleChange} 
            placeholder="e.g., Technology, Marketing, Design" 
            disabled={loading} 
          />
          <Textarea 
            id="bio" 
            name="bio" 
            label="Company Description (Optional)"
            rows={4} 
            value={formData.bio} 
            onChange={handleChange} 
            placeholder="Describe your company and what you do..." 
            disabled={loading} 
          />
        </>
      )}

      {error && (
        <div className="rounded-md bg-red-50 p-3 border border-red-200">
          <p className="text-sm font-medium text-red-800">
            {error}
            {loading && <span className="inline-block ml-2 animate-pulse">...</span>}
          </p>
        </div>
      )}

      <div className="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-3">
        <Button 
          type="button" 
          variant="outline" 
          onClick={goToPrevStep} 
          disabled={loading}
          className="sm:flex-1"
        >
          Back
        </Button>
        <Button 
          type="submit" 
          disabled={loading}
          className="sm:flex-1"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <LoadingSpinner size="sm" color="white" />
              Creating Account...
            </span>
          ) : 'Create Account'}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[var(--color-background)]">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[var(--color-foreground)]">
            Create Your Account
          </h1>
          <p className="mt-2 text-[var(--color-secondary-foreground)]">
            Join our platform to connect with {userType === 'FREELANCER' ? 'businesses' : userType === 'BUSINESS' ? 'freelancers' : 'opportunities'}
          </p>
        </div>
        
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">
                {step === 1 ? 'Account Information' : userType === 'FREELANCER' ? 'Freelancer Profile' : 'Business Profile'}
              </CardTitle>
              <span className="text-xs text-[var(--color-secondary-foreground)]">Step {step} of 2</span>
            </div>
            <CardDescription>
              {step === 1 
                ? 'Your basic account details'
                : 'Tell us more about your ' + (userType === 'FREELANCER' ? 'skills' : 'business')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="mt-4">
              {step === 1 ? renderStep1() : renderStep2()}
            </form>
          </CardContent>
        </Card>
        
        <p className="mt-8 text-center text-sm text-[var(--color-secondary-foreground)]">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-[var(--color-primary)] hover:text-[var(--color-primary)]/90">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
} 