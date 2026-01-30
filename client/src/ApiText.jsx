import { useEffect, useState } from "react";
import i18n from "./i18n";

function ApiText() {
  const [text, setText] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/text?lang=${i18n.language}`)
      .then(res => res.json())
      .then(data => setText(data.welcome));
  }, [i18n.language]);

  return <h2>{text}</h2>;
}

export default ApiText;
