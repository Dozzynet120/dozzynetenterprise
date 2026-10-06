import { useState, useEffect } from "react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setVisible(false);
    setShowSettings(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    setVisible(false);
    setShowSettings(false);
  };

  const handleOpenSettings = () => {
    setShowSettings(true);
    setVisible(false);
  };

  const handleCloseSettings = () => {
    setShowSettings(false);
    setVisible(true);
  };

  if (!visible && !showSettings) return null;

  return (
    <>
      {/* Banner */}
      {visible && (
        <div className="cookie-banner">
          <p>
            🍪 We use cookies to improve your experience. By clicking "Accept", you
            agree to our cookie policy.
          </p>
          <div className="cookie-buttons">
            <button className="accept" onClick={handleAccept}>
              Accept
            </button>
            <button className="decline" onClick={handleDecline}>
              Decline
            </button>
            <button className="settings" onClick={handleOpenSettings}>
              Settings
            </button>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="cookie-settings">
          <div className="cookie-settings-content">
            <h3>Cookie Preferences</h3>
            <p>
              You can choose to accept or decline cookies. Essential cookies are
              always enabled for site functionality.
            </p>
            <div className="cookie-settings-actions">
              <button className="accept" onClick={handleAccept}>
                Accept All
              </button>
              <button className="decline" onClick={handleDecline}>
                Decline All
              </button>
              <button className="close" onClick={handleCloseSettings}>
                Back
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
