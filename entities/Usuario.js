export class Usuario {
  constructor({ email, tipo, telefone, nome }) {
    this.email = email;
    this.tipo = tipo;
    this.telefone = telefone;
    this.nome = nome;
  }
}

// a senha fica fora da classe para garantir que ela nunca seja colocada dentro do token jwt