import React from 'react';
import { Menu, Layout } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

const { Header: AntdHeader } = Layout;

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      label: 'Inicio',
    },
    {
      key: '/courses',
      label: 'Cursos',
    },
    {
      key: '/about',
      label: 'Sobre Nosotros',
    },
    {
      key: '/contact',
      label: 'Contacto',
    },
  ];

  const handleMenuClick = (e: { key: string }) => {
    navigate(e.key);
  };

  return (
    <AntdHeader style={{ 
      display: 'flex', 
      alignItems: 'center', 
      backgroundColor: '#001529',
      padding: '0 20px'
    }}>
      <div 
        style={{ 
          color: 'white', 
          fontSize: '20px', 
          fontWeight: 'bold',
          marginRight: '50px',
          cursor: 'pointer'
        }}
        onClick={() => navigate('/')}
      >
        Plataforma Educativa
      </div>
      <Menu
        theme="dark"
        mode="horizontal"
        selectedKeys={[location.pathname]}
        items={menuItems}
        style={{ flex: 1, minWidth: 0 }}
        onClick={handleMenuClick}
      />
      <div style={{ color: 'white', marginLeft: '20px' }}>
        <UserOutlined style={{ fontSize: '18px' }} />
      </div>
    </AntdHeader>
  );
};

export default Header;