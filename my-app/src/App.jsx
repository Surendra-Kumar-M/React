import "./App.css";
import { useState } from "react";
import FirstPage from "./Components/FirstFormComponent";
import SecondPage from "./Components/SecondFormComponent";
import ThirdPage from "./Components/ThirdFormComponent";
import FinalPage from "./Components/FormDetails";

function App() {
    const [showComponent, setShowComponent] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        ticketType:'',
        workshops:[],
        
      });
  return (
    <>
      <div className="main">
        <h1>
          Conference Registration (Step{" "}
          {showComponent === 4 ? "Summary" : showComponent})
        </h1>
        {showComponent === 1 ? (
          <FirstPage
            setShowComponent={setShowComponent}
            formData={formData}
            setFormData={setFormData}
          />
        ) : null}
        {showComponent === 2 ? (
          <SecondPage
            setShowComponent={setShowComponent}
            formData={formData}
            setFormData={setFormData}
          />
        ) : null}
        {showComponent === 3 ? (
          <ThirdPage
            setShowComponent={setShowComponent}
            formData={formData}
            setFormData={setFormData}
          />
        ) : null}
        {showComponent === 4 ? (
          <FinalPage setShowComponent={setShowComponent} formData={formData} />
        ) : null}
      </div>
    </>
  );
}

export default App;