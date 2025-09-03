// components/TargetForm/CompanyProfileForm.jsx
const CompanyProfileForm = () => {
  return (
    <div className="mb-6">
      <h3 className="font-semibold mb-4">Company Profile</h3>

      <div className="flex flex-col gap-4">
        <select className="border p-2 rounded">
          <option>Company Headcount</option>
          <option>1-10</option>
          <option>11-50</option>
          <option>51-200</option>
        </select>

        <select className="border p-2 rounded">
          <option>Company HQ Locations</option>
          <option>India</option>
          <option>US</option>
          <option>UK</option>
        </select>

        <select className="border p-2 rounded">
          <option>Revenue Range</option>
          <option>50L - 1Cr</option>
          <option>1Cr - 10Cr</option>
        </select>
      </div>
    </div>
  );
};

export default CompanyProfileForm;
