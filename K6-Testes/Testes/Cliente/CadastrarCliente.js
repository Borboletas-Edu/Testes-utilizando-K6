import { cadastrar_cliente } from "../../Funcoes/Customers.js"
import { faker } from '@faker-js/faker';
const url = "http://localhost:3000/usuarios"

//Cadastrar um cliente
export default function () {
    cadastrar_cliente(url, faker.person.firstName(), faker.internet.email() ,faker.internet.password(), "false")

}

