import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  ArrowUpRight,
  Sparkles,
  Copy,
  Check
} from 'lucide-react';
import { ContactFormData, FormErrors } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(type);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable frontend submission / API integration point
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative bg-[#1B232C]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight inline-block">
            Contact <span className="text-[#F5A000]">Me</span>
          </h2>
          <div className="w-12 h-1 bg-[#F5A000] mx-auto mt-3 rounded-full" />
          <p className="mt-4 text-sm sm:text-base text-[#B8BEC5] max-w-lg mx-auto">
            Let&apos;s build something exceptional together. Reach out directly via the form or through my phone, email, address, and social channels.
          </p>
        </div>

        {/* 2-Column Responsive Layout: Left Info & Socials + Right Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column (5 Cols): Direct Contact Details & Social Links */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact Information Card */}
            <div className="bg-[#202020] border border-[#2E3B4B]/60 rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#F5A000] animate-ping" />
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-white">
                  Get in Touch
                </h3>
              </div>

              <p className="text-sm text-[#B8BEC5] leading-relaxed mb-6">
                I am currently open to freelance opportunities, full-time engineering roles, and web development projects. Feel free to contact me anytime.
              </p>

              {/* Info Items List */}
              <div className="space-y-4">
                
                {/* Email Item */}
                <div className="group flex items-start gap-4 p-3.5 rounded-xl bg-[#1B232C]/80 border border-[#2E3B4B]/50 hover:border-[#F5A000]/50 transition-colors">
                  <div className="w-11 h-11 rounded-lg bg-[#30445A]/70 flex items-center justify-center text-[#F5A000] shrink-0 group-hover:scale-105 transition-transform">
                    <Mail size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#B8BEC5] font-medium uppercase tracking-wider">Email Address</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm font-semibold text-white hover:text-[#F5A000] truncate block transition-colors mt-0.5"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(PERSONAL_INFO.email, 'email')}
                    className="p-1.5 rounded-md text-[#B8BEC5] hover:text-white hover:bg-[#30445A] transition-colors"
                    title="Copy Email"
                    aria-label="Copy Email"
                  >
                    {copiedItem === 'email' ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Phone Item */}
                <div className="group flex items-start gap-4 p-3.5 rounded-xl bg-[#1B232C]/80 border border-[#2E3B4B]/50 hover:border-[#F5A000]/50 transition-colors">
                  <div className="w-11 h-11 rounded-lg bg-[#30445A]/70 flex items-center justify-center text-[#F5A000] shrink-0 group-hover:scale-105 transition-transform">
                    <Phone size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#B8BEC5] font-medium uppercase tracking-wider">Phone Number</p>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="text-sm font-semibold text-white hover:text-[#F5A000] truncate block transition-colors mt-0.5"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(PERSONAL_INFO.phone, 'phone')}
                    className="p-1.5 rounded-md text-[#B8BEC5] hover:text-white hover:bg-[#30445A] transition-colors"
                    title="Copy Phone Number"
                    aria-label="Copy Phone Number"
                  >
                    {copiedItem === 'phone' ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Address Item */}
                <div className="group flex items-start gap-4 p-3.5 rounded-xl bg-[#1B232C]/80 border border-[#2E3B4B]/50 hover:border-[#F5A000]/50 transition-colors">
                  <div className="w-11 h-11 rounded-lg bg-[#30445A]/70 flex items-center justify-center text-[#F5A000] shrink-0 group-hover:scale-105 transition-transform">
                    <MapPin size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#B8BEC5] font-medium uppercase tracking-wider">Location / Address</p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {PERSONAL_INFO.address || 'Dhaka, Bangladesh'}
                    </p>
                    <p className="text-xs text-[#B8BEC5]/80">Available Worldwide (Remote)</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Media Channels Box */}
            <div className="bg-[#202020] border border-[#2E3B4B]/60 rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
              <h3 className="font-serif-heading text-lg sm:text-xl font-bold text-white mb-2">
                Connect on Social Profiles
              </h3>
              <p className="text-xs sm:text-sm text-[#B8BEC5] mb-5">
                Check out my open-source projects, career milestones, and daily dev updates.
              </p>

              <div className="grid grid-cols-3 gap-3">
                {/* GitHub */}
                <a
                  href={PERSONAL_INFO.socials?.github || 'https://github.com/imranhossen'}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-social-github"
                  className="group flex flex-col items-center justify-center p-3.5 rounded-xl bg-[#1B232C] hover:bg-[#242424] border border-[#2E3B4B]/60 hover:border-[#F5A000] transition-all duration-200 transform hover:-translate-y-1 shadow-sm"
                  aria-label="Visit Imran Hossen on GitHub"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#30445A]/60 flex items-center justify-center text-white group-hover:text-[#F5A000] group-hover:bg-[#F5A000]/10 transition-colors mb-2">
                    <Github size={20} />
                  </div>
                  <span className="text-xs font-semibold text-white group-hover:text-[#F5A000] transition-colors">GitHub</span>
                  <span className="text-[10px] text-[#B8BEC5] flex items-center gap-0.5 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    Visit <ArrowUpRight size={10} />
                  </span>
                </a>

                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.socials?.linkedin || 'https://linkedin.com/in/imranhossen'}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-social-linkedin"
                  className="group flex flex-col items-center justify-center p-3.5 rounded-xl bg-[#1B232C] hover:bg-[#242424] border border-[#2E3B4B]/60 hover:border-[#F5A000] transition-all duration-200 transform hover:-translate-y-1 shadow-sm"
                  aria-label="Visit Imran Hossen on LinkedIn"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#30445A]/60 flex items-center justify-center text-white group-hover:text-[#0A66C2] group-hover:bg-[#0A66C2]/10 transition-colors mb-2">
                    <Linkedin size={20} />
                  </div>
                  <span className="text-xs font-semibold text-white group-hover:text-[#F5A000] transition-colors">LinkedIn</span>
                  <span className="text-[10px] text-[#B8BEC5] flex items-center gap-0.5 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    Connect <ArrowUpRight size={10} />
                  </span>
                </a>

                {/* Instagram */}
                <a
                  href={PERSONAL_INFO.socials?.instagram || 'https://instagram.com/imranhossen'}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-social-instagram"
                  className="group flex flex-col items-center justify-center p-3.5 rounded-xl bg-[#1B232C] hover:bg-[#242424] border border-[#2E3B4B]/60 hover:border-[#F5A000] transition-all duration-200 transform hover:-translate-y-1 shadow-sm"
                  aria-label="Visit Imran Hossen on Instagram"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#30445A]/60 flex items-center justify-center text-white group-hover:text-[#E4405F] group-hover:bg-[#E4405F]/10 transition-colors mb-2">
                    <Instagram size={20} />
                  </div>
                  <span className="text-xs font-semibold text-white group-hover:text-[#F5A000] transition-colors">Instagram</span>
                  <span className="text-[10px] text-[#B8BEC5] flex items-center gap-0.5 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    Follow <ArrowUpRight size={10} />
                  </span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column (7 Cols): The Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#202020] border border-[#2E3B4B]/60 rounded-2xl p-6 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
              
              <div className="mb-6">
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-white mb-2">
                  Send a Direct Message
                </h3>
                <p className="text-sm text-[#B8BEC5]">
                  Fill in your details and I will reply to you as soon as possible.
                </p>
              </div>

              {isSubmitted ? (
                <div className="bg-[#1B232C] border border-[#2E3B4B] rounded-xl p-8 sm:p-10 text-center shadow-inner animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-[#F5A000]/10 border border-[#F5A000]/30 flex items-center justify-center mx-auto mb-5 text-[#F5A000]">
                    <CheckCircle2 size={36} />
                  </div>
                  <h4 className="font-serif-heading text-2xl sm:text-3xl font-bold text-white mb-3">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-sm sm:text-base text-[#B8BEC5] max-w-md mx-auto mb-8 leading-relaxed">
                    Thank you for reaching out, <span className="text-white font-medium">{formData.name}</span>. I have received your message and will reply to <span className="text-[#F5A000] font-medium">{formData.email}</span> promptly.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#F5A000] text-[#1B232C] font-semibold text-sm hover:bg-[#E09200] transition-colors cursor-pointer"
                    >
                      <RefreshCw size={16} /> Send Another Message
                    </button>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=Project inquiry from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#30445A] text-white font-medium text-sm hover:bg-[#3d5672] transition-colors"
                    >
                      <Mail size={16} /> Open in Email App
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Name Field */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#B8BEC5] mb-2">
                      Your Name <span className="text-[#F5A000]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Alex Johnson"
                        className={`w-full px-5 py-3.5 rounded-xl bg-[#30445A] text-white placeholder-[#B8BEC5]/60 text-sm sm:text-base focus:outline-none transition-all duration-200 border ${
                          errors.name
                            ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                            : 'border-transparent focus:border-[#F5A000] focus:ring-2 focus:ring-[#F5A000]/20'
                        }`}
                      />
                    </div>
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle size={13} /> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#B8BEC5] mb-2">
                      Your Email <span className="text-[#F5A000]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. alex@example.com"
                        className={`w-full px-5 py-3.5 rounded-xl bg-[#30445A] text-white placeholder-[#B8BEC5]/60 text-sm sm:text-base focus:outline-none transition-all duration-200 border ${
                          errors.email
                            ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                            : 'border-transparent focus:border-[#F5A000] focus:ring-2 focus:ring-[#F5A000]/20'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle size={13} /> {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#B8BEC5] mb-2">
                      Your Message <span className="text-[#F5A000]">*</span>
                    </label>
                    <div className="relative">
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, timeline, or inquiries..."
                        className={`w-full px-5 py-3.5 rounded-xl bg-[#30445A] text-white placeholder-[#B8BEC5]/60 text-sm sm:text-base focus:outline-none transition-all duration-200 resize-none border ${
                          errors.message
                            ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                            : 'border-transparent focus:border-[#F5A000] focus:ring-2 focus:ring-[#F5A000]/20'
                        }`}
                      />
                    </div>
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle size={13} /> {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      id="contact-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-xl bg-[#F5A000] text-[#1B232C] font-bold text-base hover:bg-[#E09200] hover:shadow-[0_6px_24px_rgba(245,160,0,0.35)] transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-[#1B232C] border-t-transparent rounded-full animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={18} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
