// Catálogo de Produtos
const products = [
    {
        id: "organizador-mesa-001",
        code: "ORG-001",
        name: "Organizador de Mesa Geométrico",
        category: "Organização",
        description: "Organizador modular moderno para escritório.",
        price: 49.90,
        image: "assets/images/organizador-mesa.webp", // Substitua pela sua imagem real
        available: true,
        featured: true,
        customizable: true,
        colors: ["Preto", "Branco", "Roxo"],
        materials: ["PLA", "PETG"]
    },
    {
        id: "vaso-decorativo-001",
        code: "DEC-001",
        name: "Vaso Decorativo Low Poly",
        category: "Decoração",
        description: "Vaso minimalista para plantas secas ou artificiais.",
        price: 35.00,
        image: "assets/images/vaso-decorativo.webp",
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
        image: "assets/images/suporte-headset.webp",
        available: true,
        featured: false,
        customizable: false,
        colors: ["Preto"],
        materials: ["ABS"]
    }
];