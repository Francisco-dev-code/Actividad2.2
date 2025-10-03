import React from 'react';
import { Typography, Row, Col, Card, Timeline, Button } from 'antd';
import { TeamOutlined, TrophyOutlined, BookOutlined, GlobalOutlined } from '@ant-design/icons';
import HomeLayout from '../../components/layouts/HomeLayout';

const { Title, Paragraph } = Typography;

const About: React.FC = () => {
  const stats = [
    {
      icon: <TeamOutlined style={{ fontSize: '48px', color: '#1890ff' }} />,
      number: '50,000+',
      label: 'Estudiantes'
    },
    {
      icon: <BookOutlined style={{ fontSize: '48px', color: '#52c41a' }} />,
      number: '500+',
      label: 'Cursos'
    },
    {
      icon: <TrophyOutlined style={{ fontSize: '48px', color: '#faad14' }} />,
      number: '100+',
      label: 'Instructores'
    },
    {
      icon: <GlobalOutlined style={{ fontSize: '48px', color: '#722ed1' }} />,
      number: '20+',
      label: 'Países'
    }
  ];

  const timeline = [
    {
      color: '#1890ff',
      children: (
        <div>
          <Title level={4}>2020 - Fundación</Title>
          <Paragraph>Comenzamos con la visión de democratizar la educación online de calidad.</Paragraph>
        </div>
      )
    },
    {
      color: '#52c41a',
      children: (
        <div>
          <Title level={4}>2021 - Primeros 1,000 estudiantes</Title>
          <Paragraph>Alcanzamos nuestro primer hito importante con estudiantes de toda Latinoamérica.</Paragraph>
        </div>
      )
    },
    {
      color: '#faad14',
      children: (
        <div>
          <Title level={4}>2022 - Expansión internacional</Title>
          <Paragraph>Expandimos nuestros servicios a más de 15 países en América Latina.</Paragraph>
        </div>
      )
    },
    {
      color: '#722ed1',
      children: (
        <div>
          <Title level={4}>2023 - Certificaciones oficiales</Title>
          <Paragraph>Lanzamos nuestro programa de certificaciones reconocidas por la industria.</Paragraph>
        </div>
      )
    },
    {
      color: '#eb2f96',
      children: (
        <div>
          <Title level={4}>2024 - 50,000 estudiantes</Title>
          <Paragraph>Celebramos alcanzar los 50,000 estudiantes y 500 cursos disponibles.</Paragraph>
        </div>
      )
    }
  ];

  return (
    <HomeLayout>
      <div style={{ padding: '60px 0' }}>
        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <Title level={1} style={{ fontSize: '3rem', marginBottom: '24px' }}>
            Sobre Nosotros
          </Title>
          <Paragraph style={{ 
            fontSize: '18px', 
            color: '#666', 
            maxWidth: '800px', 
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Somos una plataforma educativa comprometida con transformar vidas a través del aprendizaje online. 
            Nuestra misión es hacer que la educación de calidad sea accesible para todos, en cualquier lugar del mundo.
          </Paragraph>
        </div>

        {/* Stats Section */}
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '60px 0',
          marginBottom: '80px',
          borderRadius: '20px'
        }}>
          <Row gutter={[32, 32]} justify="center">
            {stats.map((stat, index) => (
              <Col key={index} xs={12} md={6} style={{ textAlign: 'center' }}>
                <div style={{ color: 'white' }}>
                  {stat.icon}
                  <Title level={2} style={{ color: 'white', margin: '16px 0 8px' }}>
                    {stat.number}
                  </Title>
                  <Paragraph style={{ color: 'rgba(255,255,255,0.9)', fontSize: '16px', margin: 0 }}>
                    {stat.label}
                  </Paragraph>
                </div>
              </Col>
            ))}
          </Row>
        </div>

        {/* Mission & Vision */}
        <Row gutter={[40, 40]} style={{ marginBottom: '80px' }}>
          <Col xs={24} md={12}>
            <Card 
              style={{ 
                height: '100%',
                borderRadius: '16px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
              }}
            >
              <Title level={3} style={{ color: '#1890ff', marginBottom: '20px' }}>
                Nuestra Misión
              </Title>
              <Paragraph style={{ fontSize: '16px', lineHeight: 1.7, color: '#666' }}>
                Democratizar el acceso a la educación de calidad, proporcionando herramientas de aprendizaje 
                innovadoras que permitan a las personas desarrollar sus habilidades y alcanzar sus objetivos 
                profesionales, sin importar su ubicación geográfica o situación socioeconómica.
              </Paragraph>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card 
              style={{ 
                height: '100%',
                borderRadius: '16px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
              }}
            >
              <Title level={3} style={{ color: '#52c41a', marginBottom: '20px' }}>
                Nuestra Visión
              </Title>
              <Paragraph style={{ fontSize: '16px', lineHeight: 1.7, color: '#666' }}>
                Ser la plataforma educativa líder en América Latina, reconocida por la excelencia de nuestros 
                contenidos, la innovación en metodologías de enseñanza y el impacto positivo en la vida 
                profesional de nuestros estudiantes.
              </Paragraph>
            </Card>
          </Col>
        </Row>

        {/* Timeline */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <Title level={2}>Nuestra Historia</Title>
          <Paragraph style={{ fontSize: '16px', color: '#666', maxWidth: '600px', margin: '0 auto 40px' }}>
            Conoce los hitos más importantes en nuestro camino hacia la excelencia educativa.
          </Paragraph>
        </div>

        <Row justify="center">
          <Col xs={24} lg={16}>
            <Timeline mode="left" items={timeline} />
          </Col>
        </Row>

        {/* Call to Action */}
        <div style={{ 
          textAlign: 'center', 
          marginTop: '80px',
          padding: '60px 40px',
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          borderRadius: '20px',
          color: 'white'
        }}>
          <Title level={2} style={{ color: 'white', marginBottom: '24px' }}>
            ¿Listo para comenzar tu viaje de aprendizaje?
          </Title>
          <Paragraph style={{ 
            fontSize: '18px', 
            color: 'rgba(255,255,255,0.9)', 
            marginBottom: '32px',
            maxWidth: '600px',
            margin: '0 auto 32px'
          }}>
            Únete a miles de estudiantes que ya están transformando sus carreras con nuestros cursos.
          </Paragraph>
          <Button 
            size="large" 
            style={{ 
              height: '50px',
              padding: '0 40px',
              fontSize: '16px',
              fontWeight: 'bold',
              backgroundColor: 'white',
              color: '#f5576c',
              border: 'none'
            }}
          >
            Explorar Cursos
          </Button>
        </div>
      </div>
    </HomeLayout>
  );
};

export default About;