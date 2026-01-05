import { atualizar_cliente } from "../../Funcoes/Customers.js"
import { faker } from '@faker-js/faker';
const url = "http://localhost:3000/usuarios"

export default function() {
    atualizar_cliente(url, '{zzxzVVao7DzzuBgn}', faker.person.firstName(), faker.internet.email() )
}
