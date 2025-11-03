import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getClinic } from "../../utils/api";

const ClinicDetail = () => {
  const { id } = useParams();
  const [clinic, setClinic] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await getClinic(id);
        setClinic(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <div className="p-4">Loading...</div>;
  if (!clinic) return <div className="p-4">Not found</div>;

  const { name, rating, address, phone, hours, coordinates } = clinic;
  const lat = Number(coordinates?.lat || 0);
  const lng = Number(coordinates?.lng || 0);
  const mapSrc = `https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`;

  return (
    <div className="p-4 space-y-4">
      <div>
        <h1 className="text-lg font-semibold">{name}</h1>
        <div className="text-gray-600">Rating: {rating || 0}</div>
        <div className="text-gray-600">{address}</div>
        <div className="text-gray-600">Phone: {phone}</div>
      </div>

      <div>
        <h2 className="text-base font-semibold mb-2">Hours</h2>
        <div className="border rounded p-3 bg-white">
          {(hours || []).map((h, idx) => (
            <div key={idx} className="flex justify-between py-1">
              <span className="font-medium">{h.day}</span>
              <span>{h.label}</span>
            </div>
          ))}
          {(!hours || hours.length === 0) && <div>No hours provided</div>}
        </div>
      </div>

      <div>
        <h2 className="text-base font-semibold mb-2">Location</h2>
        <div className="w-full h-80">
          <iframe
            title="map"
            src={mapSrc}
            className="w-full h-full border rounded"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default ClinicDetail;


