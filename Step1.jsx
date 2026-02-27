import { useState, useEffect } from "react";

function Step1({ nextStep, formData, handleChange }) {
  const [valid, setValid] = useState(false);

  useEffect(() => {
    if (
      formData.firstName.length > 0 &&
      formData.lastName.length > 0 &&
      formData.dob !== ""
    ) {
      setValid(true);
    } else {
      setValid(false);
    }
  }, [formData]);

  return (
    <div className="form-box">
      <h2>Personal Information</h2>

      <input
        type="text"
        placeholder="First Name"
        value={formData.firstName}
        onChange={handleChange("firstName")}
      />

      <input
        type="text"
        placeholder="Last Name"
        value={formData.lastName}
        onChange={handleChange("lastName")}
      />

      <input
        type="date"
        value={formData.dob}
        onChange={handleChange("dob")}
      />

      <button disabled={!valid} onClick={nextStep}>
        Next
      </button>
    </div>
  );
}

export default Step1;