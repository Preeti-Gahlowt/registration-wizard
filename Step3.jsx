function Step3({ nextStep, prevStep, formData }) {
  const handleSubmit = () => {
    console.log(formData);
    nextStep();
  };

  return (
    <div className="form-box">
      <h2>Review & Submit</h2>

      <p><strong>First Name:</strong> {formData.firstName}</p>
      <p><strong>Last Name:</strong> {formData.lastName}</p>
      <p><strong>DOB:</strong> {formData.dob}</p>
      <p><strong>Email:</strong> {formData.email}</p>

      <div className="btn-group">
        <button onClick={prevStep}>Back</button>
        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
}

export default Step3;