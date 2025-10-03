import React from 'react';
import { Card, Row, Col, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import Button from '../atoms/Button';

const { Title, Paragraph } = Typography;

const MainBanner: React.FC = () => {
  const navigate = useNavigate();

  const bannerStyle: React.CSSProperties = {
    backgroundImage: 'url("/src/assets/bg_main_card.png")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '400px',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '12px',
    overflow: 'hidden'
  };

  const overlayStyle: React.CSSProperties = {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    width: '100%',
    padding: '60px 40px',
    color: 'white'
  };

  return (
    <div style={{ margin: '40px 0' }}>
      <Card style={bannerStyle} bordered={false}>
        <div style={overlayStyle}>
          <Row justify="center">
            <Col xs={24} lg={16} style={{ textAlign: 'center' }}>
              <Title level={1} style={{ color: 'white', fontSize: '3rem', marginBottom: '24px' }}>
                Aprende sin límites con nuestra plataforma
              </Title>
              <Paragraph style={{ 
                color: 'white', 
                fontSize: '1.2rem', 
                marginBottom: '32px',
                opacity: 0.9
              }}>
                Descubre miles de cursos online de alta calidad. Desarrolla nuevas habilidades 
                y avanza en tu carrera profesional con instructores expertos.
              </Paragraph>
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button 
                  type="primary" 
                  size="large"
                  style={{ 
                    height: '50px', 
                    padding: '0 32px',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}
                  onClick={() => navigate('/courses')}
                >
                  Explorar Cursos
                </Button>
                <Button 
                  variant="white"
                  size="large"
                  style={{ 
                    height: '50px', 
                    padding: '0 32px',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}
                  onClick={() => navigate('/about')}
                >
                  Conocer Más
                </Button>
              </div>
            </Col>
          </Row>
        </div>
      </Card>
    </div>
  );
};

export default MainBanner;