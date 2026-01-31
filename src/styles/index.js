import styled from 'styled-components';

export const Container = styled.div`
  max-width: 800px; 
  margin: 60px auto; 
  padding: 0 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
`;

export const Form = styled.form`
  display: flex; 
  gap: 15px; 
  margin-bottom: 40px; 
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const Input = styled.input`
  padding: 12px 15px; 
  border: 1px solid #e1e1e1; 
  border-radius: 6px; 
  flex: 1;
  font-size: 14px;
  outline: none;
  
  &:focus {
    border-color: #4CAF50;
  }
`;

export const Card = styled.div`
  background: #ffffff; 
  padding: 25px; /* Aumentado para dar mais respiro */
  border-radius: 12px; 
  margin-bottom: 20px; 
  display: flex; 
  justify-content: space-between; 
  align-items: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  border-left: 5px solid #4CAF50; /* Detalhe visual lateral */

  div:first-child {
    display: flex;
    flex-direction: column;
    gap: 8px; /* Espaço entre o nome e os dados */
  }

  strong {
    font-size: 18px;
    color: #2c3e50;
  }

  span {
    font-size: 14px;
    color: #7f8c8d; /* Cor cinza para o e-mail e tel não brigarem com o nome */
  }
`;

export const ContainerBotoes = styled.div`
  display: flex;
  gap: 12px;
`;

export const Botao = styled.button`
  padding: 10px 20px; 
  cursor: pointer; 
  border: none; 
  border-radius: 6px; 
  font-weight: 600;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background-color: ${props => props.delete ? '#ff4757' : '#2ed573'}; 
  color: white;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.1);
  }
`;