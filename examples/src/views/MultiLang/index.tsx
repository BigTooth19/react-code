import { Trans, useTranslation } from "react-i18next";

function Home() {
  const { t } = useTranslation();
  return (
    <div>
      {/* 普通翻译 */}
      <div>{t("i18next.title")}</div>
      {/* 带参数的翻译 */}
      <div>{t("i18next.welcome", { name: "John" })}</div>
      <div>
        {/* 带标签的翻译,标签以数组形式传递 */}
        <Trans
          i18nKey="i18next.welcome1"
          values={{ name: "John", name1: "Doe" }}
          components={[
            <span className="text-blue" key={0} />,
            <span className="text-red" key={1} />,
          ]}
        />
      </div>
      <div>
        {/* 带标签的翻译,标签以对象形式传递 */}
        <Trans
          i18nKey="i18next.welcome2"
          values={{ name: "John", name1: "Doe" }}
          components={{
            span: <span className="text-blue" key={0} />,
            blue: <span className="text-red" key={1} />,
          }}
        />
      </div>
    </div>
  );
}

export default Home;
