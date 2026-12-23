import React from 'react';
import Moment from 'moment';
import { LaunchItem } from '../LaunchItem';

interface Links {
  article: string | null;
}
interface Launch {
  id: string;
  links: Links;
  details: string | null;
  status: string;
  flight_number: number;
  name: string;
  date_utc: string;
  date_precision: string | null;
  rocket_name: string;
}

interface LaunchListProps {
  launchItems: Launch[];
  filter: string;
  sort: boolean;
  hasError: boolean;
  loading: boolean;
}

export const LaunchList = ({
  launchItems,
  filter,
  sort,
  hasError,
  loading,
}: LaunchListProps) => {
  const [activeId, setActiveId] = React.useState<number | undefined>(
    undefined
  );

  const onClick = (id: number) => {
    if (id === activeId) {
      setActiveId(undefined);
    } else {
      setActiveId(id);
    }
  };

  let filteredItems = [...launchItems];

  let launches = filteredItems.sort((a, b) => {
    const x = Moment(a.date_utc).format('YYYYMMDD');
    const y = Moment(b.date_utc).format('YYYYMMDD');
    return sort ? Number(y) - Number(x) : Number(x) - Number(y);
  });

  if (filter !== '') {
    launches = launches.filter((launch) => {
      let launchYear = Moment(launch.date_utc).format('YYYY');
      return launchYear === filter;
    });
  }

  if (hasError) {
    return (
      <span className="launch-list-error-msg">
        <p>Sorry, the launch data could not be loaded.</p>
      </span>
    );
  }

  if (loading) {
    return (
      <div className="loader">
        <div className="lds-dual-ring"></div>
      </div>
    );
  }

  return (
    <ul className="launch-list">
      {launches.map((launch, index) => {
        return (
          <LaunchItem
            key={launch.id}
            index={index}
            activeId={activeId}
            onClick={() => onClick(index)}
            flight_number={launch.flight_number}
            name={launch.name}
            date_utc={launch.date_utc}
            date_precision={launch.date_precision}
            rocket_name={launch.rocket_name}
            status={launch.status}
            details={launch.details}
            article={launch.links.article}
          />
        );
      })}
    </ul>
  );
};
