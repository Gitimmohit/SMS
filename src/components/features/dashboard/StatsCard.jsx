import React from 'react';
import PropTypes from 'prop-types';
import Card from '../../common/Card';
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';

const StatsCard = ({ title, value, icon: Icon, change, trend }) => {
  const isPositive = trend === 'up';
  const isNeutral = trend === 'neutral';

  return (
    <Card>
      <Card.Body>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
            <p className="text-2xl font-bold mt-1 text-gray-900 dark:text-white">
              {value}
            </p>
            {change && (
              <div className="flex items-center mt-2">
                {isPositive && <ArrowUpIcon className="w-4 h-4 text-green-500" />}
                {!isPositive && !isNeutral && <ArrowDownIcon className="w-4 h-4 text-red-500" />}
                <span className={`text-sm ml-1 ${
                  isPositive ? 'text-green-600' : 
                  isNeutral ? 'text-gray-600' : 'text-red-600'
                }`}>
                  {change}
                </span>
              </div>
            )}
          </div>
          <div className="stats-icon">
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

StatsCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.elementType.isRequired,
  change: PropTypes.string,
  trend: PropTypes.oneOf(['up', 'down', 'neutral']),
};

export default StatsCard;