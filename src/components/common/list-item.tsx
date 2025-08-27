import React from 'react';
import { InfoTooltip } from './info-tooltip';

interface ListItemProps {
  title: string;
  value1: string;
  value2?: string;
  info?: boolean;
  isLight?: boolean;
}

export const ListItem: React.FC<ListItemProps> = ({ title, value1, value2, info, isLight = false }) => {
  const hasSecondValue = Boolean(value2);

  return (
    <div className={hasSecondValue ? 'list-item-double' : 'list-item-single'}>
      <div className={hasSecondValue ? '' : 'list-item-single-left'}>
        <span className="list-item-title">{title}</span>
        {info && (
          <InfoTooltip
            tooltipText={`Показатель ${title.toLowerCase()} отражает общую эффективность вашего магазина за выбранный период.`}
            tooltipLink="#"
            iconSize={17}
            iconColor={isLight ? "#292929" : "#EAEAEA"}
          />
        )}
      </div>
      <div className={hasSecondValue ? 'list-item-values' : 'list-item-single-value'}>
        <span className={hasSecondValue ? 'list-item-value1' : 'list-item-single-value'}>
          {value1}
        </span>
        {value2 && <span className="list-item-value2">{value2}</span>}
      </div>
    </div>
  );
};