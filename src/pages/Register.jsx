import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";
import InputField from "../components/InputField";

function Register() {
  const navigate = useNavigate();

  return (
    <MobileContainer>
      <div className="register-page">
        <div>
          <h1 className="heading">
            Create your
            <br />
            PopX account
          </h1>

          <InputField label="Full Name*" placeholder="Marry Doe" />

          <InputField label="Phone number*" placeholder="Marry Doe" />

          <InputField label="Email address*" placeholder="Marry Doe" />

          <InputField
            label="Password *"
            type="password"
            placeholder="Marry Doe"
          />

          <InputField label="Company name" placeholder="Marry Doe" />

          <div className="radio-group">
            <p>Are you an Agency?*</p>

            <div className="radio-options">
              <label>
                <input type="radio" name="agency" defaultChecked />
                Yes
              </label>

              <label>
                <input type="radio" name="agency" />
                No
              </label>
            </div>
          </div>
        </div>

        <button
          className="primary-btn register-btn"
          onClick={() => navigate("/account")}
        >
          Create Account
        </button>
      </div>
    </MobileContainer>
  );
}

export default Register;
