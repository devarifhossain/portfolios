const GoogleMap = () => {
  return (
    <div className="map py__130">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d897.3185211364463!2d88.84455005100209!3d25.893358889351777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x45afb79da492aceb%3A0x6a104a3a296fe06a!2sTracking%20by%20GTM!5e0!3m2!1sen!2sbd!4v1769456799830!5m2!1sen!2sbd"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
};

export default GoogleMap;
