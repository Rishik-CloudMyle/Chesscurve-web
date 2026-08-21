export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-display font-extrabold tracking-tight ${className}`}>
      <svg width="0.9em" height="0.9em" viewBox="0 0 24 24" className="text-navy" fill="currentColor">
        <path d="M12 2c-1.1 0-2 .9-2 2 0 .74.4 1.38 1 1.72V7H9a1 1 0 0 0-1 1v1c0 1.1.62 2.05 1.53 2.53L8 15v2h8v-2l-1.53-3.47C15.38 11.05 16 10.1 16 9V8a1 1 0 0 0-1-1h-2V5.72c.6-.34 1-.98 1-1.72 0-1.1-.9-2-2-2Zm-4.5 15a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1h-9Z" />
      </svg>
      <span className="text-navy">chess</span>
      <span className="text-orange">curve</span>
    </span>
  );
}
