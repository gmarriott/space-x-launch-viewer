import React from 'react';

interface LaunchInformationProps {
  className: string;
  status: string;
  details: string | null;
  article: string | null;
}

export const LaunchInformation = ({
  className,
  status,
  details,
  article,
}: LaunchInformationProps) => {
  return (
    <div className={className}>
      <div className="accordion-content">
        <span>Launch Status: {status}</span>
        <br />
        <br />
        <span>
          Launch Details:{' '}
          {details === null
            ? 'There are no details on this launch.'
            : details}
        </span>
        <br />
        <br />
        {article === null ? (
          <p>No coverage available for this launch yet</p>
        ) : (
          <span>
            Launch Coverage:&nbsp;
            <a
              className="article-link"
              target="_blank"
              href={article}
              rel="noreferrer"
            >
              View launch coverage
            </a>
          </span>
        )}
      </div>
    </div>
  );
};
