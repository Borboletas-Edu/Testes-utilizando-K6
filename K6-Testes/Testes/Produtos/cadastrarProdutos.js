import { cadastrar_produto } from "../../Funcoes/produtcs"; 
import { faker } from "@faker-js/faker";
const url = 'http://localhost:3000/produtos'

export default function () {
    cadastrar_produto(url, `${faker.commerce.product()} - ${faker.number.int({ min: 1, max: 100000 })}`, '150', 'produto de teste', 10)
}