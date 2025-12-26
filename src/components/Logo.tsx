
const Logo = ({ className = '' }: { className?: string }) => {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <img
        src={`${import.meta.env.BASE_URL}sungat-logo.png`}
        alt="SUNGAT Logo"
        className="h-8 w-auto sm:h-10 md:h-12 transition-all duration-200"
      />
      <span className="ml-2 text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-wide drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
        SUNGAT
      </span>
    </div>
  );
};

export default Logo;
