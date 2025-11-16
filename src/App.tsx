import React, { useEffect, useMemo, useState } from 'react';
import type { Employee } from './types/empolyee';
import { SEED_EMPLOYEES } from './data/seed';
import { EmployeeForm } from './components/EmployeeForm';
import { EmployeeTable } from './components/EmployeeTable';
import { Pagination } from './components/Pagination';

const LS_KEY = 'employees-json';

const loadFromStorage = (): Employee[] => {
  const raw = localStorage.getItem(LS_KEY);
  if (!raw) return SEED_EMPLOYEES;
  try {
    const parsed = JSON.parse(raw) as Employee[];
    return Array.isArray(parsed) ? parsed : SEED_EMPLOYEES;
  } catch {
    return SEED_EMPLOYEES;
  }
};

const saveToStorage = (data: Employee[]) => {
  localStorage.setItem(LS_KEY, JSON.stringify(data));
};

const App: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(loadFromStorage());
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [editing, setEditing] = useState<Employee | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    saveToStorage(employees);
  }, [employees]);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    if (!s) return employees;
    return employees.filter(e =>
      [e.name, e.skills, e.address, e.designation, String(e.empId)]
        .some(val => val.toLowerCase().includes(s))
    );
  }, [search, employees]);

  useEffect(() => {
    setPage(1); // reset page when search/filter changes
  }, [search]);

  const total = filtered.length;
  const start = (page - 1) * pageSize;
  const paged = filtered.slice(start, start + pageSize);

  const nextEmpId = useMemo(() => {
    return employees.length ? Math.max(...employees.map(e => e.empId)) + 1 : 1;
  }, [employees]);

  const handleAddClick = () => {
    setEditing(null);
    setShowForm(true);
  };

  const handleEdit = (emp: Employee) => {
    setEditing(emp);
    setShowForm(true);
  };

  const handleDelete = (empId: number) => {
    if (!confirm(`Delete employee ${empId}?`)) return;
    setEmployees(prev => prev.filter(e => e.empId !== empId));
  };

  const handleSave = (emp: Employee) => {
    setEmployees(prev => {
      const exists = prev.some(e => e.empId === emp.empId);
      const updated = exists
        ? prev.map(e => (e.empId === emp.empId ? emp : e))
        : [...prev, emp];
      return updated.sort((a, b) => b.empId - a.empId);
    });
    setShowForm(false);
    setEditing(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditing(null);
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Employee Management</h4>
        <div className="search-add-wrapper">
          <input
            className="form-control"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button className="btn-add" onClick={handleAddClick}>Add Emp</button>
        </div>
      </div>

      {showForm && (
        <div className="mb-3">
          <EmployeeForm
            initial={editing}
            onSave={handleSave}
            onCancel={handleCancel}
            nextEmpId={nextEmpId}
          />
        </div>
      )}

      <EmployeeTable employees={paged} onEdit={handleEdit} onDelete={handleDelete} />

      <div className="mt-3">
        <Pagination total={total} page={page} pageSize={pageSize} onChange={setPage} />
      </div>
    </div>
  );
};

export default App;
