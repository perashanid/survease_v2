import React from 'react';
import { Shield, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 w-full animate-fade-in">
      <div className="pb-8 border-b border-slate-200 dark:border-slate-800 mb-8">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-400 mt-1">Last updated: December 2026</p>
      </div>

      <div className="space-y-8 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <section className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-500" />
            <span>1. Information We Collect</span>
          </h2>
          <p>
            SurvEase collects only the necessary data needed to power authentic survey generation, reciprocal exchanges, and data quality verification. This includes basic account credentials (email, name), survey configurations, and respondent answers.
          </p>
          <p>
            When responding anonymously, IP addresses and device metadata are hashed using one-way cryptographic algorithms exclusively for duplicate prevention and fraud detection.
          </p>
        </section>

        <section className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Eye className="w-4 h-4 text-emerald-500" />
            <span>2. AI Model Privacy & Processing</span>
          </h2>
          <p>
            Our AI synthesis pipelines (Gemini API) analyze aggregate response summaries to produce executive overviews, sentiment distributions, and correlation maps. Customer survey data is strictly processed via isolated API calls and is never used to train public foundation models without explicit organizational consent.
          </p>
        </section>

        <section className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-500" />
            <span>3. Your Rights & Export Control</span>
          </h2>
          <p>
            Survey creators retain 100% intellectual ownership of their questions and collected answers. You can export your full dataset at any moment as standard CSV, JSON, or formatted executive PDF reports, or permanently purge any survey record from our database with zero retention.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
