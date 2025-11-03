import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createClinic, getClinic, updateClinic } from "../../utils/api";

const defaultHours = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(day => ({ day, open24h: true, opensAt: "", closesAt: "" }));

const normalizePhone = (val) => val.replace(/[^0-9+]/g, "");
// Basic Pakistan validation: allows +92XXXXXXXXXX or 03XXXXXXXXX or 0XXXXXXXXXX (landline)
const isValidPakistanPhone = (val) => {
  const digits = val.replace(/\D/g, "");
  // +92 format
  if (/^\+?92\d{10}$/.test(val.replace(/\D/g, "").replace(/^92/, "+92"))) return true;
  // Mobile 03XXXXXXXXX (11 digits)
  if (/^03\d{9}$/.test(digits)) return true;
  // Landline: 0 + 2-3 digit area + 7-8 digits
  if (/^0\d{10,11}$/.test(digits)) return true;
  return false;
};

const ClinicForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    rating: 0,
    address: "",
    coordinates: { lat: 0, lng: 0 },
    phone: "",
    hours: defaultHours,
    doctors: [],
  });
  const [doctor, setDoctor] = useState({ name: "", specialty: "", phone: "" });

  useEffect(() => {
    const load = async () => {
      if (!isEdit) return;
      const data = await getClinic(id);
      // Parse stored hours (day + label) into UI format
      const uiHours = (data.hours || []).map(h => {
        const label = h.label || "";
        if (/open 24 hours/i.test(label)) {
          return { day: h.day, open24h: true, opensAt: "", closesAt: "" };
        }
        const parts = label.split(/\s*[–-]\s*/);
        return { day: h.day, open24h: false, opensAt: parts[0] || "", closesAt: parts[1] || "" };
      });
      setForm({
        name: data.name || "",
        rating: data.rating || 0,
        address: data.address || "",
        coordinates: {
          lat: data.coordinates?.lat !== undefined ? String(data.coordinates.lat) : "",
          lng: data.coordinates?.lng !== undefined ? String(data.coordinates.lng) : "",
        },
        phone: data.phone || "",
        hours: uiHours.length ? uiHours : defaultHours,
        doctors: data.doctors || [],
      });
    };
    load();
  }, [id, isEdit]);

  const setField = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const [errors, setErrors] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    const phoneOk = isValidPakistanPhone(form.phone || "");
    if (!phoneOk) {
      setErrors(prev => ({ ...prev, phone: "Enter a valid Pakistani phone number (mobile or landline)." }));
      return;
    }

    // Map UI hours to stored label form
    const mappedHours = (form.hours || []).map(h => ({
      day: h.day,
      label: h.open24h ? "Open 24 hours" : `${h.opensAt || ""} – ${h.closesAt || ""}`.trim(),
    }));

    const latNum = parseFloat(form.coordinates.lat);
    const lngNum = parseFloat(form.coordinates.lng);
    const payload = {
      ...form,
      coordinates: { lat: isNaN(latNum) ? 0 : latNum, lng: isNaN(lngNum) ? 0 : lngNum },
      hours: mappedHours,
    };
    if (isEdit) await updateClinic(id, payload); else await createClinic(payload);
    navigate("/admin/clinics");
  };

  const addDoctor = () => {
    if (!doctor.name) return;
    setForm(prev => ({ ...prev, doctors: [ ...prev.doctors, doctor ] }));
    setDoctor({ name: "", specialty: "", phone: "" });
  };

  const removeDoctor = (idx) => {
    setForm(prev => ({ ...prev, doctors: prev.doctors.filter((_, i) => i !== idx) }));
  };

  const toggleOpen24 = (idx) => {
    const newHours = [ ...form.hours ];
    newHours[idx].open24h = !newHours[idx].open24h;
    setField("hours", newHours);
  };

  const setHour = (idx, key, value) => {
    const newHours = [ ...form.hours ];
    newHours[idx][key] = value;
    setField("hours", newHours);
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4">{isEdit ? "Edit Clinic" : "Add Clinic"}</h2>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input value={form.name} onChange={e => setField("name", e.target.value)} className="border rounded p-2 w-full" required />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm mb-1">Rating (0-5)</label>
            <input type="number" min={0} max={5} step={0.1} value={form.rating} onChange={e => setField("rating", Number(e.target.value))} className="border rounded p-2 w-full" />
          </div>
          <div>
            <label className="block text-sm mb-1">Phone (Pakistan)</label>
            <input
              value={form.phone}
              onChange={e => { setField("phone", normalizePhone(e.target.value)); setErrors(prev => ({ ...prev, phone: "" })); }}
              className="border rounded p-2 w-full"
              placeholder="e.g. 03XXXXXXXXX or +92XXXXXXXXXX or 0XXXXXXXXXX"
            />
            {errors.phone && <div className="text-red-600 text-xs mt-1">{errors.phone}</div>}
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Address</label>
            <input value={form.address} onChange={e => setField("address", e.target.value)} className="border rounded p-2 w-full" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm mb-1">Latitude</label>
            <input inputMode="decimal" type="text" value={String(form.coordinates.lat ?? "")} 
              onChange={e => setField("coordinates", { ...form.coordinates, lat: e.target.value })}
              className="border rounded p-2 w-full" />
          </div>
          <div>
            <label className="block text-sm mb-1">Longitude</label>
            <input inputMode="decimal" type="text" value={String(form.coordinates.lng ?? "")} 
              onChange={e => setField("coordinates", { ...form.coordinates, lng: e.target.value })}
              className="border rounded p-2 w-full" />
          </div>
        </div>

        <div>
          <label className="block font-medium mb-2">Hours</label>
          <div className="space-y-2">
            {form.hours.map((h, idx) => (
              <div key={h.day} className="grid grid-cols-1 md:grid-cols-5 gap-2 items-center">
                <div className="font-medium">{h.day}</div>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={h.open24h} onChange={() => toggleOpen24(idx)} />
                  <span>Open 24 hours</span>
                </label>
                {!h.open24h && (
                  <>
                    <input type="time" value={h.opensAt || ""} onChange={e => setHour(idx, "opensAt", e.target.value)} className="border rounded p-2" />
                    <input type="time" value={h.closesAt || ""} onChange={e => setHour(idx, "closesAt", e.target.value)} className="border rounded p-2" />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-medium mb-2">Doctors</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
            <input placeholder="Name" value={doctor.name} onChange={e => setDoctor({ ...doctor, name: e.target.value })} className="border rounded p-2" />
            <input placeholder="Specialty" value={doctor.specialty} onChange={e => setDoctor({ ...doctor, specialty: e.target.value })} className="border rounded p-2" />
            <input placeholder="Phone" value={doctor.phone} onChange={e => setDoctor({ ...doctor, phone: e.target.value })} className="border rounded p-2" />
            <button type="button" onClick={addDoctor} className="px-3 py-2 border rounded">Add Doctor</button>
          </div>
          <div className="space-y-1">
            {form.doctors.map((d, idx) => (
              <div key={idx} className="flex justify-between items-center border rounded p-2">
                <div>
                  <div className="font-medium">{d.name}</div>
                  <div className="text-sm text-gray-600">{d.specialty} {d.phone ? `• ${d.phone}` : ''}</div>
                </div>
                <button type="button" onClick={() => removeDoctor(idx)} className="text-red-600">Remove</button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-[#A2AA7B] text-white rounded">{isEdit ? "Save" : "Create"}</button>
          <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 border rounded">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default ClinicForm;


