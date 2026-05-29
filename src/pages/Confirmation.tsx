import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";

const Confirmation = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full">
            <CheckCircle className="h-14 w-14 text-green-500" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-3">
          {t.confirmation.title}
        </h1>
        <p className="text-gray-500 mb-2">
          {t.confirmation.desc1}
        </p>
        <p className="text-gray-500 mb-8">
          {t.confirmation.desc2}
        </p>
        <div className="bg-blue-50 rounded-lg p-4 mb-8 text-sm text-blue-700">
          {t.confirmation.checkEmail}
        </div>
        <button
          onClick={() => navigate("/")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
        >
          {t.confirmation.backHome}
        </button>
      </div>
    </div>
  );
};

export default Confirmation;
