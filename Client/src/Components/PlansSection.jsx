// src/components/PlansSection.jsx
import PlanCard from "./PlanCard";
import { useTranslation } from "react-i18next";

const PlansSection = () => {
  const { t } = useTranslation();

  const plans = [
    {
      title: t("plans.basic.title"),
      price: t("plans.basic.price"),
      features: [
        t("plans.basic.features.0"),
        t("plans.basic.features.1"),
        t("plans.basic.features.2"),
      ],
    },
    {
      title: t("plans.pro.title"),
      price: t("plans.pro.price"),
      features: [
        t("plans.pro.features.0"),
        t("plans.pro.features.1"),
        t("plans.pro.features.2"),
        t("plans.pro.features.3"),
      ],
      highlight: true,
    },
    {
      title: t("plans.enterprise.title"),
      price: t("plans.enterprise.price"),
      features: [
        t("plans.enterprise.features.0"),
        t("plans.enterprise.features.1"),
        t("plans.enterprise.features.2"),
      ],
    },
  ];

  return (
    <section
      id="plans"
      className="py-16 px-6 bg-gradient-to-r from-pink-100 via-pink-200 to-purple-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-purple-800 dark:text-pink-200">
          {t("plans.heading")}
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          {t("plans.subheading")}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-8">
        {plans.map((plan, index) => (
          <PlanCard key={index} {...plan} />
        ))}
      </div>
    </section>
  );
};

export default PlansSection;
