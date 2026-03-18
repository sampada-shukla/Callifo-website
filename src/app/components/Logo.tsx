export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="32" height="32" rx="6" fill="#0891b2"/>
          <path d="M20 9C20 8.44772 19.5523 8 19 8H13C12.4477 8 12 8.44772 12 9V11C12 11.5523 12.4477 12 13 12H19C19.5523 12 20 11.5523 20 11V9Z" fill="white"/>
          <path d="M11 14C10.4477 14 10 14.4477 10 15V23C10 23.5523 10.4477 24 11 24H13C13.5523 24 14 23.5523 14 23V15C14 14.4477 13.5523 14 13 14H11Z" fill="white"/>
          <path d="M18 15C18 14.4477 18.4477 14 19 14H21C21.5523 14 22 14.4477 22 15V23C22 23.5523 21.5523 24 21 24H19C18.4477 24 18 23.5523 18 23V15Z" fill="white"/>
          <rect x="14" y="18" width="4" height="6" rx="1" fill="white"/>
        </svg>
      </div>
      <span className="text-xl font-semibold text-foreground">Callifo</span>
    </div>
  );
}
