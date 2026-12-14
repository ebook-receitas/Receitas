const recipes = [
  {
    "id": 1,
    "title": "Bolo de Cenoura com Chocolate",
    "category": "Sobremesas",
    "time": "50 min",
    "servings": "10 porções",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 cenouras médias",
      "3 ovos",
      "1 xícara de óleo",
      "2 xícaras de açúcar",
      "2 xícaras de farinha",
      "1 colher de fermento"
    ],
    "method": "Bata cenoura, ovos e óleo. Misture açúcar e farinha; incorpore o fermento. Asse em forma untada a 180°C por cerca de 40 minutos. Cubra com brigadeiro."
  },
  {
    "id": 2,
    "title": "Brigadeiro Tradicional",
    "category": "Sobremesas",
    "time": "20 min",
    "servings": "20 unidades",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 lata de leite condensado",
      "2 colheres de chocolate em pó",
      "1 colher de manteiga",
      "Granulado"
    ],
    "method": "Misture tudo em panela e cozinhe em fogo baixo, mexendo até desgrudar do fundo. Esfrie, enrole e passe no granulado."
  },
  {
    "id": 3,
    "title": "Pudim de Leite Condensado",
    "category": "Sobremesas",
    "time": "1h30",
    "servings": "8 porções",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 lata de leite condensado",
      "2 medidas de leite",
      "3 ovos",
      "1 xícara de açúcar"
    ],
    "method": "Derreta o açúcar e caramelize uma forma. Bata leite condensado, leite e ovos. Despeje na forma e asse em banho-maria a 180°C até firmar. Esfrie antes de desenformar."
  },
  {
    "id": 4,
    "title": "Mousse de Maracujá",
    "category": "Sobremesas",
    "time": "15 min + geladeira",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 lata de leite condensado",
      "1 caixa de creme de leite",
      "1 xícara de suco concentrado de maracujá"
    ],
    "method": "Bata todos os ingredientes até ficar homogêneo. Distribua em taças e leve à geladeira por pelo menos 3 horas."
  },
  {
    "id": 5,
    "title": "Bolo de Chocolate Fofinho",
    "category": "Sobremesas",
    "time": "45 min",
    "servings": "10 porções",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 xícaras de farinha",
      "1 xícara de açúcar",
      "1 xícara de chocolate em pó",
      "3 ovos",
      "1 xícara de leite",
      "1 colher de fermento"
    ],
    "method": "Misture ovos, açúcar, leite e chocolate. Acrescente farinha e fermento. Asse em forma untada a 180°C por 35 a 40 minutos."
  },
  {
    "id": 6,
    "title": "Torta de Limão",
    "category": "Sobremesas",
    "time": "35 min + geladeira",
    "servings": "8 porções",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "200 g de biscoito maisena",
      "100 g de manteiga",
      "1 lata de leite condensado",
      "1 caixa de creme de leite",
      "Suco de 3 limões"
    ],
    "method": "Triture os biscoitos e misture com manteiga. Forre uma forma. Misture leite condensado, creme de leite e limão; coloque sobre a base e gele por 3 horas."
  },
  {
    "id": 7,
    "title": "Arroz Doce Cremoso",
    "category": "Sobremesas",
    "time": "40 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 xícara de arroz",
      "1 litro de leite",
      "1/2 xícara de açúcar",
      "1 pau de canela",
      "1 caixa de creme de leite"
    ],
    "method": "Cozinhe o arroz com água até amaciar. Junte leite, açúcar e canela; mexa até engrossar. Finalize com creme de leite."
  },
  {
    "id": 8,
    "title": "Canjica Doce",
    "category": "Sobremesas",
    "time": "1h + molho",
    "servings": "8 porções",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "500 g de canjica branca",
      "1 litro de leite",
      "1 lata de leite condensado",
      "200 ml de leite de coco",
      "Canela a gosto"
    ],
    "method": "Deixe a canjica de molho e cozinhe na pressão até ficar macia. Acrescente leite, leite condensado e leite de coco. Ferva até ficar cremosa."
  },
  {
    "id": 9,
    "title": "Beijinho de Coco",
    "category": "Sobremesas",
    "time": "20 min",
    "servings": "20 unidades",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 lata de leite condensado",
      "100 g de coco ralado",
      "1 colher de manteiga",
      "Cravos para decorar"
    ],
    "method": "Leve leite condensado, coco e manteiga ao fogo baixo, mexendo até soltar da panela. Esfrie, enrole e decore com coco e cravo."
  },
  {
    "id": 10,
    "title": "Cocada de Colher",
    "category": "Sobremesas",
    "time": "25 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 xícaras de coco ralado",
      "1 xícara de açúcar",
      "1/2 xícara de água",
      "1/2 lata de leite condensado"
    ],
    "method": "Ferva água e açúcar. Junte o coco e cozinhe mexendo. Acrescente leite condensado e cozinhe até ficar cremosa."
  },
  {
    "id": 11,
    "title": "Pavê de Chocolate",
    "category": "Sobremesas",
    "time": "30 min + geladeira",
    "servings": "8 porções",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 pacote de biscoito maisena",
      "1 lata de leite condensado",
      "2 xícaras de leite",
      "2 colheres de amido",
      "3 colheres de chocolate"
    ],
    "method": "Faça um creme com leite condensado, leite, amido e chocolate, mexendo até engrossar. Monte camadas de creme e biscoito umedecido. Gele por 4 horas."
  },
  {
    "id": 12,
    "title": "Gelatina Colorida Cremosa",
    "category": "Sobremesas",
    "time": "25 min + geladeira",
    "servings": "8 porções",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 sabores de gelatina",
      "1 caixa de creme de leite",
      "1 lata de leite condensado",
      "1 envelope de gelatina incolor"
    ],
    "method": "Prepare as gelatinas coloridas separadamente e corte em cubos. Hidrate a gelatina incolor e bata com creme de leite e leite condensado. Misture os cubos e gele."
  },
  {
    "id": 13,
    "title": "Brownie Simples",
    "category": "Sobremesas",
    "time": "35 min",
    "servings": "9 pedaços",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "200 g de chocolate meio amargo",
      "100 g de manteiga",
      "3 ovos",
      "1 xícara de açúcar",
      "3/4 xícara de farinha"
    ],
    "method": "Derreta chocolate e manteiga. Misture ovos e açúcar, incorpore o chocolate e a farinha. Asse em forma pequena a 180°C por 20 a 25 minutos."
  },
  {
    "id": 14,
    "title": "Panqueca Doce de Banana",
    "category": "Sobremesas",
    "time": "15 min",
    "servings": "4 unidades",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 bananas maduras",
      "2 ovos",
      "4 colheres de aveia",
      "Canela a gosto"
    ],
    "method": "Amasse as bananas e misture com ovos, aveia e canela. Coloque porções em frigideira antiaderente e doure dos dois lados."
  },
  {
    "id": 15,
    "title": "Manjar de Coco",
    "category": "Sobremesas",
    "time": "25 min + geladeira",
    "servings": "8 porções",
    "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 litro de leite",
      "1 vidro de leite de coco",
      "5 colheres de amido",
      "1/2 xícara de açúcar",
      "Ameixas em calda"
    ],
    "method": "Dissolva o amido no leite frio. Junte leite de coco e açúcar e cozinhe mexendo até engrossar. Coloque em forma molhada e gele até firmar. Sirva com ameixas."
  },
  {
    "id": 16,
    "title": "Lasanha à Bolonhesa",
    "category": "Almoço",
    "time": "1 h",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "500 g de massa para lasanha",
      "500 g de carne moída",
      "2 xícaras de molho de tomate",
      "300 g de muçarela",
      "200 g de presunto"
    ],
    "method": "Refogue a carne e junte o molho. Monte camadas de molho, massa, carne, presunto e queijo. Finalize com queijo e asse até borbulhar."
  },
  {
    "id": 17,
    "title": "Frango Assado com Batatas",
    "category": "Almoço",
    "time": "1h20",
    "servings": "5 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 frango em pedaços",
      "5 batatas",
      "4 dentes de alho",
      "Suco de 1 limão",
      "Sal, páprica e ervas"
    ],
    "method": "Tempere o frango com alho, limão e temperos. Disponha com batatas em assadeira e asse a 200°C, virando se necessário, até dourar e cozinhar completamente."
  },
  {
    "id": 18,
    "title": "Arroz de Forno",
    "category": "Almoço",
    "time": "35 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 xícaras de arroz cozido",
      "1 xícara de milho",
      "1 xícara de ervilha",
      "200 g de presunto",
      "200 g de muçarela",
      "Molho de tomate"
    ],
    "method": "Misture arroz, milho, ervilha, presunto e molho. Coloque em refratário, cubra com queijo e leve ao forno até gratinar."
  },
  {
    "id": 19,
    "title": "Escondidinho de Carne Moída",
    "category": "Almoço",
    "time": "55 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "700 g de batata",
      "500 g de carne moída",
      "1/2 cebola",
      "1 tomate",
      "1/2 xícara de leite",
      "2 colheres de manteiga"
    ],
    "method": "Cozinhe e amasse as batatas com leite e manteiga. Refogue a carne com cebola e tomate. Monte purê, carne e purê; leve ao forno para dourar."
  },
  {
    "id": 20,
    "title": "Strogonoff de Frango",
    "category": "Almoço",
    "time": "30 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "500 g de peito de frango",
      "1/2 cebola",
      "2 colheres de ketchup",
      "1 colher de mostarda",
      "1 caixa de creme de leite"
    ],
    "method": "Doure o frango em cubos com cebola. Junte ketchup e mostarda, cozinhe até o frango ficar pronto e desligue o fogo antes de misturar o creme de leite."
  },
  {
    "id": 21,
    "title": "Carne de Panela com Legumes",
    "category": "Almoço",
    "time": "1h10",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "700 g de acém em cubos",
      "2 batatas",
      "2 cenouras",
      "1 cebola",
      "2 dentes de alho",
      "Sal e cheiro-verde"
    ],
    "method": "Doure a carne com alho e cebola. Cubra com água e cozinhe na pressão até amaciar. Acrescente legumes e cozinhe até ficarem macios."
  },
  {
    "id": 22,
    "title": "Macarrão ao Alho e Óleo",
    "category": "Almoço",
    "time": "20 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "300 g de espaguete",
      "4 dentes de alho",
      "1/4 xícara de azeite",
      "Sal",
      "Salsinha"
    ],
    "method": "Cozinhe o macarrão em água salgada. Doure o alho no azeite sem queimar. Misture a massa escorrida e finalize com salsinha."
  },
  {
    "id": 23,
    "title": "Feijão Tropeiro",
    "category": "Almoço",
    "time": "45 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 xícaras de feijão cozido escorrido",
      "150 g de bacon",
      "2 ovos",
      "1 cebola",
      "1 xícara de farinha de mandioca",
      "Couve picada"
    ],
    "method": "Frite o bacon, refogue cebola e acrescente ovos mexidos. Junte feijão e couve; misture a farinha aos poucos e sirva."
  },
  {
    "id": 24,
    "title": "Purê de Batata",
    "category": "Almoço",
    "time": "30 min",
    "servings": "5 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 kg de batata",
      "2 colheres de manteiga",
      "1/2 xícara de leite",
      "Sal e noz-moscada"
    ],
    "method": "Cozinhe as batatas até ficarem macias. Amasse e leve à panela com manteiga e leite. Mexa até ficar cremoso e tempere."
  },
  {
    "id": 25,
    "title": "Peixe Assado com Limão",
    "category": "Almoço",
    "time": "40 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "4 filés de peixe",
      "Suco de 1 limão",
      "2 dentes de alho",
      "2 tomates",
      "Azeite e ervas"
    ],
    "method": "Tempere os filés com limão, alho e ervas. Disponha em assadeira com tomate e azeite. Asse a 200°C até o peixe ficar opaco e se soltar em lascas."
  },
  {
    "id": 26,
    "title": "Frango Xadrez",
    "category": "Almoço",
    "time": "35 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "500 g de frango em cubos",
      "1 pimentão",
      "1 cebola",
      "1 cenoura",
      "3 colheres de shoyu",
      "Amendoim opcional"
    ],
    "method": "Doure o frango. Acrescente os legumes em pedaços e salteie até ficarem macios, mas firmes. Junte shoyu e um pouco de água; cozinhe até envolver tudo."
  },
  {
    "id": 27,
    "title": "Panqueca de Carne",
    "category": "Almoço",
    "time": "40 min",
    "servings": "8 unidades",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 xícara de leite",
      "1 xícara de farinha",
      "1 ovo",
      "1 colher de óleo",
      "300 g de carne moída",
      "Molho de tomate"
    ],
    "method": "Bata leite, farinha, ovo e óleo. Faça discos em frigideira. Recheie com carne refogada, enrole, cubra com molho e aqueça."
  },
  {
    "id": 28,
    "title": "Risoto de Frango",
    "category": "Almoço",
    "time": "40 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 e 1/2 xícara de arroz arbóreo",
      "300 g de frango cozido desfiado",
      "1/2 cebola",
      "1 litro de caldo quente",
      "2 colheres de manteiga",
      "Queijo ralado"
    ],
    "method": "Refogue cebola e arroz. Adicione caldo quente aos poucos, mexendo. Quando o arroz estiver cremoso e al dente, junte frango, manteiga e queijo."
  },
  {
    "id": 29,
    "title": "Torta de Frango de Liquidificador",
    "category": "Almoço",
    "time": "50 min",
    "servings": "8 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 ovos",
      "2 xícaras de leite",
      "1/2 xícara de óleo",
      "2 xícaras de farinha",
      "1 colher de fermento",
      "2 xícaras de frango desfiado"
    ],
    "method": "Bata ovos, leite, óleo e farinha; misture fermento. Despeje metade em forma, espalhe frango temperado e cubra com massa. Asse a 180°C até dourar."
  },
  {
    "id": 30,
    "title": "Almôndegas ao Molho",
    "category": "Almoço",
    "time": "45 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "500 g de carne moída",
      "1 ovo",
      "3 colheres de farinha de rosca",
      "2 dentes de alho",
      "2 xícaras de molho de tomate"
    ],
    "method": "Misture carne, ovo, farinha e temperos. Modele bolinhas, doure em panela e acrescente molho. Cozinhe tampado até ficarem bem cozidas."
  },
  {
    "id": 31,
    "title": "Cuscuz Paulista",
    "category": "Almoço",
    "time": "40 min",
    "servings": "8 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 xícaras de farinha de milho",
      "1 lata de sardinha",
      "1 tomate",
      "1/2 lata de milho",
      "1/2 lata de ervilha",
      "2 xícaras de caldo"
    ],
    "method": "Refogue tomate e ingredientes do recheio. Acrescente caldo e farinha aos poucos, mexendo até formar massa úmida. Coloque em forma decorada e desenforme morno."
  },
  {
    "id": 32,
    "title": "Salpicão de Frango",
    "category": "Almoço",
    "time": "30 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 xícaras de frango cozido desfiado",
      "1 cenoura ralada",
      "1 maçã",
      "1/2 lata de milho",
      "4 colheres de maionese",
      "Batata palha"
    ],
    "method": "Misture frango, cenoura, maçã e milho. Envolva com maionese e leve à geladeira. Acrescente batata palha somente ao servir."
  },
  {
    "id": 33,
    "title": "Sopa de Legumes",
    "category": "Almoço",
    "time": "40 min",
    "servings": "5 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 batatas",
      "2 cenouras",
      "1 chuchu",
      "1/2 cebola",
      "1 litro de caldo",
      "Cheiro-verde"
    ],
    "method": "Refogue cebola, junte legumes em cubos e caldo. Cozinhe até tudo ficar macio. Ajuste o tempero e finalize com cheiro-verde."
  },
  {
    "id": 34,
    "title": "Omelete de Forno",
    "category": "Almoço",
    "time": "30 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "5 ovos",
      "1 tomate",
      "1/2 cebola",
      "1/2 xícara de queijo",
      "1/2 xícara de legumes",
      "Sal e orégano"
    ],
    "method": "Bata os ovos e misture os demais ingredientes picados. Despeje em refratário untado e asse a 180°C até firmar e dourar."
  },
  {
    "id": 35,
    "title": "Lombo Suíno Assado",
    "category": "Almoço",
    "time": "1h20",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 kg de lombo suíno",
      "3 dentes de alho",
      "Suco de 1 laranja",
      "Alecrim",
      "Sal e pimenta"
    ],
    "method": "Tempere o lombo e deixe marinar por 30 minutos. Asse coberto a 180°C até cozinhar; descubra no final para dourar. Verifique o cozimento no centro."
  },
  {
    "id": 36,
    "title": "Batata Gratinada",
    "category": "Almoço",
    "time": "55 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "800 g de batata",
      "1 caixa de creme de leite",
      "1 xícara de leite",
      "1 xícara de queijo",
      "Sal e noz-moscada"
    ],
    "method": "Fatie as batatas e cozinhe por 5 minutos. Disponha em refratário, cubra com mistura de leite e creme temperada, finalize com queijo e asse até maciar e gratinar."
  },
  {
    "id": 37,
    "title": "Empadão de Frango",
    "category": "Almoço",
    "time": "1h",
    "servings": "8 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 xícaras de farinha",
      "150 g de manteiga",
      "1 ovo",
      "2 xícaras de frango desfiado",
      "1/2 xícara de requeijão"
    ],
    "method": "Misture farinha, manteiga e ovo até formar massa. Forre uma forma, recheie com frango e requeijão, cubra com massa e pincele ovo. Asse até dourar."
  },
  {
    "id": 38,
    "title": "Macarrão de Panela de Pressão",
    "category": "Almoço",
    "time": "20 min",
    "servings": "5 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "500 g de macarrão curto",
      "1 sachê de molho de tomate",
      "1 caixa de creme de leite",
      "4 xícaras de água",
      "200 g de presunto",
      "Sal"
    ],
    "method": "Coloque macarrão, molho, água e temperos na panela. Após pegar pressão, cozinhe pelo tempo indicado para a massa, desligue e espere a pressão sair com segurança. Misture creme de leite e presunto."
  },
  {
    "id": 39,
    "title": "Quibe de Forno",
    "category": "Almoço",
    "time": "55 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "250 g de trigo para quibe",
      "500 g de carne moída",
      "1 cebola",
      "Hortelã",
      "2 colheres de azeite"
    ],
    "method": "Hidrate o trigo e escorra bem. Misture com carne, cebola e hortelã. Espalhe em refratário untado, risque a superfície e asse até cozinhar."
  },
  {
    "id": 40,
    "title": "Lanche Natural de Frango",
    "category": "Lanches",
    "time": "20 min",
    "servings": "4 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "8 fatias de pão integral",
      "1 xícara de frango desfiado",
      "2 colheres de requeijão",
      "1 cenoura ralada",
      "Alface e tomate"
    ],
    "method": "Misture frango, requeijão e cenoura. Recheie o pão com a pasta, alface e tomate. Mantenha refrigerado até servir."
  },
  {
    "id": 41,
    "title": "Pão de Queijo",
    "category": "Lanches",
    "time": "40 min",
    "servings": "25 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "500 g de polvilho doce",
      "250 ml de leite",
      "100 ml de óleo",
      "2 ovos",
      "200 g de queijo ralado",
      "Sal"
    ],
    "method": "Aqueça leite e óleo e despeje sobre o polvilho. Espere amornar, misture ovos, queijo e sal. Modele bolinhas e asse a 180°C até dourar."
  },
  {
    "id": 42,
    "title": "Coxinha de Frango",
    "category": "Lanches",
    "time": "1h",
    "servings": "20 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 xícaras de caldo de frango",
      "2 xícaras de farinha",
      "1 colher de manteiga",
      "2 xícaras de frango desfiado",
      "Farinha de rosca e ovos"
    ],
    "method": "Ferva caldo e manteiga, junte farinha e mexa até formar massa. Esfrie, abra porções, recheie com frango e modele. Empane e frite em óleo quente com cuidado."
  },
  {
    "id": 43,
    "title": "Pastel de Queijo",
    "category": "Lanches",
    "time": "30 min",
    "servings": "10 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "10 discos de massa para pastel",
      "200 g de muçarela",
      "Orégano",
      "Óleo para fritar"
    ],
    "method": "Recheie os discos com queijo e orégano. Umedeça as bordas, feche e pressione com garfo. Frite em óleo quente até dourar e escorra."
  },
  {
    "id": 44,
    "title": "Esfiha de Carne",
    "category": "Lanches",
    "time": "1h20",
    "servings": "12 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 xícaras de farinha",
      "1 colher de fermento biológico seco",
      "1 xícara de água morna",
      "2 colheres de óleo",
      "300 g de carne moída",
      "Tomate e limão"
    ],
    "method": "Prepare massa com farinha, fermento, água e óleo; deixe crescer. Tempere a carne crua com tomate e limão. Modele discos, recheie e asse a 200°C até dourar e o recheio cozinhar."
  },
  {
    "id": 45,
    "title": "Misto Quente de Forno",
    "category": "Lanches",
    "time": "30 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 pacote de pão de forma",
      "200 g de presunto",
      "200 g de muçarela",
      "1 caixa de creme de leite",
      "Tomate e orégano"
    ],
    "method": "Faça camadas de pão, creme de leite, presunto, queijo e tomate. Finalize com queijo e orégano. Asse até gratinar."
  },
  {
    "id": 46,
    "title": "Tapioca de Queijo",
    "category": "Lanches",
    "time": "10 min",
    "servings": "1 unidade",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 colheres de goma de tapioca",
      "2 fatias de queijo",
      "Orégano opcional"
    ],
    "method": "Espalhe a goma peneirada em frigideira aquecida. Quando unir, vire, coloque queijo e dobre. Aqueça até derreter."
  },
  {
    "id": 47,
    "title": "Crepioca",
    "category": "Lanches",
    "time": "10 min",
    "servings": "1 unidade",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 ovo",
      "2 colheres de goma de tapioca",
      "1 pitada de sal",
      "Recheio a gosto"
    ],
    "method": "Misture ovo, tapioca e sal. Despeje em frigideira antiaderente e doure dos dois lados. Recheie e dobre."
  },
  {
    "id": 48,
    "title": "Bolinho de Chuva",
    "category": "Lanches",
    "time": "25 min",
    "servings": "20 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 ovo",
      "1/2 xícara de açúcar",
      "1/2 xícara de leite",
      "2 xícaras de farinha",
      "1 colher de fermento",
      "Canela e açúcar"
    ],
    "method": "Misture ovo, açúcar e leite. Acrescente farinha e fermento até obter massa espessa. Frite pequenas porções em óleo moderado e passe em açúcar com canela."
  },
  {
    "id": 49,
    "title": "Pão Caseiro Fofinho",
    "category": "Lanches",
    "time": "2h",
    "servings": "2 pães",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "500 g de farinha",
      "10 g de fermento biológico seco",
      "1 xícara de leite morno",
      "2 colheres de açúcar",
      "1 ovo",
      "2 colheres de óleo"
    ],
    "method": "Misture fermento, leite e açúcar. Junte ovo, óleo e farinha aos poucos. Sove, deixe crescer até dobrar, modele e cresça novamente. Asse a 180°C até dourar."
  },
  {
    "id": 50,
    "title": "Biscoito de Polvilho",
    "category": "Lanches",
    "time": "35 min",
    "servings": "30 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "500 g de polvilho azedo",
      "150 ml de óleo",
      "200 ml de água",
      "2 ovos",
      "Sal"
    ],
    "method": "Escalde o polvilho com água e óleo ferventes, mexendo com cuidado. Espere amornar, junte ovos e sal. Modele em assadeira e asse a 200°C até crescer e secar."
  },
  {
    "id": 51,
    "title": "Hambúrguer Caseiro",
    "category": "Lanches",
    "time": "25 min",
    "servings": "4 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "500 g de carne moída",
      "Sal e pimenta",
      "4 pães de hambúrguer",
      "4 fatias de queijo",
      "Alface e tomate"
    ],
    "method": "Tempere a carne e modele quatro discos. Grelhe em frigideira bem quente até o ponto desejado, garantindo cozimento seguro. Monte nos pães com queijo e salada."
  },
  {
    "id": 52,
    "title": "Pizza de Frigideira",
    "category": "Lanches",
    "time": "20 min",
    "servings": "2 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 xícara de farinha",
      "1/2 xícara de água",
      "1 colher de azeite",
      "Molho de tomate",
      "Queijo e cobertura"
    ],
    "method": "Misture farinha, água e azeite até formar massa. Abra discos e doure em frigideira. Vire, espalhe molho, queijo e cobertura; tampe até derreter."
  },
  {
    "id": 53,
    "title": "Enroladinho de Salsicha",
    "category": "Lanches",
    "time": "45 min",
    "servings": "12 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "12 salsichas",
      "2 xícaras de farinha",
      "1/2 xícara de leite",
      "1 colher de manteiga",
      "1 colher de fermento químico"
    ],
    "method": "Misture farinha, leite, manteiga e fermento até formar massa. Abra, corte tiras e enrole as salsichas. Asse a 180°C até dourar."
  },
  {
    "id": 54,
    "title": "Pão de Batata Recheado",
    "category": "Lanches",
    "time": "1h30",
    "servings": "10 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 batatas cozidas",
      "3 xícaras de farinha",
      "1 ovo",
      "1 colher de fermento biológico",
      "1/2 xícara de leite",
      "Queijo para rechear"
    ],
    "method": "Amasse as batatas e misture com leite, ovo e fermento. Acrescente farinha até formar massa macia. Deixe crescer, recheie com queijo e asse a 180°C até dourar."
  },
  {
    "id": 55,
    "title": "Bolinho de Arroz",
    "category": "Lanches",
    "time": "25 min",
    "servings": "18 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 xícaras de arroz cozido",
      "1 ovo",
      "1/2 xícara de farinha",
      "2 colheres de queijo ralado",
      "Cheiro-verde"
    ],
    "method": "Misture todos os ingredientes até dar liga. Modele porções e frite em óleo quente ou asse em forno preaquecido até dourar."
  },
  {
    "id": 56,
    "title": "Wrap de Atum",
    "category": "Lanches",
    "time": "15 min",
    "servings": "2 unidades",
    "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 discos de wrap",
      "1 lata de atum escorrido",
      "2 colheres de iogurte ou maionese",
      "Alface",
      "Tomate"
    ],
    "method": "Misture atum com iogurte ou maionese. Distribua nos wraps com alface e tomate. Enrole firmemente e sirva."
  },
  {
    "id": 57,
    "title": "Suco de Laranja Natural",
    "category": "Bebidas",
    "time": "10 min",
    "servings": "2 copos",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "6 laranjas",
      "Gelo",
      "Água opcional"
    ],
    "method": "Esprema as laranjas, coe se desejar e sirva com gelo. Consuma logo após preparar."
  },
  {
    "id": 58,
    "title": "Limonada Suíça",
    "category": "Bebidas",
    "time": "10 min",
    "servings": "4 copos",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 limões",
      "1 litro de água gelada",
      "Açúcar a gosto",
      "Gelo"
    ],
    "method": "Lave os limões, retire as pontas e corte em pedaços. Bata rapidamente com água e açúcar. Coe imediatamente e sirva com gelo."
  },
  {
    "id": 59,
    "title": "Vitamina de Banana",
    "category": "Bebidas",
    "time": "5 min",
    "servings": "2 copos",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 bananas",
      "400 ml de leite",
      "2 colheres de aveia",
      "Mel ou açúcar opcional"
    ],
    "method": "Bata todos os ingredientes no liquidificador até ficar cremoso. Sirva gelado."
  },
  {
    "id": 60,
    "title": "Suco de Abacaxi com Hortelã",
    "category": "Bebidas",
    "time": "10 min",
    "servings": "3 copos",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 fatias de abacaxi",
      "500 ml de água gelada",
      "8 folhas de hortelã",
      "Gelo"
    ],
    "method": "Bata abacaxi, água e hortelã. Coe se preferir e sirva com gelo."
  },
  {
    "id": 61,
    "title": "Chocolate Quente Cremoso",
    "category": "Bebidas",
    "time": "15 min",
    "servings": "2 xícaras",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "500 ml de leite",
      "2 colheres de chocolate em pó",
      "1 colher de amido",
      "2 colheres de açúcar"
    ],
    "method": "Dissolva o amido em um pouco de leite frio. Junte os demais ingredientes e cozinhe mexendo até engrossar levemente."
  },
  {
    "id": 62,
    "title": "Café Gelado com Leite",
    "category": "Bebidas",
    "time": "10 min",
    "servings": "1 copo",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "100 ml de café forte frio",
      "150 ml de leite",
      "Gelo",
      "Açúcar a gosto"
    ],
    "method": "Prepare o café e deixe esfriar. Coloque gelo em um copo, adicione café, leite e açúcar. Misture e sirva."
  },
  {
    "id": 63,
    "title": "Chá de Camomila",
    "category": "Bebidas",
    "time": "8 min",
    "servings": "1 xícara",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 sachê de camomila",
      "200 ml de água",
      "Mel opcional"
    ],
    "method": "Aqueça a água até quase ferver. Despeje sobre o sachê, tampe e deixe em infusão por 5 minutos. Retire o sachê e adoce se desejar."
  },
  {
    "id": 64,
    "title": "Pink Lemonade",
    "category": "Bebidas",
    "time": "10 min",
    "servings": "4 copos",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 xícara de suco de limão",
      "700 ml de água gelada",
      "1/2 xícara de xarope de frutas vermelhas",
      "Gelo"
    ],
    "method": "Misture o suco de limão e a água. Acrescente o xarope aos poucos até atingir a cor e o sabor desejados. Sirva com gelo."
  },
  {
    "id": 65,
    "title": "Milk-shake de Morango",
    "category": "Bebidas",
    "time": "5 min",
    "servings": "2 copos",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 xícaras de sorvete de creme",
      "1 xícara de morangos",
      "1/2 xícara de leite"
    ],
    "method": "Bata rapidamente sorvete, morangos e leite até ficar cremoso. Sirva imediatamente."
  },
  {
    "id": 66,
    "title": "Água Aromatizada",
    "category": "Bebidas",
    "time": "5 min + descanso",
    "servings": "1 jarra",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 litro de água",
      "Rodelas de limão",
      "Rodelas de laranja",
      "Folhas de hortelã",
      "Gelo"
    ],
    "method": "Coloque frutas e hortelã em uma jarra. Complete com água e gelo. Deixe na geladeira por 30 minutos para aromatizar."
  },
  {
    "id": 67,
    "title": "Suco de Melancia",
    "category": "Bebidas",
    "time": "5 min",
    "servings": "3 copos",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 xícaras de melancia sem sementes",
      "Gelo",
      "Limão opcional"
    ],
    "method": "Bata a melancia gelada até ficar líquida. Coe se preferir e sirva com gelo e algumas gotas de limão."
  },
  {
    "id": 68,
    "title": "Smoothie de Manga",
    "category": "Bebidas",
    "time": "5 min",
    "servings": "2 copos",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 manga madura",
      "1 pote de iogurte natural",
      "1/2 xícara de gelo",
      "Água se necessário"
    ],
    "method": "Bata a manga com iogurte e gelo. Ajuste a textura com um pouco de água e sirva."
  },
  {
    "id": 69,
    "title": "Salada Tropical",
    "category": "Saladas",
    "time": "20 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 pé de alface",
      "1 manga",
      "1 cenoura",
      "1 pepino",
      "Tomate-cereja",
      "Azeite e limão"
    ],
    "method": "Lave e seque as folhas. Corte frutas e legumes, disponha em travessa e tempere com azeite, limão e sal na hora de servir."
  },
  {
    "id": 70,
    "title": "Salada de Grão-de-Bico",
    "category": "Saladas",
    "time": "25 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 xícaras de grão-de-bico cozido",
      "1 tomate",
      "1/2 cebola roxa",
      "Salsinha",
      "Azeite e limão"
    ],
    "method": "Misture grão-de-bico frio com tomate e cebola picados. Tempere com azeite, limão, sal e salsinha. Gele antes de servir."
  },
  {
    "id": 71,
    "title": "Salada de Macarrão",
    "category": "Saladas",
    "time": "25 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "250 g de macarrão parafuso",
      "1 cenoura",
      "1/2 lata de milho",
      "150 g de queijo em cubos",
      "3 colheres de maionese"
    ],
    "method": "Cozinhe o macarrão al dente e esfrie. Misture com cenoura, milho e queijo. Envolva com maionese e mantenha refrigerado."
  },
  {
    "id": 72,
    "title": "Vinagrete Simples",
    "category": "Saladas",
    "time": "10 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 tomates",
      "1 cebola",
      "1/2 pimentão",
      "3 colheres de vinagre",
      "3 colheres de azeite"
    ],
    "method": "Pique os vegetais em cubinhos. Misture vinagre, azeite e sal. Junte tudo e deixe descansar por 10 minutos."
  },
  {
    "id": 73,
    "title": "Salada de Repolho Cremosa",
    "category": "Saladas",
    "time": "15 min",
    "servings": "5 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 xícaras de repolho fatiado",
      "1 cenoura ralada",
      "3 colheres de maionese",
      "1 colher de limão",
      "Sal"
    ],
    "method": "Misture repolho e cenoura. Tempere com maionese, limão e sal. Leve à geladeira até servir."
  },
  {
    "id": 74,
    "title": "Salada Caprese",
    "category": "Saladas",
    "time": "10 min",
    "servings": "2 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 tomates",
      "200 g de muçarela fresca",
      "Folhas de manjericão",
      "Azeite",
      "Sal e pimenta"
    ],
    "method": "Fatie tomates e queijo. Alterne em um prato com folhas de manjericão. Regue com azeite e tempere."
  },
  {
    "id": 75,
    "title": "Tabule",
    "category": "Saladas",
    "time": "30 min",
    "servings": "5 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1/2 xícara de trigo para quibe",
      "2 tomates",
      "1 pepino",
      "Salsinha e hortelã",
      "Suco de limão",
      "Azeite"
    ],
    "method": "Hidrate o trigo e escorra bem. Pique os vegetais e ervas. Misture tudo e tempere com limão, azeite e sal."
  },
  {
    "id": 76,
    "title": "Salada de Batata",
    "category": "Saladas",
    "time": "30 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "5 batatas",
      "1 cenoura",
      "3 colheres de maionese",
      "Cheiro-verde",
      "Sal e limão"
    ],
    "method": "Cozinhe batata e cenoura em cubos até ficarem macias sem desmanchar. Esfrie, misture maionese e temperos e refrigere."
  },
  {
    "id": 77,
    "title": "Salada de Atum",
    "category": "Saladas",
    "time": "15 min",
    "servings": "3 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 lata de atum",
      "1/2 lata de milho",
      "1 tomate",
      "Folhas verdes",
      "Azeite e limão"
    ],
    "method": "Escorra o atum. Misture com milho e tomate picado. Sirva sobre folhas verdes e tempere com azeite e limão."
  },
  {
    "id": 78,
    "title": "Salada de Quinoa",
    "category": "Saladas",
    "time": "25 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 xícara de quinoa",
      "2 xícaras de água",
      "1 pepino",
      "1 tomate",
      "Salsinha e limão"
    ],
    "method": "Lave a quinoa e cozinhe na água até ficar macia e secar. Esfrie e misture com pepino, tomate e salsinha. Tempere com limão e azeite."
  },
  {
    "id": 79,
    "title": "Salada de Beterraba",
    "category": "Saladas",
    "time": "35 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 beterrabas",
      "Suco de 1/2 limão",
      "Azeite",
      "Sal",
      "Salsinha"
    ],
    "method": "Cozinhe as beterrabas até ficarem macias. Esfrie, descasque e corte em cubos ou rale. Tempere com limão, azeite, sal e salsinha."
  },
  {
    "id": 80,
    "title": "Salada de Pepino Agridoce",
    "category": "Saladas",
    "time": "15 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 pepinos",
      "3 colheres de vinagre",
      "1 colher de açúcar",
      "Sal",
      "Gergelim"
    ],
    "method": "Fatie o pepino finamente. Misture vinagre, açúcar e sal até dissolver. Envolva o pepino e deixe gelar por 10 minutos; finalize com gergelim."
  },
  {
    "id": 81,
    "title": "Salada de Lentilha",
    "category": "Saladas",
    "time": "35 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 xícara de lentilha",
      "1 tomate",
      "1/2 cebola",
      "Cenoura ralada",
      "Azeite e limão"
    ],
    "method": "Cozinhe a lentilha até ficar macia, sem desmanchar. Escorra e esfrie. Misture com vegetais picados e tempere."
  },
  {
    "id": 82,
    "title": "Salada de Frutas",
    "category": "Saladas",
    "time": "15 min",
    "servings": "6 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 banana",
      "1 maçã",
      "1 mamão pequeno",
      "1 xícara de uvas",
      "Suco de 1 laranja"
    ],
    "method": "Lave e corte as frutas em pedaços. Misture delicadamente com suco de laranja e mantenha refrigerada até servir."
  },
  {
    "id": 83,
    "title": "Salada Caesar Simples",
    "category": "Saladas",
    "time": "20 min",
    "servings": "3 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 pé de alface romana",
      "1 xícara de croutons",
      "Queijo parmesão",
      "3 colheres de maionese",
      "Limão e alho"
    ],
    "method": "Lave e seque a alface. Misture maionese com limão e alho para o molho. Envolva as folhas, finalize com croutons e parmesão."
  },
  {
    "id": 84,
    "title": "Salada de Couve com Laranja",
    "category": "Saladas",
    "time": "15 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 maço de couve",
      "2 laranjas",
      "Azeite",
      "Limão",
      "Sal"
    ],
    "method": "Fatie a couve bem fina e massageie com limão e sal. Acrescente gomos de laranja e finalize com azeite."
  },
  {
    "id": 85,
    "title": "Salada de Abobrinha",
    "category": "Saladas",
    "time": "15 min",
    "servings": "3 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 abobrinhas",
      "1 dente de alho",
      "Azeite",
      "Limão",
      "Hortelã"
    ],
    "method": "Fatie a abobrinha finamente e grelhe rapidamente com azeite e alho. Deixe esfriar e tempere com limão e hortelã."
  },
  {
    "id": 86,
    "title": "Salada de Brócolis",
    "category": "Saladas",
    "time": "20 min",
    "servings": "4 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 maço de brócolis",
      "1 cenoura",
      "2 colheres de azeite",
      "Alho",
      "Sal"
    ],
    "method": "Separe os floretes e cozinhe no vapor até ficarem macios e firmes. Salteie rapidamente com alho e azeite e sirva morno ou frio."
  },
  {
    "id": 87,
    "title": "Salada de Rúcula com Tomate",
    "category": "Saladas",
    "time": "10 min",
    "servings": "3 porções",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 maço de rúcula",
      "2 tomates",
      "Lascas de parmesão",
      "Azeite e limão"
    ],
    "method": "Lave e seque a rúcula. Junte tomates fatiados e parmesão. Tempere com azeite, limão e sal."
  },
  {
    "id": 88,
    "title": "Bolo de Fubá",
    "category": "Café da manhã",
    "time": "45 min",
    "servings": "10 porções",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 xícaras de fubá",
      "1 xícara de farinha",
      "1 e 1/2 xícara de açúcar",
      "3 ovos",
      "1 xícara de leite",
      "1/2 xícara de óleo",
      "1 colher de fermento"
    ],
    "method": "Bata ovos, leite, óleo e açúcar. Misture fubá e farinha; incorpore fermento. Asse a 180°C por cerca de 35 minutos."
  },
  {
    "id": 89,
    "title": "Omelete Simples",
    "category": "Café da manhã",
    "time": "10 min",
    "servings": "1 porção",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 ovos",
      "1 colher de leite",
      "Sal e pimenta",
      "Queijo ou tomate opcional"
    ],
    "method": "Bata os ovos com leite e temperos. Despeje em frigideira untada. Quando firmar nas bordas, acrescente o recheio e dobre."
  },
  {
    "id": 90,
    "title": "Mingau de Aveia",
    "category": "Café da manhã",
    "time": "10 min",
    "servings": "1 tigela",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 xícara de leite",
      "3 colheres de aveia",
      "1 colher de açúcar ou mel",
      "Canela"
    ],
    "method": "Misture leite e aveia em panela. Cozinhe em fogo baixo mexendo até engrossar. Adoce e finalize com canela."
  },
  {
    "id": 91,
    "title": "Pão de Frigideira",
    "category": "Café da manhã",
    "time": "10 min",
    "servings": "1 unidade",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 ovo",
      "2 colheres de iogurte",
      "4 colheres de farinha",
      "1 colher de chá de fermento",
      "Sal"
    ],
    "method": "Misture todos os ingredientes até formar massa. Coloque em frigideira antiaderente tampada, em fogo baixo, até firmar; vire para dourar o outro lado."
  },
  {
    "id": 92,
    "title": "Waffle Caseiro",
    "category": "Café da manhã",
    "time": "20 min",
    "servings": "4 unidades",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 xícara de farinha",
      "1 ovo",
      "3/4 xícara de leite",
      "2 colheres de manteiga derretida",
      "1 colher de açúcar",
      "1 colher de fermento"
    ],
    "method": "Misture os ingredientes líquidos e depois os secos. Coloque porções na máquina de waffle aquecida e asse até dourar."
  },
  {
    "id": 93,
    "title": "Panqueca Americana",
    "category": "Café da manhã",
    "time": "20 min",
    "servings": "8 unidades",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 xícara de farinha",
      "1 ovo",
      "3/4 xícara de leite",
      "2 colheres de açúcar",
      "1 colher de fermento"
    ],
    "method": "Misture os ingredientes sem bater demais. Coloque pequenas porções em frigideira untada. Vire quando surgirem bolhas e doure o outro lado."
  },
  {
    "id": 94,
    "title": "Granola Caseira",
    "category": "Café da manhã",
    "time": "35 min",
    "servings": "8 porções",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 xícaras de aveia",
      "1/2 xícara de castanhas",
      "1/4 xícara de mel",
      "2 colheres de óleo",
      "Canela e uvas-passas"
    ],
    "method": "Misture aveia, castanhas, mel, óleo e canela. Espalhe em assadeira e asse a 160°C, mexendo algumas vezes, até dourar. Esfrie e junte passas."
  },
  {
    "id": 95,
    "title": "Iogurte com Frutas e Aveia",
    "category": "Café da manhã",
    "time": "5 min",
    "servings": "1 tigela",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 pote de iogurte natural",
      "1 banana",
      "1/2 xícara de morangos",
      "2 colheres de aveia",
      "Mel opcional"
    ],
    "method": "Coloque o iogurte em uma tigela. Acrescente frutas picadas e aveia. Finalize com mel se desejar."
  },
  {
    "id": 96,
    "title": "Pão na Chapa com Requeijão",
    "category": "Café da manhã",
    "time": "5 min",
    "servings": "1 unidade",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 pão francês",
      "1 colher de requeijão",
      "1 colher de manteiga"
    ],
    "method": "Corte o pão ao meio, passe requeijão e um pouco de manteiga na parte externa. Doure na frigideira ou chapa até ficar crocante."
  },
  {
    "id": 97,
    "title": "Ovos Mexidos Cremosos",
    "category": "Café da manhã",
    "time": "8 min",
    "servings": "2 porções",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "4 ovos",
      "1 colher de manteiga",
      "2 colheres de leite",
      "Sal e pimenta"
    ],
    "method": "Bata levemente os ovos. Derreta manteiga em fogo baixo e mexa os ovos continuamente até ficarem cremosos e cozidos. Tempere."
  },
  {
    "id": 98,
    "title": "Bolo de Banana com Aveia",
    "category": "Café da manhã",
    "time": "40 min",
    "servings": "8 porções",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "3 bananas maduras",
      "2 ovos",
      "1 xícara de aveia",
      "1/2 xícara de açúcar mascavo",
      "1 colher de fermento",
      "Canela"
    ],
    "method": "Amasse as bananas e misture ovos, aveia, açúcar e canela. Incorpore fermento e asse em forma pequena a 180°C por cerca de 30 minutos."
  },
  {
    "id": 99,
    "title": "Pão de Aveia de Liquidificador",
    "category": "Café da manhã",
    "time": "45 min",
    "servings": "1 pão",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "2 ovos",
      "1 xícara de leite",
      "1 xícara de aveia",
      "1 xícara de farinha",
      "1 colher de fermento",
      "Sal"
    ],
    "method": "Bata ovos, leite, aveia e farinha. Misture fermento e sal. Despeje em forma untada e asse a 180°C até dourar e passar no teste do palito."
  },
  {
    "id": 100,
    "title": "Cuscuz Nordestino com Ovo",
    "category": "Café da manhã",
    "time": "15 min",
    "servings": "2 porções",
    "image": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    "ingredients": [
      "1 xícara de flocão de milho",
      "1/2 xícara de água",
      "Sal",
      "2 ovos",
      "Manteiga"
    ],
    "method": "Hidrate o flocão com água e sal por 10 minutos. Cozinhe na cuscuzeira até ficar macio. Sirva com ovos mexidos e manteiga."
  }
];
