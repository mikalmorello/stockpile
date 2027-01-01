import LIVE_DATA_URL from "../../utils/liveDataUrl";

// Stock API functions
const stockApi = {
  getStock: function (stockSymbol, setStock) {
    // API url
    let apiUrl = `${LIVE_DATA_URL}/api/stocks/${stockSymbol}`;

    // Get a stock
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => {
        // Set the stock data
        setStock(data);
      })
      .catch((error) => {
        // Log out the error
        console.log(error);
      });
  },
};

export default stockApi;
