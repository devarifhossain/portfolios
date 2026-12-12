import Link from "next/link";

const TopHeader = () => {
  return (
    <div className="header__top d-lg-block d-none">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center header__top_left">
            <p className="d-flex align-items-center time">
              <i className="bi bi-clock" />
              <span> &nbsp; Working Hours :</span>
            </p>
            <p>
              <span>
                <strong>24 / 7 </strong>
              </span>
              <span> Priority Support for Global Clients</span>
            </p>
          </div>
          <div className="d-flex align-items-center header__top_contact">
            <p className="email">office.tbgtm@gmail.com</p>
            <span className="line" />
            <Link target="_blank" href="https://wa.me/8801749827904">
              <p className="phone">+8801749827904</p>
            </Link>
            <span className="line" />
            <ul className="d-flex align-items-center icons">
              <li>
                <Link href="https://wa.me/8801749827904">
                  <i className="fa-brands fa-whatsapp" />
                </Link>
              </li>
              <li>
                <Link href="https://facebook.com/marketerarifhossain">
                  <i className="fa-brands fa-facebook-f" />
                </Link>
              </li>

              <li>
                <Link href="https://www.linkedin.com/in/marketerarifhossain/">
                  <i className="fa-brands fa-linkedin" />
                </Link>
              </li>
              <li>
                <Link href="https://youtube.com/@marketerarifhossain">
                  <i className="fa-brands fa-youtube" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
