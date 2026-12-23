const Awards = () => {
  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-xl-6 col-lg-6">
          <img
            src="media/largestBroker.svg"
            alt="largestBroker"
            className="p-3"
            style={{ width: "100%" }}
          />
        </div>
        <div className="col-xl-6 col-lg-6 p-3">
          <h1 className="mb-3 mt-sm-3">Largest stock broker in India</h1>
          <p className="mb-5">
            2+ million Zerodha clients contribute to over 15% of the retail
            orders in India daily by trading and investing in:{" "}
          </p>
          <div className="row">
            <div className="col-6 ">
              <ul>
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds & Govt. Securities</li>
              </ul>
            </div>
          </div>
          <img src="media/pressLogos.png" alt="" style={{ width: "100%" }} />
        </div>
      </div>
    </div>
  );
};

export default Awards;
