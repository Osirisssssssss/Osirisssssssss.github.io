export default function CornerBrackets({ className = "" }: { className?: string }) {
  return (
    <>
      {/* Top-left */}
      <svg className={`absolute top-0 left-0 w-12 h-12 ${className}`} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 12V0H12" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      </svg>
      {/* Top-right */}
      <svg className={`absolute top-0 right-0 w-12 h-12 ${className}`} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M48 12V0H36" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      </svg>
      {/* Bottom-left */}
      <svg className={`absolute bottom-0 left-0 w-12 h-12 ${className}`} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 36V48H12" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      </svg>
      {/* Bottom-right */}
      <svg className={`absolute bottom-0 right-0 w-12 h-12 ${className}`} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M48 36V48H36" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      </svg>
    </>
  );
}
