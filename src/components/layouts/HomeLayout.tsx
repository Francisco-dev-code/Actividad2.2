import { Layout } from 'antd';
import React from 'react';
// Importa tus componentes Molecule/Header y Footer aquí
import Header from '../molecules/Header.tsx';
import Footer from '../molecules/Footer.tsx';

const { Content } = Layout; 

// Define tus estilos (puedes mover esto a un archivo CSS/SCSS global)
const layoutStyle: React.CSSProperties = { minHeight: '100vh' };
const contentStyle: React.CSSProperties = { padding: '0 50px' };

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <Layout style={layoutStyle}>
      <Layout.Header>
          <Header /> 
      </Layout.Header>
      <Content style={contentStyle}>
        {children} {/* Aquí se renderiza el contenido de la ruta */}
      </Content>
      <Layout.Footer>
          <Footer />
      </Layout.Footer>
    </Layout>
  );
}