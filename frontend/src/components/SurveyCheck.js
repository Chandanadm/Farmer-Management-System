import { useState } from "react";
import axios from "axios";

function SurveyCheck() {
  const [survey, setSurvey] = useState("");
  const [result, setResult] = useState("");

  const checkLand = async () => {
    const res = await axios.post(
      "http://127.0.0.1:5001/check-land",
      { surveyNumber: survey }
    );
    setResult(res.data.landType);
  };

  return (
    <div>
      <h2>Survey Number Verification</h2>

      <input
        type="text"
        placeholder="Enter Survey Number"
        value={survey}
        onChange={(e) => setSurvey(e.target.value)}
      />

      <button onClick={checkLand}>Check Land Type</button>

      {result && <h3>Land Type: {result}</h3>}
    </div>
  );
}

export default SurveyCheck;
