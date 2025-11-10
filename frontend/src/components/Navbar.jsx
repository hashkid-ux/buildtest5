import React from 'react';
import PropTypes from 'prop-types';

function Navbar({ children, className }) {
  return (
    <div className={`${className || ''}`}>
      {children || <p>Logo, Nav links, CTA button with Modern Tech Stack, Mobile menu</p>}
    </div>
  );
}

Navbar.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string
};

export default Navbar;