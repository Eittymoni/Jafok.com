import React from 'react'

const CompanyPrivacyPolicy:React.FC = () => {
  return (
    <div className='py-10 container mx-auto px-4'>
        <p className='privacy-heading '>Effective Date: </p>
        <h3 className='privacy-heading pt-3'>Company Name: JAFOK</h3>
        <p className='privacy-paragraph pt-3 '>At JAFOK, we value your trust and are committed to protecting your privacy. This Privacy Policy explains how we collect, use, share, and safeguard your personal information when you use our services. By accessing our website, mobile application, or availing our services, you agree to the practices described in this policy.</p>

        {/* 1 no policy */}
        <h3 className='privacy-heading pb-5 pt-10'>1. Information We Collect</h3>
        <p className='paragraph-semibold pb-3 pl-2'>When you use JAFOK services, we may collect the following information:</p>
        <ul className='privacy-paragraph list-disc space-y-3 pl-5 list-inside'>
        <li>Personal Information: Name, date of birth, gender, passport details, nationality, contact number, email address, billing/shipping address.</li>
        <li>Travel Information: Flight preferences, travel history, accommodation details, visa details, insurance requirements.</li>
        <li>Payment Information: Credit/debit card details, mobile financial service details, billing information.</li>
        <li>Technical Information: IP address, device information, browser type, cookies, and location data when you visit our website or app.</li>

        </ul>
        {/* 2 no policy  */}
        <h3 className='privacy-heading pt-10 pb-5'>2. How We Use Your Information</h3>
        <p className='paragraph-semibold pb-3 pl-2'>We use your information for purposes including:</p>
        <ul className='privacy-paragraph list-disc space-y-3 pl-5 list-inside'>
          <li>To process bookings for air tickets, tours, visas, and insurance.</li>
          <li>To communicate with you regarding bookings, cancellations, refunds, and offers.</li> 
          <li>To improve our website, mobile application, and customer service.</li>
          <li>To comply with legal, regulatory, and security requirements.</li>
          <li>To send promotional offers, newsletters, and updates (you may opt out anytime).</li>

        </ul> 
        {/* 3 no policy  */}

        <h3 className='privacy-heading pt-10 pb-5'>3. Sharing of Information</h3>
        <p className='paragraph-semibold pb-3 pl-2'>  We may share your information with:</p>
        <ul className='privacy-paragraph list-disc space-y-3 pl-5 list-inside'>
          <li>Airlines, hotels, tour operators, embassies, and insurance providers to fulfill your bookings.</li>
          <li>Payment gateways and banks for secure transactions.</li>
          <li>Regulatory authorities when required by law.</li>
          <li>Service providers who assist us in operating our business (e.g., IT support, customer service).</li>

        </ul>
        <p className='paragraph-semibold pt-6'>We do not sell your personal information to third parties.</p>

        {/* 4 no policy */}
        <h3 className='privacy-heading pt-10 pb-5'>4. Data Protection & Security</h3>
        <ul className='privacy-paragraph list-disc space-y-3 pl-5 list-inside'>
      <li>We use industry-standard encryption and security measures to protect your personal data.</li>
      <li>Access to your information is restricted to authorized employees only.</li>
      <li>While we strive to protect your data, no method of transmission over the internet is 100% secure.</li>
        </ul>

      {/* 5 no policy */}
      <h3 className='privacy-heading pt-10 pb-5'>5. Cookies & Tracking Technologies</h3>
      <p className='paragraph-semibold pb-3 pl-2'>  Our website and app use cookies to:</p>
      <ul className='privacy-paragraph list-disc space-y-3 pl-5 list-inside'>
        <li>Enhance user experience.</li>
        <li>Remember your preferences.</li>
        <li>Analyze website traffic and improve performance.</li>

      </ul>
      <p className='paragraph-semibold pt-6'>You can manage or disable cookies in your browser settings.</p>

      {/* 6 no policy */}
      <h3 className='privacy-heading pt-10 pb-5'>6. Your Rights</h3>
      <p className='paragraph-semibold pb-3 pl-2'>As a customer, you have the right to:</p>
      <ul className='privacy-paragraph list-disc space-y-3 pl-5 list-inside'>
        <li>Access, update, or correct your personal data.</li>
        <li>Request deletion of your personal data (subject to legal and contractual restrictions).</li>
        <li>Opt out of marketing communications.</li>
        <li>Withdraw consent where applicable.</li>

      </ul>
      {/* 7 no policy */}
      <h3 className='privacy-heading pt-10 pb-5'>7. Third-Party Links</h3>
      <p className='privacy-paragraph'>Our website or app may contain links to third-party websites. We are not responsible for the privacy practices or content of those websites.</p>

      {/* 8 no policy */}
      <h3 className='privacy-heading pt-10 pb-5'>8. Children’s Privacy</h3>
      <p className='privacy-paragraph'>Our services are not directed towards individuals under the age of 18. We do not knowingly collect personal information from children.</p>

      {/* 9 no policy */}
      <h3 className='privacy-heading pt-10 pb-5'>9. Updates to Privacy Policy</h3>
      <p className='privacy-paragraph'>We may update this Privacy Policy from time to time. Changes will be posted on our website with the updated effective date.</p>

      {/* 10 */}
      <h3 className='privacy-heading pt-10 pb-5'>10. Contact Us</h3>
      <p className='privacy-paragraph'>If you have any questions or concerns about this Privacy Policy, please contact us:</p>

      <h3 className='privacy-heading pt-10 pb-5'>JAFOK</h3>

      <p className='privacy-paragraph pb-2'> 📍 Office Address </p>
      <p className='privacy-paragraph pb-2'>📧 Email Address </p>
      <p className='privacy-paragraph'>📞 Phone Number</p>

    </div>
  )
}

export default CompanyPrivacyPolicy
