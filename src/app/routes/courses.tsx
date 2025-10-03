import React from 'react';
import { Card, Row, Col, Typography, Input, Button, Rate, Select, Pagination } from 'antd';
import { SearchOutlined, FilterOutlined, ClockCircleOutlined, BookOutlined, UserOutlined } from '@ant-design/icons';
import HomeLayout from '../../components/layouts/HomeLayout';

const { Title, Paragraph, Text } = Typography;
const { Meta } = Card;
const { Option } = Select;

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
  category: string;
  level: string;
}

const Courses: React.FC = () => {
  const allCourses: Course[] = [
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
      description: "Aprende a desarrollar aplicaciones web completas desde cero con tecnologías modernas.",
      category: "Programación",
      level: "Intermedio"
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
      description: "Domina las herramientas y metodologías para crear experiencias de usuario excepcionales.",
      category: "Diseño",
      level: "Principiante"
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
      description: "Estrategias modernas de marketing digital para hacer crecer tu negocio online.",
      category: "Marketing",
      level: "Avanzado"
    },
    {
      id: 4,
      title: "Python para Data Science",
      instructor: "Luis Martín",
      rating: 4.6,
      students: 1540,
      duration: "14 semanas",
      lessons: 52,
      price: "$120",
      image: "/src/assets/bg_card_1.png",
      description: "Aprende Python y análisis de datos para convertirte en Data Scientist.",
      category: "Programación",
      level: "Intermedio"
    },
    {
      id: 5,
      title: "Fotografía Digital Profesional",
      instructor: "Elena Sánchez",
      rating: 4.8,
      students: 756,
      duration: "6 semanas",
      lessons: 24,
      price: "$65",
      image: "/src/assets/bg_card_2.png",
      description: "Domina la fotografía digital desde composición hasta edición profesional.",
      category: "Arte",
      level: "Principiante"
    },
    {
      id: 6,
      title: "Gestión de Proyectos Ágiles",
      instructor: "Roberto Fernández",
      rating: 4.5,
      students: 920,
      duration: "8 semanas",
      lessons: 30,
      price: "$75",
      image: "/src/assets/bg_card_3.png",
      description: "Metodologías ágiles para gestión eficiente de proyectos.",
      category: "Negocios",
      level: "Intermedio"
    }
  ];

  return (
    <HomeLayout>
      <div style={{ padding: '40px 0' }}>
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Title level={1}>Todos los Cursos</Title>
          <Paragraph style={{ fontSize: '16px', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
            Explora nuestra amplia selección de cursos diseñados para ayudarte a alcanzar tus objetivos profesionales.
          </Paragraph>
        </div>

        {/* Search and Filter Section */}
        <div style={{ 
          background: 'white', 
          padding: '24px', 
          borderRadius: '12px', 
          marginBottom: '40px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} md={12}>
              <Input
                size="large"
                placeholder="Buscar cursos..."
                prefix={<SearchOutlined />}
                style={{ borderRadius: '8px' }}
              />
            </Col>
            <Col xs={12} md={4}>
              <Select
                size="large"
                placeholder="Categoría"
                style={{ width: '100%' }}
                suffixIcon={<FilterOutlined />}
              >
                <Option value="">Todas</Option>
                <Option value="programacion">Programación</Option>
                <Option value="diseno">Diseño</Option>
                <Option value="marketing">Marketing</Option>
                <Option value="negocios">Negocios</Option>
                <Option value="arte">Arte</Option>
              </Select>
            </Col>
            <Col xs={12} md={4}>
              <Select
                size="large"
                placeholder="Nivel"
                style={{ width: '100%' }}
              >
                <Option value="">Todos</Option>
                <Option value="principiante">Principiante</Option>
                <Option value="intermedio">Intermedio</Option>
                <Option value="avanzado">Avanzado</Option>
              </Select>
            </Col>
            <Col xs={24} md={4}>
              <Button 
                type="primary" 
                size="large" 
                style={{ width: '100%' }}
              >
                Buscar
              </Button>
            </Col>
          </Row>
        </div>

        {/* Courses Grid */}
        <Row gutter={[24, 24]}>
          {allCourses.map((course) => (
            <Col key={course.id} xs={24} sm={12} lg={8}>
              <Card
                hoverable
                style={{ 
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease',
                  height: '100%'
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
                      left: '16px',
                      backgroundColor: '#1890ff',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px'
                    }}>
                      {course.level}
                    </div>
                    <div style={{
                      position: 'absolute',
                      top: '16px',
                      right: '16px',
                      backgroundColor: '#52c41a',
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
                        <Text style={{ fontSize: '14px', color: '#666' }}>
                          <UserOutlined style={{ marginRight: '4px' }} />
                          {course.instructor}
                        </Text>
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

        {/* Pagination */}
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Pagination 
            defaultCurrent={1} 
            total={50} 
            pageSize={6}
            showSizeChanger={false}
            showQuickJumper
          />
        </div>
      </div>
    </HomeLayout>
  );
};

export default Courses;