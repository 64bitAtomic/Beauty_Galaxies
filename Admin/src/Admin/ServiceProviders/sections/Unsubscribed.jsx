import React, { useEffect, useState } from "react";
import axios from "axios";
import Avatar from "../Avatar";
import ModalView from "../ModalView";

export default function UnSubscribed() {
  const [providers, setProviders] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/service-provider/unsubscribed")
      .then((res) => setProviders(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-4 grid grid-cols-3 gap-4">
      {providers.map((p) => (
        <div
          key={p.id}
          className="border rounded-lg p-4 shadow hover:shadow-lg cursor-pointer"
          onClick={() => setSelected(p.id)}
        >
          <Avatar name={p.fullname} profile_picture={p.profile_picture} />
          <h3 className="font-bold mt-2">{p.fullname}</h3>
          <p className="text-sm text-gray-500">{p.email}</p>
        </div>
      ))}

      {selected && <ModalView id={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
