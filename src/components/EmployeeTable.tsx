import React, { useState } from 'react';
import type { Employee } from '../types/empolyee';

type EmployeeTableProps = {
  employees: Employee[];
  onEdit: (emp: Employee) => void;
  onDelete: (empId: number) => void;
};

type SortConfig = {
  key: keyof Employee;
  direction: 'asc' | 'desc';
};

const sortData = (data: Employee[], config: SortConfig | null): Employee[] => {
  if (!config) return data;
  const sorted = [...data].sort((a, b) => {
    const valA = a[config.key];
    const valB = b[config.key];

    if (typeof valA === 'number' && typeof valB === 'number') {
      return config.direction === 'asc' ? valA - valB : valB - valA;
    }

    return config.direction === 'asc'
      ? String(valA).localeCompare(String(valB))
      : String(valB).localeCompare(String(valA));
  });

  return sorted;
};

export const EmployeeTable: React.FC<EmployeeTableProps> = ({ employees, onEdit, onDelete }) => {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  const handleSort = (key: keyof Employee) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig?.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getArrow = (key: keyof Employee) => {
    if (sortConfig?.key !== key) return '';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  const sortedEmployees = sortData(employees, sortConfig);

  return (
    <div className="table-responsive">
      <table className="table table-striped align-middle">
        <thead className="table-light">
          <tr>
            <th onClick={() => handleSort('empId')} style={{ cursor: 'pointer' }}>
              Emp ID {getArrow('empId')}
            </th>
            <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
              Name {getArrow('name')}
            </th>
            <th onClick={() => handleSort('age')} style={{ cursor: 'pointer' }}>
              Age {getArrow('age')}
            </th>
            <th onClick={() => handleSort('skills')} style={{ cursor: 'pointer' }}>
              Skills {getArrow('skills')}
            </th>
            <th onClick={() => handleSort('address')} style={{ cursor: 'pointer' }}>
              Address {getArrow('address')}
            </th>
            <th onClick={() => handleSort('designation')} style={{ cursor: 'pointer' }}>
              Designation {getArrow('designation')}
            </th>
            <th style={{ width: 160 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedEmployees.length === 0 ? (
            <tr>
              <td colSpan={7} className="text-center text-muted">No entries</td>
            </tr>
          ) : (
            sortedEmployees.map(emp => (
              <tr key={emp.empId}>
                <td>{emp.empId}</td>
                <td>{emp.name}</td>
                <td>{emp.age}</td>
                <td>{emp.skills}</td>
                <td>{emp.address}</td>
                <td>{emp.designation}</td>
                <td>
                  <div className="d-flex gap-2">
                    <button className="btn-update" onClick={() => onEdit(emp)}>Update</button>
                    <button className="btn-delete" onClick={() => onDelete(emp.empId)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
