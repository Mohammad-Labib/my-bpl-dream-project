import React from 'react';
import logoFooter from "../../../assets/logo-footer.png"

const Footer = () => {
  return (
    <footer className="bg-neutral text-white p-20 rounded container mx-auto ">

      {/* Logo on top */}
      <div className="flex justify-center mb-10">
        <img src={logoFooter} alt="Logo" className="w-40" />
      </div>

      {/* Main footer content */}
      <div className="footer grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row justify-around container mx-auto gap-10">

        {/* Services */}
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>

        {/* Company */}
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>

        {/* Legal */}
        <nav>
          <h6 className="footer-title">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </nav>

        {/* Newsletter */}
        <form>
          <h6 className="footer-title">Newsletter</h6>
          <fieldset className="w-80">
            <label>Enter your email address</label>
            <div className="join">
              <input
                type="text"
                placeholder="user name"
                className="input input-bordered join-item"/>
              <button className="btn btn-secondary " >Subscribe</button>
            </div>
          </fieldset>
        </form>

      </div>
  
      {/* Footer bottom */}
      <div className="mt-10 text-center">
           <div className="divider  border-white"></div>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by ACME Industries Ltd
        </p>
      </div>

    </footer>
  );
};

export default Footer; 