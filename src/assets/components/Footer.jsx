import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";
import { TiSocialFacebookCircular } from "react-icons/ti";
import { IoIosMail } from "react-icons/io";

const Footer = () => {
  return (
        <div className="bg-neutral px-10 pt-10">
            <footer className="footer sm:footer-horizontal text-neutral-content  w-11/12 mx-auto">
        <nav className="lg:w-[350px]">
        <h6 className="footer-title">CS — Ticket System</h6>
        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
      </nav>
      <nav>
        <h6 className="footer-title">Company</h6>
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Our Mission</a>
        <a className="link link-hover">Contact Saled</a>
      </nav>
      <nav>
        <h6 className="footer-title">Services</h6>
        <a className="link link-hover">Products & Services</a>
        <a className="link link-hover">Customer Stories</a>
        <a className="link link-hover">Download Apps</a>
      </nav>
      <nav>
        <h6 className="footer-title">Information</h6>
        <a className="link link-hover">Privacy Policy</a>
        <a className="link link-hover">Terms & Conditions</a>
        <a className="link link-hover">Join Us</a>
      </nav>
      <nav>
        <h6 className="footer-title">Social Links</h6>
        <a className="link link-hover flex gap-3 items-center"><FaXTwitter /> @CS — Ticket System</a>
        <a className="link link-hover flex gap-3 items-center"><FaLinkedinIn /> @CS — Ticket System</a>
        <a className="link link-hover flex gap-3 items-center"><TiSocialFacebookCircular /> @CS — Ticket System</a>
        <a className="link link-hover flex gap-3 items-center"><IoIosMail /> support@cst.com</a>
      </nav>
    </footer>
    <hr className="mt-5 w-11/12 mx-auto" />
    <h1 className="text-center p-5 text-white">© 2025 CS — Ticket System. All rights reserved.</h1>
        </div>
  );
};

export default Footer;
