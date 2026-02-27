import { useState, useEffect } from "react";

function Step2({ nextStep, prevStep, formData, handleChange }) {
  const [errors, setErrors] = useState({});
  const [valid, setValid] = useState(false);
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    let newErrors = {};

    if (!formData.email.includes("@")) {
      newErrors.email = "Invalid email format";
    }

    if (formData.password.length < 8) {
      newErrors.password = "Password must be 8+ characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    setValid(Object.keys(newErrors).length === 0);
  }, [formData]);

  return (
    <div className="form-box">
      <h2>Account Details</h2>

      <input
        type="text"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange("email")}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <div className="password-field">
        <input
          type={showPass ? "text" : "password"}
          placeholder="Password"
          value={formData.password}
          onChange={handleChange("password")}
        />
        <span onClick={() => setShowPass(!showPass)}>
          {showPass ? "Hide" : "Show"}
        </span>
      </div>
      {errors.password && <p className="error">{errors.password}</p>}

      <input
        type={showPass ? "text" : "password"}
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={handleChange("confirmPassword")}
      />
      {errors.confirmPassword && (
        <p className="error">{errors.confirmPassword}</p>
      )}

      <div className="btn-group">
        <button onClick={prevStep}>Back</button>
        <button disabled={!valid} onClick={nextStep}>
          Next
        </button>
      </div>
    </div>
  );
}

export default Step2;