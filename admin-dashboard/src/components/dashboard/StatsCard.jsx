import React from 'react';
import { Card, CardContent } from '../common/Card';
import { cn } from '../../utils/cn';

export const StatsCard = ({
  title,
  value,
  change,
  icon: Icon,
  color = 'primary',
  className
}) => {
  const colorClasses = {
    primary: 'text-primary-600 bg-primary-50',
    green: 'text-green-600 bg-green-50',
    orange: 'text-orange-600 bg-orange-50',
    red: 'text-red-600 bg-red-50',
    purple: 'text-purple-600 bg-purple-50',
  };

  return (
    <Card className={cn('hover:shadow-md transition-shadow', className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-secondary-600 mb-1">{title}</p>
            <p className="text-2xl font-bold text-secondary-900">{value}</p>
            {change && (
              <p className={cn(
                'text-sm font-medium mt-1',
                change.type === 'increase' ? 'text-green-600' : 'text-red-600'
              )}>
                {change.type === 'increase' ? '+' : '-'}{Math.abs(change.value)}%
                <span className="text-secondary-500 ml-1">vs last month</span>
              </p>
            )}
          </div>
          <div className={cn(
            'h-12 w-12 rounded-lg flex items-center justify-center',
            colorClasses[color] || colorClasses.primary
          )}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
