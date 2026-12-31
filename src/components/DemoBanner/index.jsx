import React, { useState } from "react";
import styles from "./DemoBanner.module.scss";

const KEY = "demoBannerClosed";

// Storage can be blocked, so reading and writing it may throw
function wasClosed() {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

function DemoBanner() {
  const [closed, setClosed] = useState(wasClosed);

  // Only shown while the site runs on mock data
  if (closed || import.meta.env.REACT_APP_STOCKPILE_API_URL) return null;

  function close() {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // Closing still works for this page view
    }
    setClosed(true);
  }

  return (
    <div className={styles.banner} role="note">
      <span>Made-up prices and data, for viewing only.</span>
      <button type="button" className={styles.close} onClick={close} aria-label="Close notice">
        ×
      </button>
    </div>
  );
}

export default DemoBanner;
