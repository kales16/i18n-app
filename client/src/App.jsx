import "./i18n";
import { useTranslation } from "react-i18next";
import ApiText from "./ApiText";
import "./App.css";

function App() {
  const { t, i18n } = useTranslation();

  return (
   <div className="app">
  <div className="lang-select-wrapper">
    <select
      className="lang-select"
      onChange={(e) => i18n.changeLanguage(e.target.value)}
    >
      <option value="en">English</option>
      <option value="ta">தமிழ்</option>
    </select>
  </div>

  <h1>{t("heading")}</h1>
  <p>{t("msg")}</p>

  <div className="backend-text">
    <ApiText />
  </div>
</div>
  );
}

export default App;
