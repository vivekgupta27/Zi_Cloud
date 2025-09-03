// components/TargetForm/ProspectProfileForm.jsx
const ProspectProfileForm = () => {
  return (
    <div>
      <h3 className="font-semibold mb-4">Prospect Profile</h3>

      <div className="flex flex-col gap-4">
        <select className="border p-2 rounded">
          <option>Department</option>
          <option>Engineering</option>
          <option>Marketing</option>
          <option>Sales</option>
        </select>
      </div>
    </div>
  );
};

export default ProspectProfileForm;
