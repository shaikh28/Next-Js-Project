import React from 'react'

const Footer = () => {
  return (
    <div>
        <footer className='footer'>
            <div className="footer-top">
                <h1 footer-heading>
                    Built For Speed Designed <br />
                    with trust.
                </h1>
            </div>
            <div className="footer-links">
                <div>
                    <h4>products</h4>
                    <p>Sign in</p>
                </div>
                <div>
                    <h4>Company</h4>
                    <p>Contact</p>
                    <p>Newsletter</p>
                    <p>Privacy Policy</p>
                    <p>Terms of Service</p>
                    <p></p>
                </div>
                <div>
                    <h4>Resouces</h4>
                    <p>PatcraftGuides <span className='badge'>New!</span></p>
                </div>
            </div>
            <div className="footer-bottom">
                <h2 className='brand'>Apna Brand</h2>
                <p>Apna Brand &copy; {new Date().getFullYear()}</p>
            </div>
        </footer>
    </div>
  )
}

export default Footer