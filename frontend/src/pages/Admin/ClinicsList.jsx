import React, { useEffect, useState } from "react";
import { listClinics, deleteClinic } from "../../utils/api";
import { Link, useNavigate } from "react-router-dom";

const ClinicsList = () => {
  const [data, setData] = useState({ items: [], page: 1, limit: 20, total: 0 });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      const res = await listClinics({ page: 1, limit: 50 });
      setData(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    if (!confirm("Delete this clinic?")) return;
    await deleteClinic(id);
    load();
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Clinics</h2>
        <Link to="/admin/clinics/new" className="px-3 py-2 bg-[#A2AA7B] text-white rounded">Add Clinic</Link>
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="space-y-3">
          {data.items.map((c) => (
            <div key={c.id} className="border rounded p-3 bg-white flex justify-between">
              <div>
                <div className="font-semibold">{c.name}</div>
                <div className="text-sm text-gray-600">Rating: {c.rating || 0}</div>
                <div className="text-sm text-gray-600">{c.address}</div>
                <div className="text-sm text-gray-600">Phone: {c.phone}</div>
              </div>
              <div className="flex gap-2 items-start">
                <button onClick={() => navigate(`/admin/clinics/${c.id}`)} className="px-3 py-2 bg-[#A2AA7B] text-white rounded hover:bg-[#8B936A]">View</button>
                <button onClick={() => navigate(`/admin/clinics/${c.id}/edit`)} className="px-3 py-2 border rounded">Edit</button>
                <button onClick={() => onDelete(c.id)} className="px-3 py-2 border rounded text-red-600">Delete</button>
              </div>
            </div>
          ))}
          {data.items.length === 0 && <div>No clinics yet.</div>}
        </div>
      )}
    </div>
  );
};

export default ClinicsList;


