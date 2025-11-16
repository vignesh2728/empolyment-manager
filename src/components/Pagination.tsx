import React from 'react';

type PaginationProps = {
  total: number;
  page: number;
  pageSize: number;
  onChange: (page: number) => void;
};

export const Pagination: React.FC<PaginationProps> = ({ total, page, pageSize, onChange }) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const goPrev = () => onChange(Math.max(1, page - 1));
  const goNext = () => onChange(Math.min(totalPages, page + 1));

  return (
    <nav className="d-flex align-items-center justify-content-between">
      <div className="text-muted">
        Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, total)} of {total} entries
      </div>
      <ul className="pagination mb-0">
        <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={goPrev}>Previous</button>
        </li>
        <li className="page-item active">
          <span className="page-link">{page}</span>
        </li>
        <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={goNext}>Next</button>
        </li>
      </ul>
    </nav>
  );
};
