import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { adicionar, remover, editar } from './store/slices/contactSlice';
import * as S from './styles';

function App() {
  const [form, setForm] = useState({ id: '', nome: '', email: '', telefone: '' });
  const [editando, setEditando] = useState(false);
  
  const contatos = useSelector(state => state.contatos.items);
  const dispatch = useDispatch();

  // Máscara visual para o input e para a lista
  const mascaraTelefone = (valor) => {
    if (!valor) return "";
    return valor
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .replace(/(-\d{4})\d+?$/, '$1');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validação de Nome Completo
    const nomeLimpo = form.nome.trim();
    if (nomeLimpo.split(' ').length < 2) {
      alert("Por favor, digite seu nome completo (nome e sobrenome).");
      return;
    }

    // Validação de Telefone (apenas números para o Redux)
    const foneApenasNumeros = form.telefone.replace(/\D/g, '');
    if (foneApenasNumeros.length < 10 || foneApenasNumeros.length > 11) {
      alert("Por favor, insira um telefone válido com DDD.");
      return;
    }

    if (editando) {
      dispatch(editar({ ...form, nome: nomeLimpo, telefone: foneApenasNumeros }));
      setEditando(false);
    } else {
      dispatch(adicionar({ ...form, id: Date.now(), nome: nomeLimpo, telefone: foneApenasNumeros }));
    }

    // Reseta o formulário
    setForm({ id: '', nome: '', email: '', telefone: '' });
  };

  return (
    <S.Container>
      <h1>Agenda de Contatos</h1>
      <S.Form onSubmit={handleSubmit}>
        <S.Input 
          type="text"
          placeholder="Nome Completo" 
          value={form.nome} 
          onChange={e => setForm({...form, nome: e.target.value})} 
          required 
        />
        <S.Input 
          type="email"
          placeholder="E-mail (exemplo@email.com)" 
          value={form.email} 
          onChange={e => setForm({...form, email: e.target.value})} 
          required 
        />
        <S.Input 
          type="tel"
          placeholder="Telefone (DDD + Número)" 
          value={mascaraTelefone(form.telefone)} 
          onChange={e => setForm({...form, telefone: e.target.value})} 
          required 
        />
        <S.Botao type="submit">{editando ? 'Salvar Alteração' : 'Adicionar Contato'}</S.Botao>
      </S.Form>

      {contatos.length === 0 ? (
        <p>Nenhum contato cadastrado.</p>
      ) : (
        contatos.map(c => (
          <S.Card key={c.id}>
            <div>
              <strong>{c.nome}</strong>
              <span>📧 {c.email}</span>
              <span>📞 {mascaraTelefone(c.telefone)}</span>
            </div>
            <S.ContainerBotoes>
              <S.Botao onClick={() => { setForm(c); setEditando(true); }}>Editar</S.Botao>
              <S.Botao delete onClick={() => dispatch(remover(c.id))}>Excluir</S.Botao>
            </S.ContainerBotoes>
          </S.Card>
        ))
      )}
    </S.Container>
  );
}

export default App;