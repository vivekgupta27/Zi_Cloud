// components/TargetForm/TargetForm.jsx
import CompanyProfileForm from "./CompanyProfileForm";
import ProspectProfileForm from "./ProspectProfileForm";

const TargetForm = () => {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-2">
        Let’s define your <span className="text-yellow-500">targets</span>
      </h2>
      <p className="text-gray-500 text-sm mb-6">
        Focus on the most relevant fields to shape your ICP — all fields are
        optional
      </p>

      <CompanyProfileForm />
      <ProspectProfileForm />
    </div>
  );
};

export default TargetForm;
