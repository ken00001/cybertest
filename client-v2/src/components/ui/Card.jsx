export default function Card({ children, className = '' }) {
  return (
    <div className={`p-6 bg-slate-800/50 backdrop-blur border border-slate-700 rounded-xl shadow-xl ${className}`}>
      {children}
    </div>
  );
}
