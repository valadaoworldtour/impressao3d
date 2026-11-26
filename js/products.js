// Catálogo de Produtos
const products = [
    {
        id: "animal do botafogo",
        code: "MDT-001",
        name: "Mascote do Botafogo",
        category: "Decoração",
        description: "Decoração do Mascote do Botafogo.",
        price: 49.90,
        image: "assets/images/botafogo.jpeg", // Substitua pela sua imagem real
        available: true,
        featured: true,
        customizable: true,
        colors: ["Preto", "Branco", ],
        materials: ["PLA", "PETG"]
    },
    {
        id: "vaso-decorativo-001",
        code: "DEC-001",
        name: "Vaso Decorativo Low Poly",
        category: "Decoração",
        description: "Vaso minimalista para plantas secas ou artificiais.",
        price: 35.00,
        image: "assets/images/majimbu.jpeg",
        available: true,
        featured: true,
        customizable: true,
        colors: ["Branco", "Grafite"],
        materials: ["PLA"]
    },
    {
        id: "suporte-headset-001",
        code: "ACE-001",
        name: "Suporte para Headset Gamer",
        category: "Acessórios",
        description: "Suporte de mesa resistente com base antiderrapante.",
        price: 0, // 0 = Exibirá "Consulte o valor"
        image: "assets/images/pato.jpeg",
        available: true,
        featured: false,
        customizable: false,
        colors: ["Preto"],
        materials: ["ABS"]
    }
];