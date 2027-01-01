import LIVE_DATA_URL from "../../utils/liveDataUrl";

// Stock symbol API functions
const symbolApi = {
  getSymbols: function (setSymbols) {
    // API url
    let apiUrl = `${LIVE_DATA_URL}/api/symbols`;

    // Get stock symbols
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => {
        // Return symbols data
        setSymbols(data);
      })
      .catch((error) => {
        // Log out the error
        console.log(error);
      });
  },
};

export default symbolApi;
