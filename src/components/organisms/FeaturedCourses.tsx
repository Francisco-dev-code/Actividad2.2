import React from 'react';
import { Card, Row, Col, Typography, Rate, Avatar } from 'antd';
import { UserOutlined, ClockCircleOutlined, BookOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;
const { Meta } = Card;

interface Course {
  id: number;
  title: string;
  instructor: string;
  rating: number;
  students: number;
  duration: string;
  lessons: number;
  price: string;
  image: string;
  description: string;
}

const FeaturedCourses: React.FC = () => {
  const courses: Course[] = [
    {
      id: 1,
      title: "Desarrollo Web Full Stack",
      instructor: "María González",
      rating: 4.8,
      students: 1250,
      duration: "12 semanas",
      lessons: 45,
      price: "$99",
      image: "/src/assets/bg_card_1.png",
      description: "Aprende a desarrollar aplicaciones web completas desde cero con tecnologías modernas."
    },
    {
      id: 2,
      title: "Diseño UX/UI Profesional",
      instructor: "Carlos Ruiz",
      rating: 4.9,
      students: 890,
      duration: "8 semanas",
      lessons: 32,
      price: "$79",
      image: "/src/assets/bg_card_2.png",
      description: "Domina las herramientas y metodologías para crear experiencias de usuario excepcionales."
    },
    {
      id: 3,
      title: "Marketing Digital Avanzado",
      instructor: "Ana López",
      rating: 4.7,
      students: 2100,
      duration: "10 semanas",
      lessons: 38,
      price: "$89",
      image: "/src/assets/bg_card_3.png",
      description: "Estrategias modernas de marketing digital para hacer crecer tu negocio online."
    }
  ];

  return (
    <div style={{ margin: '60px 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <Title level={2} style={{ marginBottom: '16px' }}>
          Cursos Destacados
        </Title>
        <Paragraph style={{ fontSize: '16px', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
          Descubre nuestros cursos más populares, diseñados por expertos para ayudarte a alcanzar tus objetivos profesionales.
        </Paragraph>
      </div>
      
      <Row gutter={[24, 24]} justify="center">
        {courses.map((course) => (
          <Col key={course.id} xs={24} sm={12} lg={8}>
            <Card
              hoverable
              style={{ 
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease'
              }}
              cover={
                <div style={{ 
                  height: '200px',
                  backgroundImage: `url(${course.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  position: 'relative'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    backgroundColor: '#1890ff',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '16px',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}>
                    {course.price}
                  </div>
                </div>
              }
            >
              <Meta
                title={
                  <Title level={4} style={{ marginBottom: '8px', lineHeight: 1.3 }}>
                    {course.title}
                  </Title>
                }
                description={
                  <div>
                    <Paragraph style={{ 
                      color: '#666', 
                      marginBottom: '16px',
                      fontSize: '14px',
                      lineHeight: 1.4
                    }}>
                      {course.description}
                    </Paragraph>
                    
                    <div style={{ marginBottom: '12px' }}>
                      <Avatar size="small" icon={<UserOutlined />} style={{ marginRight: '8px' }} />
                      <Text style={{ fontSize: '14px', color: '#666' }}>{course.instructor}</Text>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                      <Rate disabled defaultValue={course.rating} style={{ fontSize: '14px' }} />
                      <Text style={{ marginLeft: '8px', fontSize: '14px', color: '#666' }}>
                        {course.rating} ({course.students} estudiantes)
                      </Text>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <ClockCircleOutlined style={{ color: '#666', marginRight: '4px' }} />
                        <Text style={{ fontSize: '12px', color: '#666' }}>{course.duration}</Text>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <BookOutlined style={{ color: '#666', marginRight: '4px' }} />
                        <Text style={{ fontSize: '12px', color: '#666' }}>{course.lessons} lecciones</Text>
                      </div>
                    </div>
                  </div>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default FeaturedCourses;