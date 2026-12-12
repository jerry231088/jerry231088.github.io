import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { Download } from 'lucide-react';
import ResumeDocument, { ResumeData } from './ResumeDocument';

export type ResumeDownloadButtonProps = {
  data: ResumeData;
};

const ResumeDownloadButton: React.FC<ResumeDownloadButtonProps> = ({ data }) => {
  return (
    <PDFDownloadLink
      document={<ResumeDocument data={data} />}
      fileName="Neeraj_Kumar_Singh_Resume.pdf"
      aria-label="Download resume (PDF)"
      className="h-9 px-2.5 sm:px-3.5 rounded-lg border border-white/10 text-zinc-200 font-medium inline-flex items-center gap-2 hover:bg-white/[0.06] hover:text-white transition-colors text-sm whitespace-nowrap"
      style={{ textDecoration: 'none' }}
    >
      {({ loading }) => (
        <>
          <Download className="w-4 h-4" aria-hidden />
          <span className="hidden sm:inline">{loading ? 'Preparing…' : 'Resume'}</span>
        </>
      )}
    </PDFDownloadLink>
  );
};

export default ResumeDownloadButton;