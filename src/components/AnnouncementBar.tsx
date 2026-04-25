const announcement =
  "🚀 Special University Offer — Enroll 200+ Students & Unlock FREE Placement Training   •   Skill Courses   •   4-Month Mentorship   •   Research Opportunities   •";

export default function AnnouncementBar() {
  return (
    <div
      aria-label={announcement}
      className="relative z-50 flex h-9 overflow-hidden bg-gradient-to-r from-tesseract-violet via-[#4f7cff] to-tesseract-cyan text-[13px] font-medium leading-none text-white"
    >
      <div className="flex min-w-max animate-[announcement-marquee_28s_linear_infinite] items-center whitespace-nowrap font-space-grotesk">
        <span className="px-8">{announcement}</span>
        <span className="px-8" aria-hidden="true">
          {announcement}
        </span>
        <span className="px-8" aria-hidden="true">
          {announcement}
        </span>
        <span className="px-8" aria-hidden="true">
          {announcement}
        </span>
      </div>

      <style>{`
        @keyframes announcement-marquee {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>
    </div>
  );
}
