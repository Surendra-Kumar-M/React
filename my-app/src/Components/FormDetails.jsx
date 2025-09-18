const FinalPage = ({ formData }) => {
  return (
    <div className="card">
      <h5 className="card-header">Registration Summary</h5>
      <div className="card-body">
        <h5 className="card-title">ID: {formData.id || "REG-25"}</h5>
        <p className="card-text">
          <strong>Name: </strong>
          {formData.firstName} {formData.lastName}
        </p>
        <p className="card-text">
          <strong>Email: </strong>
          {formData.email}
        </p>
        <p className="card-text">
          <strong>Phone: </strong>
          {formData.phoneNumber}
        </p>
        <p className="card-text">
          <strong>Ticket: </strong>
          {formData.ticketType}
        </p>
        <p className="card-text">
          <strong>Workshops: </strong>
          {Array.isArray(formData.workshops) && formData.workshops.length > 0
            ? formData.workshops.join(", ")
            : "None"}
        </p>
        <p className="card-text">
          <strong>Payment: </strong>
          {formData.payment}
        </p>
        <p className="card-text">
          <strong>Referral: </strong>
          {formData.referal || "N/A"}
        </p>
      </div>
    </div>
  );
};

export default FinalPage;
