import MobileContainer from "../components/MobileContainer";
import { FaCamera } from "react-icons/fa";

function Account() {
  return (
    <MobileContainer>
      <div className="account-page">
        <div className="account-header">
          <h2>Account Settings</h2>
        </div>

        <div className="profile-section">
          <div className="profile-top">
            <div className="profile-image-wrapper">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="profile"
                className="profile-image"
              />

              <div className="camera-icon">
                <FaCamera />
              </div>
            </div>

            <div>
              <h3>Marry Doe</h3>
              <p>Marry@Gmail.Com</p>
            </div>
          </div>

          <p className="profile-description">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
            Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
            Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
      </div>
    </MobileContainer>
  );
}

export default Account;