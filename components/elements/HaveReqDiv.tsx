import Link from "next/link";
import React from "react";

const HaveReqDiv = () => {
  return (
    <div
      style={{ background: "#1e73be" }}
      className="bg-[#2078c7] text-white py-2 px-4 sm:px-8 md:px-16 flex flex-col md:flex-row justify-between items-center text-center "
    >
      <div
        className="container text-lg sm:text-xl md:text-center font-medium"
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        <div
          className=" text-lg sm:text-xl  font-medium"
          style={{
            display: "flex",
            justifyContent: "space-between",
            textAlign: "center",
            flexWrap: "wrap",
          }}
        >
          <p
            className="fw-bold fs-3 text-center pt-2 me-3"
            style={{ color: "#ffffff" }}
          >
            Have a requirement ?
          </p>
          <p className="fw-medium fs-4 pt-2" style={{ color: "#ffffff" }}>
            {" "}
            Let’s connect over a quick call!
          </p>
        </div>
        <Link
          href="#"
          className="ms-md-3 mt-md-0 mt-3 btn btn-outline-secondary hover-up"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              className="stroke-dark"
              d="M8.89286 4.75H6.06818C5.34017 4.75 4.75 5.34017 4.75 6.06818C4.75 13.3483 10.6517 19.25 17.9318 19.25C18.6598 19.25 19.25 18.6598 19.25 17.9318V15.1071L16.1429 13.0357L14.5317 14.6468C14.2519 14.9267 13.8337 15.0137 13.4821 14.8321C12.8858 14.524 11.9181 13.9452 10.9643 13.0357C9.98768 12.1045 9.41548 11.1011 9.12829 10.494C8.96734 10.1537 9.06052 9.76091 9.32669 9.49474L10.9643 7.85714L8.89286 4.75Z"
              stroke="#111827"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Contact Us
        </Link>
      </div>
    </div>
  );
};

export default HaveReqDiv;
