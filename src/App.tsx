import { useState } from "react";
import "./App.css";

import { ConfigProvider, Layout, Menu } from "antd";
import { RiDashboardFill } from "react-icons/ri";
import { FaUserCircle } from "react-icons/fa";
import { Link, Outlet } from "react-router-dom";

function App() {
  const { Sider } = Layout;

  const [collapsed, setCollapsed] = useState(false);

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#f07416",
          colorBgContainer: "#ffffff",
        },
        components: {
          Layout: {
            siderBg: "#001529",
            headerBg: "#f0f2f5",
            bodyBg: "#fafafa",
          },
          Menu: {
            itemColor: "#ffffff",
            itemSelectedColor: "#1890ff",
            itemBg: "#001529",
            itemSelectedBg: "#003a8c",
            itemHoverColor: "#40a9ff",
            itemHoverBg: "#000c17",
          },
        },
      }}
    >
      <Layout style={{ minHeight: "100vh" }}>
        <Sider
          className="overflow-y-scroll sidebarHidden"
          trigger={null}
          collapsible
          collapsed={collapsed}
          collapsedWidth={0}
          breakpoint="lg"
          onBreakpoint={(broken) => setCollapsed(broken)}
          onCollapse={(value) => setCollapsed(value)}
        >
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["1"]}
          >
            <Menu.Item
              key="1"
              icon={<FaUserCircle />}
            >
              <Link to="/employeesRecords">
                Employee Records
              </Link>
            </Menu.Item>

            <Menu.Item
              key="2"
              icon={<RiDashboardFill />}
            >
              <Link to="/departmentRecords">
                Department Records
              </Link>
            </Menu.Item>
          </Menu>
        </Sider>

        <Layout>
          <Outlet />
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}

export default App;