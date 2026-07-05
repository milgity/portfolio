import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <p>
                © {new Date().getFullYear()} Million Tesfaye Bekele. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;