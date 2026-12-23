const Pricing = () => {
  return (
    <div className="container my-5 p-5">
      <div className="row">
        <div className="col-xl-4 my-3">
          <h1 className="mt-2 mb-2">Unbeatable pricing</h1>
          <p>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="" style={{ textDecoration: "none" }}>
            See pricing <i class="fa fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
        <div className="col-xl-2"></div>
        <div className="col-xl-6 mt-4">
          <div className="row text-center">
            <div className="col-xl-4 border p-4 mt-1">
              <h1>₹0</h1>
              <p>Free account opening</p>
            </div>
            <div className="col-xl-4 border p-4 mt-1">
              <h1>₹0</h1>
              <p>Free equity delivery and direct mutual funds</p>
            </div>
            <div className="col-xl-4 border p-4 mt-1">
              <h1>₹20</h1>
              <p>Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
