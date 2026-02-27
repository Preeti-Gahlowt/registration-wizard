function ProgressBar({ step }) {
  return (
    <div className="progress-container">
      <div
        className="progress-bar"
        style={{ width: `${(step / 3) * 100}%` }}
      ></div>
      <p>Step {step} of 3</p>
    </div>
  );
}

export default ProgressBar;