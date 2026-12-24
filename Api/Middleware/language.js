import acceptLanguage from "accept-language";

acceptLanguage.languages(["fa", "en"]);

const language = (req, res, next) => {
  const acceptedLanguage = req.headers["accept-language"];

  req.language = acceptedLanguage
    ? acceptLanguage.get(acceptedLanguage) || "fa"
    : "fa";

  next();
};

export default language;
