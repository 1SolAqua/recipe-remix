const LABELS = {
  microwave: '📡 Microwave',
  kettle:    '🫖 Kettle',
  toaster:   '🍞 Toaster',
  hot_plate: '🔥 Hot Plate',
};

export default function ApplianceFilter({ options, selected, onToggle }) {
  return (
    <div className="appliance-filter">
      <p className="filter-label">What appliances do you have?</p>
      <div className="appliance-buttons">
        {options.map((opt) => (
          <button
            key={opt}
            className={`appliance-btn ${selected.includes(opt) ? 'active' : ''}`}
            onClick={() => onToggle(opt)}
          >
            {LABELS[opt] ?? opt}
          </button>
        ))}
      </div>
    </div>
  );
}