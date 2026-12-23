import React, { MouseEventHandler } from 'react';
import Moment from 'moment';
import classNames from 'classnames';
import { MdArrowDropDown } from 'react-icons/md';
import { LaunchInformation } from '../LaunchInformation';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
} from '@mui/material';

// Launches that aren't firmly scheduled have placeholder dates, so only show
// as much of the date as is actually known.
const formatDate = (date_utc: string, precision: string | null) => {
  const date = Moment.utc(date_utc);
  // "Quarter 1" -> "Q1 2027", "Year Half 2" -> "H2 2027"
  const part = precision?.match(/^(?:Year )?(Quarter|Half) (\d)$/);
  if (part) {
    return `${part[1][0]}${part[2]} ${date.format('YYYY')}`;
  }
  switch (precision) {
    case 'Decade':
      return 'Date TBD';
    case 'Year':
    case 'Fiscal Year':
      return date.format('YYYY');
    case 'Month':
      return date.format('MMMM YYYY');
    default:
      return Moment(date_utc).format('Do MMMM YYYY');
  }
};

interface LaunchItemProps {
  index: number;
  activeId: number | undefined;
  onClick: MouseEventHandler<HTMLLIElement>;
  flight_number: number;
  name: string;
  date_utc: string;
  date_precision: string | null;
  rocket_name: string;
  status: string;
  details: string | null;
  article: string | null;
}

export const LaunchItem = ({
  index,
  activeId,
  onClick,
  flight_number,
  name,
  date_utc,
  date_precision,
  rocket_name,
  status,
  details,
  article,
}: LaunchItemProps) => {
  if (name.length > 25) {
    name = name.substring(0, 25) + '...';
  }

  return (
    <Accordion
      className="launch-item"
      TransitionProps={{ unmountOnExit: true }}
    >
      <AccordionSummary
        expandIcon={<MdArrowDropDown />}
        aria-controls="panel1a-content"
        id="panel1a-header"
      >
        <div>
          <span className="flight-number">{`#${flight_number}`}</span>
          <span className="flight-name">{`${name}`}</span>
        </div>
        <div className="end-container">
          <span className="item-details">
            <span className="launch-date">
              {formatDate(date_utc, date_precision)}
            </span>
            <span className="rocket-name">{rocket_name}</span>
          </span>
        </div>
      </AccordionSummary>
      <AccordionDetails>
        <LaunchInformation
          className={classNames('launch-details', {
            active: activeId === index,
          })}
          status={status}
          details={details}
          article={article}
        />
      </AccordionDetails>
    </Accordion>
  );
};
