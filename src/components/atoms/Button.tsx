import { Button as AntdButton, type ButtonProps } from 'antd';
import React from 'react';

// Define las propiedades personalizadas para incluir la variante de color
interface CustomButtonProps extends Omit<ButtonProps, 'variant'> {
  variant?: 'default' | 'white'; // 'default' usa el color principal de antd
}

const Button: React.FC<CustomButtonProps> = ({ variant, children, ...props }) => {
  let style: React.CSSProperties = {};
  
  // Lógica para la variante 'white'
  if (variant === 'white') {
    style = { 
        backgroundColor: 'white', 
        color: 'black', 
        borderColor: 'black',
        // Opcional: añadir un borde para contraste
        border: '1px solid #d9d9d9' 
    };
  }

  return (
    <AntdButton style={style} {...props}>
      {children}
    </AntdButton>
  );
};

export default Button;