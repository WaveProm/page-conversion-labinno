export default function Disclaimer({ disclaimer, className = "" }) {
  return (
    <small className={`-translate-y-4.5 ${className}`}>{disclaimer}</small>
  );
}
