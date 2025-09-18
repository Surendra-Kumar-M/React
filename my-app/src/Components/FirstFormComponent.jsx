import { useState } from "react";

const FirstPage = ({ formData, setShowComponent, setFormData }) => {
  const [thisFormData, setThisFormData] = useState({
    ...formData,
  });

  const [errors, setErrors] = useState({});

  const validateForm = (data) => {
    let formErrors = {};

    if (!data.firstName) {
      formErrors.firstName = "First Name is required";
    } else if (data.firstName.length < 3) {
      formErrors.firstName = "At least 3 characters required";
    }

    if (!data.lastName) {
      formErrors.lastName = "Last Name is required";
    }

    if (!data.email) {
      formErrors.email = "A Mitrahsoft email is required";
    } else if (!/^[A-Za-z0-9._%+-]+@mitrahsoft\.com$/.test(data.email)) {
      formErrors.email = "Email must end with @mitrahsoft.com";
    }

    if (!data.phoneNumber) {
      formErrors.phoneNumber = "A 10-digit phone number is required";
    } else if (!/^\d{10}$/.test(data.phoneNumber)) {
      formErrors.phoneNumber = "Phone number must be exactly 10 digits";
    }

    return formErrors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setThisFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validateForm(thisFormData);
    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      setFormData({ ...thisFormData }); 
      setShowComponent(2);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="firstName" className="form-label">
          First Name
        </label>
        <input
          type="text"
          className="form-control"
          id="firstName"
          name="firstName"
          onChange={handleInputChange}
          value={thisFormData.firstName || ""}
          placeholder="Enter your First Name"
        />
        {errors.firstName && <p className="text-danger">{errors.firstName}</p>}
      </div>

      <div className="mb-3">
        <label htmlFor="lastName" className="form-label">
          Last Name
        </label>
        <input
          type="text"
          className="form-control"
          id="lastName"
          name="lastName"
          onChange={handleInputChange}
          value={thisFormData.lastName || ""}
          placeholder="Enter your Last Name"
        />
        {errors.lastName && <p className="text-danger">{errors.lastName}</p>}
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          type="text"
          className="form-control"
          id="email"
          name="email"
          onChange={handleInputChange}
          value={thisFormData.email || ""}
          placeholder="Enter your Email"
        />
        {errors.email && <p className="text-danger">{errors.email}</p>}
      </div>

      <div className="mb-3">
        <label htmlFor="phoneNumber" className="form-label">
          Phone
        </label>
        <input
          type="text"
          className="form-control"
          id="phoneNumber"
          name="phoneNumber"
          onChange={handleInputChange}
          value={thisFormData.phoneNumber || ""}
          placeholder="Enter your Phone"
        />
        {errors.phoneNumber && (
          <p className="text-danger">{errors.phoneNumber}</p>
        )}
      </div>

      <button type="submit" className="btn btn-primary">
        Next
      </button>
    </form>
  );
};

export default FirstPage;
