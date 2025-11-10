import React from 'react';
import PropTypes from 'prop-types';

function Footer({ children, className }) {
  return (
    <div className={`${className || ''}`}>
      {children || <p>Links, Social proof: 10,000+, Copyright</p>}
    </div>
  );
}

Footer.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string
};

export default Footer;