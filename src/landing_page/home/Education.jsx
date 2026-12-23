const Education = () => {
  return (
    <div className="container my-5 p-5">
      <div className="row">
        <div className="col-xl-6 col-sm-12 my-3">
          <img src="media/education.svg" alt="" />
        </div>
        <div className="col-xl-6 mt-4">
          <h1 className="mb-4">Free and open market education</h1>

          <div className="mb-5">
            <p>
              Varsity, the largest online stock market education book in the
              world covering everything from the basics to advanced trading.
            </p>
            <a href="" style={{ textDecoration: "none" }}>
              Varsity <i class="fa fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>

          <div>
            <p>
              TradingQ&A, the most active trading and investment community in
              India for all your market related queries.
            </p>
            <a href="" style={{ textDecoration: "none" }}>
              TradingQ&A <i class="fa fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
