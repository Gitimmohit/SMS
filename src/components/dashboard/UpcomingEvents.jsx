import React from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { CalendarIcon, ClockIcon, MapPinIcon } from '@heroicons/react/24/outline';

const UpcomingEvents = ({ events }) => {
  const defaultEvents = [
    {
      id: 1,
      title: 'Mid Term Examinations',
      date: 'Mar 15, 2024',
      time: '10:00 AM',
      location: 'Main Hall',
      type: 'exam',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Parent-Teacher Meeting',
      date: 'Mar 18, 2024',
      time: '2:00 PM',
      location: 'Conference Room',
      type: 'meeting',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Sports Day',
      date: 'Mar 25, 2024',
      time: '9:00 AM',
      location: 'Sports Ground',
      type: 'event',
      priority: 'high'
    },
    {
      id: 4,
      title: 'Science Exhibition',
      date: 'Apr 5, 2024',
      time: '11:00 AM',
      location: 'Science Lab',
      type: 'event',
      priority: 'medium'
    },
    {
      id: 5,
      title: 'Staff Meeting',
      date: 'Apr 8, 2024',
      time: '3:00 PM',
      location: 'Staff Room',
      type: 'meeting',
      priority: 'low'
    }
  ];

  const eventData = events || defaultEvents;

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'bg-red-500',
      medium: 'bg-orange-500',
      low: 'bg-green-500'
    };
    return colors[priority] || 'bg-gray-500';
  };

  const getTypeBadge = (type) => {
    const badges = {
      exam: <Badge variant="danger" size="sm">Exam</Badge>,
      meeting: <Badge variant="info" size="sm">Meeting</Badge>,
      event: <Badge variant="success" size="sm">Event</Badge>,
    };
    return badges[type] || <Badge size="sm">Other</Badge>;
  };

  return (
    <Card>
      <Card.Header>
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">Upcoming Events</h3>
          <button className="text-sm text-primary-600 hover:text-primary-700">
            View Calendar
          </button>
        </div>
      </Card.Header>
      <Card.Body>
        <div className="space-y-4">
          {eventData.map((event) => (
            <div key={event.id} className="flex gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors">
              {/* Date Circle */}
              <div className="flex-shrink-0 w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-lg flex flex-col items-center justify-center">
                <span className="text-xs text-primary-600 dark:text-primary-400 font-medium">
                  {event.date.split(' ')[0]}
                </span>
                <span className="text-lg font-bold text-primary-600 dark:text-primary-400 leading-none">
                  {event.date.split(' ')[1].replace(',', '')}
                </span>
              </div>

              {/* Event Details */}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                      {event.title}
                    </h4>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <ClockIcon className="w-3 h-3" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPinIcon className="w-3 h-3" />
                        {event.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {getTypeBadge(event.type)}
                    <div className={`w-2 h-2 rounded-full ${getPriorityColor(event.priority)}`}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-4 text-center">
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            View All Events
          </button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default UpcomingEvents;