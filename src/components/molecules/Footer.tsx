import React from 'react';
import { Layout, Row, Col, Space } from 'antd';
import { FacebookOutlined, TwitterOutlined, InstagramOutlined, LinkedinOutlined } from '@ant-design/icons';

const { Footer: AntdFooter } = Layout;

const Footer: React.FC = () => {
  return (
    <AntdFooter style={{ 
      backgroundColor: '#001529', 
      color: 'white',
      padding: '40px 50px 20px'
    }}>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <h4 style={{ color: 'white', marginBottom: '16px' }}>Sobre Nosotros</h4>
          <p style={{ color: '#bfbfbf', fontSize: '14px' }}>
            Plataforma educativa dedicada a ofrecer la mejor experiencia de aprendizaje online.
          </p>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <h4 style={{ color: 'white', marginBottom: '16px' }}>Enlaces Rápidos</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <a href="#" style={{ color: '#bfbfbf', textDecoration: 'none' }}>Cursos</a>
            <a href="#" style={{ color: '#bfbfbf', textDecoration: 'none' }}>Instructores</a>
            <a href="#" style={{ color: '#bfbfbf', textDecoration: 'none' }}>Precios</a>
            <a href="#" style={{ color: '#bfbfbf', textDecoration: 'none' }}>Blog</a>
          </div>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <h4 style={{ color: 'white', marginBottom: '16px' }}>Soporte</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <a href="#" style={{ color: '#bfbfbf', textDecoration: 'none' }}>Centro de Ayuda</a>
            <a href="#" style={{ color: '#bfbfbf', textDecoration: 'none' }}>Contacto</a>
            <a href="#" style={{ color: '#bfbfbf', textDecoration: 'none' }}>FAQ</a>
            <a href="#" style={{ color: '#bfbfbf', textDecoration: 'none' }}>Términos de Uso</a>
          </div>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <h4 style={{ color: 'white', marginBottom: '16px' }}>Síguenos</h4>
          <Space size="middle">
            <FacebookOutlined style={{ fontSize: '20px', color: '#bfbfbf', cursor: 'pointer' }} />
            <TwitterOutlined style={{ fontSize: '20px', color: '#bfbfbf', cursor: 'pointer' }} />
            <InstagramOutlined style={{ fontSize: '20px', color: '#bfbfbf', cursor: 'pointer' }} />
            <LinkedinOutlined style={{ fontSize: '20px', color: '#bfbfbf', cursor: 'pointer' }} />
          </Space>
        </Col>
      </Row>
      <div style={{ 
        borderTop: '1px solid #434343', 
        marginTop: '32px', 
        paddingTop: '16px', 
        textAlign: 'center',
        color: '#bfbfbf',
        fontSize: '14px'
      }}>
        © 2025 Plataforma Educativa. Todos los derechos reservados.
      </div>
    </AntdFooter>
  );
};

export default Footer;