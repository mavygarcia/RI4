import { Telefone, Endereco, Cliente, Empresa } from './empresaModulo.js'

const empresa = new Empresa(
  "Capyvara Tecnologia LTDA",
  "Capyvara",
  "12.345.678/0001-90"
)

empresa.setEndereco(
  new Endereco("SP", "São José dos Campos", "Rua Principal", 10)
)

empresa.adicionarTelefone(new Telefone("12", "3333-4444"))
empresa.adicionarTelefone(new Telefone("12", "99999-9999"))


const c1 = new Cliente("Michele Rosa", "111.111.111-11")
c1.setEndereco(new Endereco("RJ", "Rio de Janeiro", "Rua Santa Rosa", 100))
c1.adicionarTelefone(new Telefone("21", "98888-1111"))
c1.adicionarTelefone(new Telefone("21", "97777-1111"))


const c2 = new Cliente("Rafael Matesco", "222.222.222-22")
c2.setEndereco(new Endereco("RJ", "Niterói", "Rua São José", 200))
c2.adicionarTelefone(new Telefone("21", "98888-2222"))
c2.adicionarTelefone(new Telefone("21", "97777-2222"))


const c3 = new Cliente("Mavy Garcia", "333.333.333-33")
c3.setEndereco(new Endereco("SP", "Capyvara", "Rua das Capivaras", 300))
c3.adicionarTelefone(new Telefone("12", "98888-3333"))
c3.adicionarTelefone(new Telefone("12", "97777-3333"))


const c4 = new Cliente("Maria Vitori Lemos", "444.444.444-44")
c4.setEndereco(new Endereco("SP", "Capy", "Rua Central", 400))
c4.adicionarTelefone(new Telefone("12", "98888-4444"))
c4.adicionarTelefone(new Telefone("12", "97777-4444"))


const c5 = new Cliente("João Pedro Silva", "555.555.555-55")
c5.setEndereco(new Endereco("SP", "São José dos Campos", "Rua Tecnológica", 500))
c5.adicionarTelefone(new Telefone("12", "98888-5555"))
c5.adicionarTelefone(new Telefone("12", "97777-5555"))


empresa.adicionarCliente(c1)
empresa.adicionarCliente(c2)
empresa.adicionarCliente(c3)
empresa.adicionarCliente(c4)
empresa.adicionarCliente(c5)


console.log(empresa.detalhe())