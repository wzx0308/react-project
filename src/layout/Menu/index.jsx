import React from 'react';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import { useNavigate } from 'react-router';

const items = [
  {
    key: 'sub1',
    label: '首页',
    icon: <MailOutlined />,
    children: [
      {
        key: 'g1',
        label: 'Item 1',
        type: 'group',
        children: [
          { key: '/', label: '主页' },
          { key: '/about', label: '关于我们' },
        ],
      },
    ],
  },
];
const App = () => {
    const navigate = useNavigate()
  const onClick = ({key}) => {
    navigate(key)
  };
  return (
    <Menu
      onClick={onClick}
      style={{ height: '100vh' }}
      defaultSelectedKeys={['1']}
      defaultOpenKeys={['sub1']}
      mode="inline"
      items={items}
    />
  );
};
export default App;