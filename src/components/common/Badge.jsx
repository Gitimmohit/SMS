import React from 'react';
import PropTypes from 'prop-types';

const statusStyles = {
  new: 'badge-info',
  active: 'badge-success',
  pending: 'badge-warning',
  rejected: 'badge-danger',
  confirmed: 'badge-success',
  present: 'badge-success',
  absent: 'badge-danger',
  late: 'badge-warning',
  paid: 'badge-success',
  unpaid: 'badge-danger',
  partial: 'badge-warning',
};

const Badge = ({ status, children, className = '' }) => {
  const statusKey = status?.toLowerCase() || '';
  const styleClass = statusStyles[statusKey] || 'badge-info';

  return (
    <span className={`badge ${styleClass} ${className}`}>
      {children || status}
    </span>
  );
};

Badge.propTypes = {
  status: PropTypes.string.isRequired,
  children: PropTypes.node,
  className: PropTypes.string,
};

export default Badge;