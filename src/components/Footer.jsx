// linking css file with
import "../stylingFolder/footerPage.css";
const Footer = () => {
  return (
    <section className='parent-footer-container'>
      <div className="footer-container">
        <ul className='footer-links'>
          <li className="footer-link"><a href="#">Help Center</a></li>
          <li className="footer-link"><a href="#">Term of Service</a></li>
          <li className="footer-link"><a href="#">Privacy Policy</a></li>
        </ul>
      </div>
    </section>
  )
}

export default Footer
