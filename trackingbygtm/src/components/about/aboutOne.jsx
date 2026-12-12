import { partnerOneLogos } from "@/db/partnerOneLogos";
import SlideDown from "@/utils/animations/slideDown";
import SlideUp from "@/utils/animations/slideUp";
import Link from "next/link";
import Partner from "../partner";

const AboutOne = () => {
  return (
    <section className="about py__130" id="about">
      <div className="container">
        <div className="row justify-content-between about__title">
          <SlideDown>
            <div className="col-lg-10">
              <div>
                <h1 className="title">
                  We Fix the "Dark Data" Problem for E-commerce Brands
                </h1>
              </div>
            </div>
            <div className="col-lg-2">
              <div className="about__title_shap position-relative">
                <img
                  src="/images/banner/Shape.svg"
                  alt="img"
                  className="w-100"
                />
              </div>
            </div>
          </SlideDown>
        </div>
        <div className="row justify-content-between align-items-center about__wapper">
          <div className="col-xl-5 col-lg-6">
            <SlideUp>
              <div className="about__wapper_left">
                <p>
                  Most Shopify stores lose 30-40% of their data to ad-blockers
                  and privacy updates. At TrackingbyGTM, we use Server-Side
                  Google Tag Manager to ensure every sale is tracked and every
                  marketing dollar is accounted for.
                </p>
                <Link href="/about" className="circle">
                  <i className="fa-solid fa-arrow-right"></i>
                  <span>More About Us</span>
                </Link>
              </div>
            </SlideUp>
          </div>
          <div className="col-xl-4 col-lg-6">
            <SlideUp delay={2}>
              <div className="about__wapper_center">
                <img src="/images/about/Rectangle105.png" alt="img" />
              </div>
            </SlideUp>
          </div>
          <div className="col-xl-3 col-lg-6 mt-5 mt-xl-0">
            <SlideUp delay={3}>
              <ul className="about__wapper_right">
                <li>
                  <i className="fa-solid fa-check"></i>
                  <span>5+ Years Specialized Experience</span>
                </li>
                <li>
                  <i className="fa-solid fa-check"></i>
                  <span>99% Data Accuracy Rate</span>
                </li>
                <li>
                  <i className="fa-solid fa-check"></i>
                  <span>500+ Containers Optimized</span>
                </li>
                <li>
                  <i className="fa-solid fa-check"></i>
                  <span>Expert Web Analytics</span>
                </li>
              </ul>
            </SlideUp>
          </div>
        </div>
        <Partner data={partnerOneLogos} />
      </div>
    </section>
  );
};

export default AboutOne;
