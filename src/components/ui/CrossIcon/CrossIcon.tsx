const CrossIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="12" fill="red" />
    <line x1="7" y1="7" x2="17" y2="17" stroke="white" strokeWidth="2" />
    <line x1="17" y1="7" x2="7" y2="17" stroke="white" strokeWidth="2" />
  </svg>
);

export default CrossIcon;
