import { useState } from "react";

const initialFormState = {
  eventName: "",
  name: "",
  organizer: "",
  multiplayer: "",
  players: "",
  time: "",
  totalSlots: "",
  status: "Upcoming",
};

export default function ShowCreate({ open, onClose, onCreate }) {
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState(initialFormState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.eventName.trim()) {
      newErrors.eventName = "Event name is required";
    }

    if (!formData.name.trim()) {
      newErrors.name = "Game name is required";
    }

    if (!formData.organizer.trim()) {
      newErrors.organizer = "Organizer is required";
    }

    if (!formData.multiplayer.trim()) {
      newErrors.multiplayer = "Multiplayer field is required";
    }

    if (!formData.time.trim()) {
      newErrors.time = "Time slot is required";
    } else {
      // Regex: HH:mm-HH:mm (24h or 12h style)
      const timePattern =
        /^([0-1]?\d|2[0-3]):[0-5]\d-([0-1]?\d|2[0-3]):[0-5]\d$/;
      if (!timePattern.test(formData.time.trim())) {
        newErrors.time =
          "Time slot must be in format HH:mm-HH:mm (e.g., 6:00-9:00)";
      }
    }

    if (!formData.totalSlots) {
      newErrors.totalSlots = "Total slots required";
    } else if (Number(formData.totalSlots) <= 0) {
      newErrors.totalSlots = "Slots must be greater than 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onCreate(formData);
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-[400px] rounded-xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">Create Event</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="eventName"
            placeholder="Event Name"
            value={formData.eventName}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          {errors.eventName && (
            <p className="text-red-500 text-sm">{errors.eventName}</p>
          )}

          <input
            type="text"
            name="name"
            placeholder="Game Name (BGMI, COD...)"
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

          <input
            type="text"
            name="organizer"
            placeholder="Organizer"
            value={formData.organizer}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          {errors.organizer && (
            <p className="text-red-500 text-sm">{errors.organizer}</p>
          )}

          <input
            type="text"
            name="multiplayer"
            placeholder="Multiplayer (Yes/No)"
            value={formData.multiplayer}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          {errors.multiplayer && (
            <p className="text-red-500 text-sm">{errors.multiplayer}</p>
          )}

          <input
            type="text"
            name="time"
            placeholder="Time Slot (6:00 PM - 9:00 PM)"
            value={formData.time}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          {errors.time && <p className="text-red-500 text-sm">{errors.time}</p>}

          <input
            type="number"
            name="totalSlots"
            placeholder="Total Slots"
            value={formData.totalSlots}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          {errors.totalSlots && (
            <p className="text-red-500 text-sm">{errors.totalSlots}</p>
          )}

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="Upcoming">Upcoming</option>
            <option value="Live">Live</option>
          </select>

          {errors.status && (
            <p className="text-red-500 text-sm">{errors.status}</p>
          )}

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded mt-4"
          >
            Create Event
          </button>
        </form>
      </div>
    </div>
  );
}
