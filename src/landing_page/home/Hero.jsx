const Hero = () => {
  return (
    <div className="container p-3 mb-5">
      <div className="row text-center">
        <img src="/media/homeHero.png" alt="Hero_image" className="pb-5" />
        <h1>Invest in everything</h1>
        <p className="pb-3">
          Online platform to invest in stocks, IPOs, derivatives, mutual funds,
          ETFs, bonds, and more.
        </p>
        <button
          className="p-2 btn btn-primary mb-5"
          style={{ width: "35%", margin: "0 auto" }}
        >
          Sign up for free
        </button>
      </div>
    </div>
  );
};

export default Hero;
