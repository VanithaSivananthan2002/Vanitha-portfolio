

import React, { useState } from "react";
import { personalData } from "@/data/portfolioData";
import {
  Mail,
  MapPin,
  Send,
  Linkedin,
  Github,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage(
        "Please fill in all required fields (Name, Email, Message)."
      );
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ? `${data.message} (${data.error})` : data.message || "Failed to send message."
        );
      }

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Failed to send message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 relative bg-[#efe7df]/55 dark:bg-[#221812]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-accent text-xs sm:text-sm font-semibold">
            <Mail className="w-4 h-4" />
            <span>Get In Touch</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white">
            Let&apos;s Connect &{" "}
            <span className="text-gradient">Collaborate</span>
          </h2>

          <p className="text-gray-600 dark:text-slate-300 text-base sm:text-lg">
            Have a project idea, internship opportunity, or question? Send me a
            message!
          </p>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-card p-8 rounded-3xl border border-gray-200 dark:border-slate-800 space-y-6">

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-display">
                Contact Information
              </h3>

              <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed">
                Feel free to reach out via email or connect with me on LinkedIn
                and GitHub. I look forward to discussing technology, design,
                and career opportunities!
              </p>

              {/* Email */}
              <div className="space-y-4 pt-2">
                <a
                  href={`mailto:${personalData.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-gray-100/80 dark:bg-slate-800/60 border border-gray-200 dark:border-slate-700/60 hover:border-primary/50 transition-all duration-200 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary dark:text-accent group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>

                  <div className="overflow-hidden">
                    <p className="text-xs font-semibold text-gray-500 dark:text-slate-400">
                      Direct Email
                    </p>

                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate group-hover:text-primary dark:group-hover:text-accent transition-colors">
                      {personalData.email}
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-100/80 dark:bg-slate-800/60 border border-gray-200 dark:border-slate-700/60">
                  <div className="w-12 h-12 rounded-xl bg-[#C06C47]/15 flex items-center justify-center text-[#C06C47] dark:text-[#E08E6D]">
                    <MapPin className="w-6 h-6" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-gray-500 dark:text-slate-400">
                      Location
                    </p>

                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {personalData.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Connections */}
              <div className="pt-4 border-t border-gray-200 dark:border-slate-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400">
                  Social Profiles
                </h4>

                <div className="flex gap-3">

                  {/* LinkedIn */}
                  <a
                    href={personalData.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl glass-card text-gray-800 dark:text-slate-200 hover:text-primary dark:hover:text-accent hover:border-primary/50 text-sm font-semibold transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-[#6F4E37] dark:text-[#E08E6D]" />
                    <span>LinkedIn</span>
                  </a>

                  {/* GitHub */}
                  <a
                    href={personalData.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl glass-card text-gray-800 dark:text-slate-200 hover:text-primary dark:hover:text-accent hover:border-primary/50 text-sm font-semibold transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>

                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-gray-200 dark:border-slate-800 space-y-6">

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-display">
                Send Me a Message
              </h3>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">

                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />

                  <h4 className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                    Message Sent Successfully!
                  </h4>

                  <p className="text-sm text-gray-600 dark:text-slate-300">
                    Thank you for reaching out, Vanitha will get back to you
                    shortly.
                  </p>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6F4E37] to-[#C06C47] hover:from-[#5a3d2a] hover:to-[#a65535] text-white text-sm font-semibold transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* Error */}
                  {errorMessage && (
                    <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-2 text-rose-600 dark:text-rose-400 text-sm">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300">
                        Your Name *
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-gray-100/70 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-primary text-sm transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300">
                        Your Email *
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-gray-100/70 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-primary text-sm transition-colors"
                      />
                    </div>

                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300">
                      Subject
                    </label>

                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Internship / Collaboration Opportunity"
                      className="w-full px-4 py-3 rounded-xl bg-gray-100/70 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-primary text-sm transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300">
                      Message *
                    </label>

                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hi Vanitha, I reviewed your portfolio and would like to discuss..."
                      className="w-full px-4 py-3 rounded-xl bg-gray-100/70 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-primary text-sm transition-colors resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-[#6F4E37] to-[#C06C47] hover:from-[#5a3d2a] hover:to-[#a65535] text-white font-semibold text-base shadow-lg shadow-[#6F4E37]/25 hover:shadow-[#6F4E37]/40 transition-all duration-200 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

