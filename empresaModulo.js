export class Telefone {
  constructor(ddd, numero) {
    this.ddd = ddd
    this.numero = numero
  }

  get dddUpperCase() {
    return this.ddd.toUpperCase()
  }

  get dddLowerCase() {
    return this.ddd.toLowerCase()
  }

  get numeroUpperCase() {
    return this.numero.toUpperCase()
  }

  get numeroLowerCase() {
    return this.numero.toLowerCase()
  }

  toString() {
    return `(${this.ddd}) ${this.numero}`
  }
}

export class Endereco {
  constructor(estado, cidade, rua, numero) {
    this.estado = estado
    this.cidade = cidade
    this.rua = rua
    this.numero = numero
  }

  get estadoUpperCase() {
    return this.estado.toUpperCase()
  }

  get estadoLowerCase() {
    return this.estado.toLowerCase()
  }

  get cidadeUpperCase() {
    return this.cidade.toUpperCase()
  }

  get cidadeLowerCase() {
    return this.cidade.toLowerCase()
  }

  get ruaUpperCase() {
    return this.rua.toUpperCase()
  }

  get ruaLowerCase() {
    return this.rua.toLowerCase()
  }

  toString() {
    return `${this.rua}, ${this.numero} - ${this.cidade}/${this.estado}`
  }
}

export class Cliente {
  #cpf

  constructor(nome, cpf) {
    this.nome = nome
    this.#cpf = cpf
    this.endereco = null
    this.telefones = new Set()
  }

  get cpf() {
    return this.#cpf
  }

  setEndereco(endereco) {
    this.endereco = endereco
  }

  adicionarTelefone(telefone) {
    this.telefones.add(telefone)
  }

  get nomeUpperCase() {
    return this.nome.toUpperCase()
  }

  get nomeLowerCase() {
    return this.nome.toLowerCase()
  }

  detalhe() {
    let texto = `Nome: ${this.nome}\n`
    texto += `Endereço: ${this.endereco}\n`
    texto += `Telefones:\n`

    this.telefones.forEach(t => {
      texto += `   ${t}\n`
    })

    return texto
  }
}

export class Empresa {
  #cnpj

  constructor(razaoSocial, nomeFantasia, cnpj) {
    this.razaoSocial = razaoSocial
    this.nomeFantasia = nomeFantasia
    this.#cnpj = cnpj
    this.endereco = null
    this.telefones = new Set()
    this.clientes = new Set()
  }

  get cnpj() {
    return this.#cnpj
  }

  setEndereco(endereco) {
    this.endereco = endereco
  }

  adicionarTelefone(telefone) {
    this.telefones.add(telefone)
  }

  adicionarCliente(cliente) {
    this.clientes.add(cliente)
  }

  detalhe() {
    let texto = `Razão Social: ${this.razaoSocial}\n`
    texto += `Nome Fantasia: ${this.nomeFantasia}\n`
    texto += `CNPJ: ${this.#cnpj}\n`
    texto += `Endereço: ${this.endereco}\n`

    texto += `\nTelefones:\n`
    this.telefones.forEach(t => {
      texto += `   ${t}\n`
    })

    texto += `\nClientes:\n`

    this.clientes.forEach(c => {
      texto += `\n${c.detalhe()}`
    })

    return texto
  }
}