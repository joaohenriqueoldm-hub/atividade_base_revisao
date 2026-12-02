class Jogador {
    private _id : number;
    private _nome : string;
    private _vida : number;
    private _forcaAtaque : number;

    constructor (id : number, nome : string, vida : number, forcaAtaque : number) {
        if (vida < 0 || vida > 100) console.log("Erro: Pontos de vida devem estar entre 0 e 100");
        if (forcaAtaque < 0) console.log("Erro: Força de Ataque deve ser um número positivo");
        this._id = id;
        this._nome = nome;
        this._vida = vida;
        this._forcaAtaque = forcaAtaque;
    }

    public get id() {
        return this._id;
    }

    public get nome() {
        return this._nome;
    }

    public get vida() {
        return this._vida;
    }

    public get forcaAtaque() {
        return this._forcaAtaque;
    }

    public set nome(novoNome : string) {
        if (novoNome == "") {
            console.log("Erro: novo nome não pode ser vazio");
        }
        this._nome = novoNome;
    }

    public atacar(adversario : Jogador) : void {
        console.log(`${this._nome} atacou ${adversario.nome}`);
        adversario.receberDano(this._forcaAtaque);
    }

    public receberDano(valor : number) : void  {
        if (valor <= 0) return;
        let subtracao = this._vida - valor; 
        if (subtracao < 0) {
            this._vida = 0;
            console.log(`${this._nome} recebeu ${valor} pontos de dano.\n${this._nome} agora está com ${this._vida} pontos de vida`)
            return;
        }
        this._vida = subtracao;
        console.log(`${this._nome} recebeu ${valor} pontos de dano.\n${this._nome} agora está com ${this._vida} pontos de vida`)
    }

    public estaVivo() : boolean {
        if (this._vida > 0) return true;
        return false;
    }

    public recuperarVida(valor : number) : void {
        if (valor <= 0) return;
        let soma = this._vida + valor; 
        if (soma > 100) {
            this._vida = 100;
            this._vida = soma;
            console.log(`${this._nome} curou ${valor} pontos de vida.\n${this._nome} agora está com ${this._vida} pontos de vida`)
            return;
        }
        this._vida = soma;
        console.log(`${this._nome} curou ${valor} pontos de vida.\n${this._nome} agora está com ${this._vida} pontos de vida`)
    }

}

class Guerreiro extends Jogador {
    private _bonusAtaque : number;
    constructor (id: number, nome: string, vida: number, forcaAtaque: number, bonusAtaque: number) {
        super(id,nome,vida,forcaAtaque);
        if (bonusAtaque < 0) {
            console.log("Erro: Bônus de ataque tem de ser um número positivo");
        }
        this._bonusAtaque = bonusAtaque;
    }

    public get bonusAtaque() : number {
        return this._bonusAtaque;
    }

    public set bonusAtaque(novoBonus : number) {
        if (novoBonus < 0) {
        console.log("Erro: Bônus de ataque tem de ser um número positivo");
        return;
        }
        this._bonusAtaque = novoBonus;
    }

    public atacar(adversario : Jogador) {
        super.atacar(adversario);
        console.log(`O ataque deu mais ${this._bonusAtaque} de dano como bônus de ataque`);
        adversario.receberDano(this._bonusAtaque);
    }
}

class Mago extends Jogador {
    private _mana : number;

    constructor(id: number, nome: string, vida: number, forcaAtaque: number, mana: number) {
        super(id,nome,vida,forcaAtaque);
        if (mana < 0 || mana > 100) throw new Error("Erro: Mana tem que ser um número entre 0 e 100");
        this._mana = mana;
    }

    public get mana() {
        return this._mana;
    }

    public atacar(adversario : Jogador) : void {
        super.atacar(adversario);
        if (this._mana >= 10) {
            console.log(`O ataque deu o dobro de dano em troca de 10 pontos de mana.\n${adversario.nome} agora está com ${adversario.vida} pontos de vida`);
            adversario.receberDano(this.forcaAtaque);
            this._mana = this._mana - 10;
        }
    }

    public recuperarMana(valor: number) : void {
        let soma = this._mana + valor;
        if (valor < 0 || valor > 100) return;
        if (soma > 100) this._mana = 100;
        else {
            this._mana = soma;
            console.log(`${this.nome} recuperou ${this._mana} de pontos de mana`)}
    }
}

class Jogo {
    private _jogadores: Jogador[];

    constructor() {
        this._jogadores = [];
    }

    public incluir(jogador: Jogador): boolean {
        for (let i = 0; i < this._jogadores.length; i++) {
            if (jogador.id == this._jogadores[i]!.id) {
                console.log("Já existe um jogador com esse ID")
                return false
            }
        }
        this._jogadores.push(jogador);
        return true;
    }

    public consultar(id: number) {
        for (let i : number = 0; i < this._jogadores.length; i++) {
            if (id == this._jogadores[i]!.id) {
                return this._jogadores[i];
            }
        }
        return null;
    }

    public excluir(id: number): boolean {
        for (let i : number = 0; i < this._jogadores.length; i++) {
            if (id == this._jogadores[i]!.id) {
                this._jogadores.splice(i,1);
                return true;
            }
        }
        return false;
    }

    public batalhar(idAtacante: number, idAdversario: number): void {
        let atacante = this._jogadores.find(j => j.id === idAtacante);
        let adversario = this._jogadores.find(j => j.id === idAdversario);

        if (atacante === undefined || adversario === undefined) {
            console.log("Um ou ambos os jogadores não foram encontrados!");
            return
        }

        if (idAtacante === idAdversario) {
            console.log("Um jogador não pode atacar a si mesmo!");
            return
        }

        if (!atacante.estaVivo() || !adversario.estaVivo()){
            console.log("Os dois jogadores precisam estar vivos!");
            return
    }

    atacante.atacar(adversario);
    }

    public contarJogadoresVivos() : number {
        let contador : number = 0;
        for (let i : number = 0; i < this._jogadores.length; i++) {
            if (this._jogadores[i]!.vida > 0) {
                contador += 1;
            }
        }
        return contador;
    }

    public listarJogadoresVivos(): Jogador[] {
        let jogadores_vivos : Jogador[] = [];
        for (let i : number = 0; i < this._jogadores.length; i++) {
            if (this._jogadores[i]!.vida > 0) {
                jogadores_vivos.push(this._jogadores[i]!);
            }
        }
        return jogadores_vivos;
    }

    public recuperarMana(id: number, valor: number): void {
        let jogador = this._jogadores.find(j => j.id === id);

        if (jogador === undefined) {
            throw new Error("Jogador não encontrado!");
        }

        if (jogador instanceof Mago) {
            jogador.recuperarMana(valor);
        }

        else console.log("Esse jogador não é um mago");
    }

    public consultarMaisForte() {
        let lista: Jogador[] = this.listarJogadoresVivos();

        if (lista.length === 0) {
            return null;
        }

        let maisForte: Jogador = lista[0]!;

        for (let j of lista) {
            if (j.forcaAtaque > maisForte.forcaAtaque) {
                maisForte = j;
            }
        }

        return maisForte;
    }
}

// Testes 

let jogo = new Jogo();

let artur = new Jogador(1,"Arthur",100,15);
let thor = new Guerreiro(2,"Thor",100,20,10);
let merlin = new Mago(3,"Merlin",100,15,20);
let outro = new Jogador(2,"biridin",20,20);
jogo.incluir(artur);
jogo.incluir(thor);
jogo.incluir(merlin);
jogo.batalhar(1,2);
jogo.batalhar(2,3);
jogo.batalhar(3,1);
jogo.batalhar(3,1);
jogo.batalhar(3,1);
jogo.batalhar(2,1);
jogo.batalhar(1,2);
console.log(`${jogo.contarJogadoresVivos()} jogadores vivos`);
let lista : Jogador[] = jogo.listarJogadoresVivos();
console.log("Jogadores Vivos:");
for (let j of lista) {
    console.log(`${j.nome}`);
}
jogo.recuperarMana(3, 30);
let maisForte = jogo.consultarMaisForte();
console.log("Jogador mais forte: ", maisForte!.nome);
jogo.incluir(outro);
jogo.recuperarMana(2, 30);

// Questões Conceituais

// 1. Por que não foi necessário declarar novamente os atributos _id, _nome, _vida e _forcaAtaque nas classes Guerreiro e Mago?
// Porque as classes Guerreiro e Mago herdam da classe Jogador por meio de extends. 
// Assim, elas já possuem os atributos herdados, não sendo necessário declará-los novamente.
// 2. A classe Guerreiro pode acessar diretamente o atributo _forcaAtaque da superclasse? Justifique.
// Não. O atributo _forcaAtaque foi declarado como private na classe Jogador, 
// portanto só pode ser acessado diretamente dentro da própria classe. 
// Para acessá-lo nas subclasses, utilizamos o método getter this.forcaAtaque.
// 3. Qual a diferença entre acessar this._forcaAtaque e this.forcaAtaque?
// this._forcaAtaque acessa diretamente o atributo privado, 
// enquanto this.forcaAtaque acessa a propriedade por meio do getter definido na classe Jogador.
// 4. Por que não foi implementado um método set para a propriedade vida?
// Porque a vida é controlada por métodos específicos, como receberDano() e recuperarVida(). 
// Isso evita alterações diretas e permite manter as regras do jogo, 
// como impedir que a vida seja menor que zero ou maior que 100.
// 5. Qual a finalidade da palavra reservada super() nos construtores das subclasses?
// A palavra super() chama o construtor da superclasse (Jogador), permitindo inicializar os atributos herdados,
// como ID, nome, vida e força de ataque.
// 6. Qual a diferença entre utilizar super() e super.atacar()?
// super() chama o construtor da classe pai, sendo utilizado no construtor da subclasse.
// Já super.atacar() chama o método atacar() da classe pai, permitindo reutilizar seu comportamento dentro do método sobrescrito da subclasse.
// 7. Por que foi possível armazenar objetos das três classes em um único array do tipo Jogador[]?
// Porque Guerreiro e Mago são subclasses de Jogador. Assim, todos são considerados objetos do tipo Jogador, 
// permitindo armazená-los no mesmo array por meio do polimorfismo.
// 8. Onde ocorre a sobrescrita de métodos no exercício?
// Ocorre nas classes Guerreiro e Mago, que implementam suas próprias versões do método atacar(), 
// substituindo o comportamento herdado da classe Jogador.
// 9. Por que foi necessário utilizar instanceof no método recuperarMana(), mas não no método batalhar()?
// Porque o método recuperarMana() é exclusivo da classe Mago, então é necessário verificar se o jogador 
// é realmente um objeto dessa classe utilizando instanceof. Já no método batalhar(), 
// todas as classes possuem o método atacar(), herdado ou sobrescrito. 
// Assim, basta chamar atacante.atacar(adversario), e o polimorfismo executa automaticamente a versão correspondente à classe do objeto.
// 10. O que precisaria ser alterado na classe Jogo caso fosse criada uma nova subclasse chamada Arqueiro, que também sobrescrevesse atacar()?
// Seria necessário apenas criar a classe Arqueiro herdando de Jogador e sobrescrevendo o método atacar(). 
// A classe Jogo não precisaria ser modificada, pois seu array Jogador[] já aceita objetos de subclasses, 
// e o método batalhar() continuaria funcionando normalmente por meio do polimorfismo.