import React, { useEffect, useState } from 'react';
import type { Employee } from '../types/empolyee';

type EmployeeFormProps = {
  initial?: Employee | null;
  onSave: (emp: Employee) => void;
  onCancel: () => void;
  nextEmpId: number;
};

const emptyEmployee: Employee = {
  empId: 0,
  name: '',
  age: 0,
  skills: '',
  address: '',
  designation: '',
};

export const EmployeeForm: React.FC<EmployeeFormProps> = ({ initial, onSave, onCancel, nextEmpId }) => {
  const [form, setForm] = useState<Employee>(initial ?? { ...emptyEmployee, empId: nextEmpId });
  const isEdit = !!initial;

  useEffect(() => {
    if (initial) setForm(initial);
    else setForm({ ...emptyEmployee, empId: nextEmpId });
  }, [initial, nextEmpId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'age' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (form.age <= 0) return;
    if (!form.skills.trim() || !form.address.trim() || !form.designation.trim()) return;
    onSave(form);
  };

  return (
    <div className="employee-form-wrapper">
      <form onSubmit={handleSubmit} className="form-layout">
        <div className="form-grid">
          <div>
            <label className="form-label">Emp ID</label>
            <input className="form-control" name="empId" value={form.empId} readOnly />
          </div>
          <div>
            <label className="form-label">Name</label>
            <input className="form-control" name="name" value={form.name} onChange={handleChange} />
          </div>
          <div>
            <label className="form-label">Age</label>
            <input className="form-control" type="number" name="age" value={form.age || ''} onChange={handleChange} />
          </div>
          <div>
            <label className="form-label">Skills</label>
            <input className="form-control" name="skills" value={form.skills} onChange={handleChange} />
          </div>
          <div>
            <label className="form-label">Address</label>
            <input className="form-control" name="address" value={form.address} onChange={handleChange} />
          </div>
          <div>
            <label className="form-label">Designation</label>
            <input className="form-control" name="designation" value={form.designation} onChange={handleChange} />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-add">{isEdit ? 'Update' : 'Add'}</button>
          <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};
