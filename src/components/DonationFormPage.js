import React, { useState } from "react";


const DonationFormPage = ({ ngo, onBack, onDonate }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    pan: "",
    country: "India",
    amount: "",
    donorType: "indian"
  });

  const countryOptions = [
    "India",
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "Germany",
    "France",
    "Singapore",
    "UAE",
    "Other"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.amount) {
      alert("Please fill all required fields.");
      return;
    }
    onDonate(form);
    setForm({
      name: "",
      email: "",
      phone: "",
      address: "",
      pan: "",
      country: "India",
      amount: "",
      donorType: "indian"
    });
  };

  if (!ngo) return null;
  return (
    <div className="donation-form-page">
      <button className="back-btn" onClick={onBack}>&larr; Back</button>
      <h2>Donate to {ngo.name}</h2>
      <form onSubmit={handleSubmit} className="donation-form" style={{maxWidth: 480, margin: '0 auto', background: '#fff', padding: 24, borderRadius: 12, boxShadow: '0 2px 8px #0001'}}>
        <div className="form-group">
          <label>Full Name*</label>
          <input name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Email*</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Phone*</label>
          <input name="phone" type="tel" value={form.phone} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Address</label>
          <input name="address" value={form.address} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>PAN (for Indian donors)</label>
          <input name="pan" value={form.pan} onChange={handleChange} maxLength={10} />
        </div>
        <div className="form-group">
          <label>Country</label>
          <select
            name="country"
            value={form.country}
            onChange={handleChange}
            className="country-select"
            style={{padding: '0.75rem 1rem', borderRadius: '0.75rem', border: '1.5px solid #cbd5e1', background: '#f8fafc', fontSize: '1rem', color: '#1e293b', outline: 'none', transition: 'border 0.2s, box-shadow 0.2s'}}
          >
            {countryOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Amount (INR)*</label>
          <input name="amount" type="number" min="1" value={form.amount} onChange={handleChange} required />
        </div>
        <div className="form-group donor-type-toggle">
          <label>
            <input type="radio" name="donorType" value="indian" checked={form.donorType === "indian"} onChange={handleChange} /> Indian Citizen
          </label>
          <label>
            <input type="radio" name="donorType" value="foreign" checked={form.donorType === "foreign"} onChange={handleChange} /> Foreign Citizen
          </label>
        </div>
        <button type="submit" className="donate-btn" style={{marginTop: 16, width: '100%'}}>Donate</button>
      </form>
    </div>
  );
};

export default DonationFormPage;
