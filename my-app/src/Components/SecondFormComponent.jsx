import { useState, useRef } from "react";

const SecondPage = ({ formData, setShowComponent, setFormData }) => {
  const referalCode = useRef(null);
  const [thisFormData, setThisFormData] = useState({
    ...formData,
  });

  const [selectedOptions, setSelectedOptions] = useState(
    formData.workshops || []
  );

  const options = [
    { id: "React", label: "React", value: "React" },
    { id: "AI", label: "AI", value: "AI" },
    { id: "Cloud", label: "Cloud", value: "Cloud" },
    { id: "Security", label: "Security", value: "Security" },
  ];

  const [errors, setErrors] = useState({});

  const validateForm = (data) => {
    let formErrors = {};

    if (!data.ticketType) {
      formErrors.ticketType = "Select a Ticket type";
    }

    if (!data.workshops || data.workshops.length === 0) {
      formErrors.workshops = "Select at least one workshop";
    }

    return formErrors;
  };

  const handleChange = (event) => {
    const { value, checked } = event.target;

    setSelectedOptions((prevSelectedOptions) => {
      let updatedOptions;
      if (checked) {
        updatedOptions = [...prevSelectedOptions, value];
      } else {
        updatedOptions = prevSelectedOptions.filter((opt) => opt !== value);
      }
      setThisFormData({ ...thisFormData, workshops: updatedOptions });
      return updatedOptions;
    });
  };

  const handleSelectFirst = (e) => {
    e.preventDefault();
    if (options.length > 0) {
      const updatedOptions = [options[0].value];
      setSelectedOptions(updatedOptions);
      setThisFormData({ ...thisFormData, workshops: updatedOptions });
    }
  };


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setThisFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmitPrevious = (e) => {
    e.preventDefault();
    setFormData({ ...thisFormData });
    setShowComponent(1);
  };

  const handleSubmitNext = (e) => {
    e.preventDefault();
    const refCodeValue = referalCode.current.value;

    const updatedFormData = {
      ...thisFormData,
      referal: refCodeValue,
      workshops: [...selectedOptions],
    };

    const formErrors = validateForm(updatedFormData);
    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      setFormData(updatedFormData);
      setShowComponent(3);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmitNext}>
        <label htmlFor="ticketType" className="form-label">
          Ticket Type :
          <select
            className="form-select"
            name="ticketType"
            id="ticketType"
            onChange={handleInputChange}
            value={thisFormData.ticketType || ""}>
            <option value="">Select</option>
            <option value="Standard">Standard</option>
            <option value="Premium">Premium</option>
            <option value="VIP">VIP</option>
            <option value="Student">Student</option>
          </select>
        </label>
        {errors.ticketType && (
          <p className="text-danger">{errors.ticketType}</p>
        )}

        <div>
          <p>Workshops</p>
          {options.map((option) => (
            <div key={option.id} className="form-check form-check-inline">
              <input
                type="checkbox"
                id={option.id}
                className="form-check-input"
                value={option.value}
                checked={selectedOptions.includes(option.value)}
                onChange={handleChange}
              />
              <label className="form-check-label" htmlFor={option.id}>
                {option.label}
              </label>
            </div>
          ))}
          {errors.workshops && (
            <p className="text-danger">{errors.workshops}</p>
          )}
          <button
            type="button"
            className="btn btn-secondary me-2"
            onClick={handleSelectFirst}>
            Quick Add React Workshop
          </button>
        </div>

        <div className="mb-3">
          <label htmlFor="referalCode" className="form-label">
            Referral Code
          </label>
          <input
            type="text"
            ref={referalCode}
            className="form-control"
            id="referalCode"
            name="referalCode"
            placeholder="Enter your Referral Code"
          />
        </div>

        <button
          type="button"
          className="btn btn-secondary me-2"
          onClick={handleSubmitPrevious}>
          Previous
        </button>
        <button type="submit" className="btn btn-primary">
          Next
        </button>
      </form>
    </>
  );
};

export default SecondPage;
