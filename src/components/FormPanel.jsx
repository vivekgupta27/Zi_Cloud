import React from "react";
import Card from "./Card";
import Field from "./Field";
import SearchField from "./SearchField";

const FormPanel = () => (
  <div className="col-span-12 lg:col-span-5">
    <div className="space-y-5">
      <Card>
        <h2 className="text-xl font-semibold text-gray-800">Let’s define your <span className="text-amber-500">targets</span></h2>
        <p className="text-sm text-gray-500 mt-1">Focus on the most relevant fields to shape your ICP — all fields are optional</p>
      </Card>
      <Card title="Company Profile">
        <div className="grid gap-4">
          <Field label="Company Headcount" placeholder="1-10…" />
          <Field label="Company HQ Locations" placeholder="India…" />
          <Field label="Revenue range" placeholder="50L – 1Cr…" />
        </div>
      </Card>
      <Card title="Prospect Profile"><div className="grid gap-4"><SearchField label="Department" placeholder="Search department…"/></div></Card>
    </div>
  </div>
);

export default FormPanel;