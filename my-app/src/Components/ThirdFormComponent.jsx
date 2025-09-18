import { useState } from "react";

const ThirdPage = ({ formData, setShowComponent, setFormData }) => {
  const [thisFormData, setThisFormData] = useState({
    ...formData,
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setThisFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const validateForm = (data) => {
    let formErrors = {};
    if (!data.payment) {
      formErrors.payment = "Please select a payment method";
    }
    return formErrors;
  };

  const handleSubmitPrevious = () => {
    setFormData({ ...thisFormData });
    setShowComponent(2);
  };

  const handleSubmitNext = (e) => {
    e.preventDefault();
    const formErrors = validateForm(thisFormData);
    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      setFormData({ ...thisFormData });
      setShowComponent(4); 
    }
  };

  return (
    <form onSubmit={handleSubmitNext}>
      <div className="card">
        <div className="card-header">Payment Mode</div>
        <div className="card-body">
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="payment"
              id="creditCard"
              value="Credit Card"
              checked={thisFormData.payment === "Credit Card"}
              onChange={handleInputChange}
            />
            <label className="form-check-label" htmlFor="creditCard">
              Credit Card
            </label>
          </div>

          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="payment"
              id="upi"
              value="UPI"
              checked={thisFormData.payment === "UPI"}
              onChange={handleInputChange}
            />
            <label className="form-check-label" htmlFor="upi">
              UPI
            </label>
          </div>

          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="payment"
              id="payPal"
              value="PayPal"
              checked={thisFormData.payment === "PayPal"}
              onChange={handleInputChange}
            />
            <label className="form-check-label" htmlFor="payPal">
              PayPal
            </label>
          </div>

          {errors.payment && <p className="text-danger">{errors.payment}</p>}
        </div>
      </div>

      <button
        type="button"
        className="btn btn-secondary me-2"
        onClick={handleSubmitPrevious}>
        Previous
      </button>
      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  );
};

export default ThirdPage;
