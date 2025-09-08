class AbrigoAnimais {
  //O construtuor da classe vai definir atributos e inicializar os valores da classe
  constructor() {
    this.animais = {
      Rex:   { especie: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi:  { especie: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo:  { especie: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero:  { especie: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola:  { especie: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe:  { especie: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco:  { especie: "jabuti", brinquedos: ["SKATE", "RATO"] }
    };

    //set com todos os brinquedos válidos (unicos)
    this.brinquedosValidos = new Set(
      Object.values(this.animais).flatMap(a => a.brinquedos)
    );
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      // Validar entradas
      const validacao = this.validarEntradas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais);
      if (validacao.erro) {
        return { erro: validacao.erro };
      }

      const pessoa1Brinquedos = validacao.pessoa1Brinquedos;
      const pessoa2Brinquedos = validacao.pessoa2Brinquedos;
      const animaisOrdem = validacao.animaisOrdem;

      // Processar cada animal na ordem especificada
      const resultado = {};
      const animaisAdotadosPessoa1 = [];
      const animaisAdotadosPessoa2 = [];

      for (const nomeAnimal of animaisOrdem) {
        const animal = this.animais[nomeAnimal];
        
        // Verificar se Loco tem companhia 
        const temCompanhia = nomeAnimal === 'Loco' && 
          (animaisAdotadosPessoa1.length > 0 || animaisAdotadosPessoa2.length > 0);
        
        // Verificar condições de adoção para cada pessoa
        const pessoa1PodeAdotar = this.pessoaPodeAdotar(
          pessoa1Brinquedos, animal, temCompanhia, animaisAdotadosPessoa1.length
        );
        
        const pessoa2PodeAdotar = this.pessoaPodeAdotar(
          pessoa2Brinquedos, animal, temCompanhia, animaisAdotadosPessoa2.length
        );

        // Aplicar regras de adoção
        if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
          // Ambas podem adotar - ninguém fica com o animal
          resultado[nomeAnimal] = 'abrigo';
        } else if (pessoa1PodeAdotar) {
          resultado[nomeAnimal] = 'pessoa 1';
          animaisAdotadosPessoa1.push(nomeAnimal);
        } else if (pessoa2PodeAdotar) {
          resultado[nomeAnimal] = 'pessoa 2';
          animaisAdotadosPessoa2.push(nomeAnimal);
        } else {
          resultado[nomeAnimal] = 'abrigo';
        }
      }

      // resultado em ordem alfabética
      const lista = Object.entries(resultado)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([animal, pessoa]) => `${animal} - ${pessoa}`);

      return { lista };

    } catch (error) {
      return { erro: error.message };
    }
  }

  validarEntradas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // Validar brinquedos 
    const pessoa1Brinquedos = this.parseBrinquedos(brinquedosPessoa1, 'Pessoa 1');
    const pessoa2Brinquedos = this.parseBrinquedos(brinquedosPessoa2, 'Pessoa 2');
    
    // Validar lista de animais
    const animaisOrdem = ordemAnimais.split(',').map(a => a.trim());
    
    // Verificar se todos os animais existem e não há duplicatas
    const animaisVistos = new Set();
    for (const animal of animaisOrdem) {
      if (!this.animais[animal]) {
        throw new Error('Animal inválido');
      }
      if (animaisVistos.has(animal)) {
        throw new Error('Animal inválido');
      }
      animaisVistos.add(animal);
    }

    return {
      pessoa1Brinquedos,
      pessoa2Brinquedos,
      animaisOrdem
    };
  }

  parseBrinquedos(brinquedosStr, pessoa) {
    //função criada para evitar repetições
    if (!brinquedosStr) return [];
    
    const brinquedos = brinquedosStr.split(',').map(b => b.trim().toUpperCase());
    const brinquedosVistos = new Set();
    
    for (const brinquedo of brinquedos) {
      if (!this.brinquedosValidos.has(brinquedo)) {
        throw new Error('Brinquedo inválido');
      }
      if (brinquedosVistos.has(brinquedo)) {
        throw new Error('Brinquedo inválido');
      }
      brinquedosVistos.add(brinquedo);
    }
    
    return brinquedos;
  }

  pessoaPodeAdotar(brinquedosPessoa, animal, temCompanhia, animaisJaAdotados) {
    // Regra: pessoa não pode levar mais de 3 animais
    if (animaisJaAdotados >= 3) {
      return false;
    }

    const brinquedosAnimal = animal.brinquedos;
    
    //loco não se importa com ordem se tiver companhia
    if (animal.nome === 'Loco' && temCompanhia) {
    if (temCompanhia) {
      // precisa ter todos os brinquedos, mas a ordem não importa
      return brinquedosAnimal.every(b => brinquedosPessoa.includes(b));
    }
    }

    // Verificar se a pessoa tem todos os brinquedos favoritos na ordem correta
    let index = 0;
    
    for (const brinquedoDesejado of brinquedosAnimal) {
      let encontrado = false;
      
      while (index < brinquedosPessoa.length) {
        if (brinquedosPessoa[index] === brinquedoDesejado) {
          encontrado = true;
          index++;
          break;
        }
        index++;
      }
      
      if (!encontrado) {
        return false;
      }
    }
    
    return true;
  }
}

export { AbrigoAnimais };