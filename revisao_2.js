"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Jogador {
    _id;
    _nome;
    _vida;
    _forcaAtaque;
    constructor(id, nome, vida, forcaAtaque) {
        if (vida < 0 || vida > 100)
            console.log("Erro: Pontos de vida devem estar entre 0 e 100");
        if (forcaAtaque < 0)
            console.log("Erro: Força de Ataque deve ser um número positivo");
        this._id = id;
        this._nome = nome;
        this._vida = vida;
        this._forcaAtaque = forcaAtaque;
    }
    get id() {
        return this._id;
    }
    get nome() {
        return this._nome;
    }
    get vida() {
        return this._vida;
    }
    get forcaAtaque() {
        return this._forcaAtaque;
    }
    set nome(novoNome) {
        if (novoNome == "") {
            console.log("Erro: novo nome não pode ser vazio");
        }
        this._nome = novoNome;
    }
    atacar(adversario) {
        console.log(`${this._nome} atacou ${adversario.nome}`);
        adversario.receberDano(this._forcaAtaque);
    }
    receberDano(valor) {
        if (valor <= 0)
            return;
        let subtracao = this._vida - valor;
        if (subtracao < 0) {
            this._vida = 0;
            console.log(`${this._nome} recebeu ${valor} pontos de dano.\n${this._nome} agora está com ${this._vida} pontos de vida`);
            return;
        }
        this._vida = subtracao;
        console.log(`${this._nome} recebeu ${valor} pontos de dano.\n${this._nome} agora está com ${this._vida} pontos de vida`);
    }
    estaVivo() {
        if (this._vida > 0)
            return true;
        return false;
    }
    recuperarVida(valor) {
        if (valor <= 0)
            return;
        let soma = this._vida + valor;
        if (soma > 100) {
            this._vida = 100;
            this._vida = soma;
            console.log(`${this._nome} curou ${valor} pontos de vida.\n${this._nome} agora está com ${this._vida} pontos de vida`);
            return;
        }
        this._vida = soma;
        console.log(`${this._nome} curou ${valor} pontos de vida.\n${this._nome} agora está com ${this._vida} pontos de vida`);
    }
}
class Guerreiro extends Jogador {
    _bonusAtaque;
    constructor(id, nome, vida, forcaAtaque, bonusAtaque) {
        super(id, nome, vida, forcaAtaque);
        if (bonusAtaque < 0) {
            console.log("Erro: Bônus de ataque tem de ser um número positivo");
        }
        this._bonusAtaque = bonusAtaque;
    }
    get bonusAtaque() {
        return this._bonusAtaque;
    }
    set bonusAtaque(novoBonus) {
        if (novoBonus < 0) {
            console.log("Erro: Bônus de ataque tem de ser um número positivo");
            return;
        }
        this._bonusAtaque = novoBonus;
    }
    atacar(adversario) {
        super.atacar(adversario);
        console.log(`O ataque deu mais ${this._bonusAtaque} de dano como bônus de ataque`);
        adversario.receberDano(this._bonusAtaque);
    }
}
class Mago extends Jogador {
    _mana;
    constructor(id, nome, vida, forcaAtaque, mana) {
        super(id, nome, vida, forcaAtaque);
        if (mana < 0 || mana > 100)
            throw new Error("Erro: Mana tem que ser um número entre ");
        this._mana = mana;
    }
    get mana() {
        return this._mana;
    }
    atacar(adversario) {
        super.atacar(adversario);
        if (this._mana >= 10) {
            console.log(`O ataque deu o dobro de dano em troca de 10 pontos de mana.\n${this.nome} agora está com ${this.vida} pontos de vida`);
            adversario.receberDano(this.forcaAtaque);
            this._mana = this._mana - 10;
        }
    }
    recuperaMana(valor) {
        let soma = this._mana + valor;
        if (valor < 0 || valor > 100)
            return;
        if (soma > 100)
            this._mana = 100;
        else
            this._mana = soma;
    }
}
class Jogo {
}
let jogador_0 = new Jogador(0, "Emperor of Manking", 100, 10);
let jogador_1 = new Guerreiro(1, "Angron", 90, 40, 10);
let jogador_2 = new Mago(2, "Magnus The Red", 60, 20, 100);
jogador_0.atacar(jogador_1);
jogador_1.atacar(jogador_0);
jogador_2.atacar(jogador_0);
jogador_0.recuperarVida(90);
//# sourceMappingURL=revisao_2.js.map