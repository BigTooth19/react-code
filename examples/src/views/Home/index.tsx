import { Menu, MenuProps } from "antd";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  type MenuItem = Required<MenuProps>["items"][number];
  const items: MenuItem[] = [
    {
      key: "i18next",
      label: "react-i18next",
    },
  ];
  const onClick: MenuProps["onClick"] = (e) => {
    switch (e.key) {
      case "i18next":
        navigate("/i18next");
        break;
      default:
        break;
    }
  };
  return (
    <Menu
      onClick={onClick}
      style={{ width: 256 }}
      defaultSelectedKeys={["1"]}
      defaultOpenKeys={["sub1"]}
      mode="inline"
      items={items}
    />
  );
}

export default Home;
