const Loader = ({ label = "Loading dashboard" }) => {
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <div className="loader-spinner" />
      <span>{label}</span>
    </div>
  );
};

export default Loader;
