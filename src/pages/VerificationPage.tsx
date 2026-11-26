import React from 'react';
import { OfferVerification } from '../components/OfferVerification';
import { PageId } from '../types';

interface VerificationPageProps {
  onNavigate?: (page: PageId) => void;
}

export const VerificationPage: React.FC<VerificationPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full min-h-screen bg-[#FBF9F5] text-[#1A1A1A] py-12 px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb / Top Bar */}
      <div className="max-w-6xl mx-auto mb-6 flex items-center justify-between">
        <button
          onClick={() => onNavigate?.('home')}
          className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-slate-500 hover:text-slate-900 transition"
        >
          <span>←</span>
          <span>RETURN TO HOME</span>
        </button>
        <span className="text-xs font-mono text-slate-400">
          PORTAL VERSION: 2026.1 / SECURE CLOUD
        </span>
      </div>

      {/* Main Verification Component */}
      <OfferVerification
        companyId="6b07dee11eea00daa8257a35"
        initialReference=""
        onBack={() => onNavigate?.('home')}
      />
    </div>
  );
};

export default VerificationPage;
