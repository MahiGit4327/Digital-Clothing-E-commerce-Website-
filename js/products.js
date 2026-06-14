/**
 * Products Database
 * 
 * Purpose: Complete product catalog with metadata for search and filtering
 * Features: Rich product data including keywords, specifications, and categorization
 */

const products = [
    // Women's Tops & Kurtis
    {
        id: 1,
        name: "Floral Summer Kurti",
        category: "Women",
        price: 1299,
        discount: 45,
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=700&fit=crop",
        description: "Elegant floral printed kurti perfect for summer occasions. Made with breathable cotton fabric for all-day comfort.",
        keywords: ["kurti", "women", "summer", "floral", "ethnic", "indian wear", "casual"],
        sizes: ["S", "M", "L", "XL"],
        color: "Sky Blue",
        freeDelivery: true,
        trending: true,
        popular: false,
        specs: {
            material: "100% Cotton",
            neckStyle: "Round Neck",
            pattern: "Floral Print"
        }
    },
    {
        id: 2,
        name: "Casual Striped Top for Women",
        category: "Women",
        price: 799,
        discount: 35,
        image: "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=500&h=700&fit=crop",
        description: "Comfortable striped top with a relaxed fit. Perfect for casual outings and everyday wear.",
        keywords: ["top", "women", "casual", "striped", "western wear", "tshirt"],
        sizes: ["S", "M", "L", "XL"],
        color: "White & Navy",
        freeDelivery: true,
        trending: false,
        popular: true,
        specs: {
            material: "Cotton Blend",
            neckStyle: "V-Neck",
            pattern: "Striped"
        }
    },
    {
        id: 3,
        name: "Ethnic Anarkali Kurti",
        category: "Women",
        price: 1899,
        discount: 50,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&h=700&fit=crop",
        description: "Beautiful Anarkali style kurti with intricate embroidery. Perfect for festive occasions and celebrations.",
        keywords: ["kurti", "anarkali", "women", "ethnic", "festive", "party wear", "indian"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        color: "Maroon",
        freeDelivery: false,
        trending: true,
        popular: true,
        specs: {
            material: "Rayon",
            neckStyle: "Round Neck",
            pattern: "Embroidered"
        }
    },
    {
        id: 4,
        name: "Cotton Sleeve Top",
        category: "Women",
        price: 599,
        discount: 40,
        image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&h=700&fit=crop",
        description: "Simple yet elegant cotton top with comfortable sleeves. Ideal for office and casual wear.",
        keywords: ["top", "women", "cotton", "formal", "office wear", "casual"],
        sizes: ["S", "M", "L", "XL"],
        color: "Beige",
        freeDelivery: true,
        trending: false,
        popular: false,
        specs: {
            material: "Pure Cotton",
            neckStyle: "Boat Neck",
            pattern: "Solid"
        }
    },
    {
        id: 5,
        name: "Designer Party Wear Top",
        category: "Women",
        price: 1499,
        discount: 45,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=700&fit=crop",
        description: "Stunning designer top with sequin detailing. Perfect for parties and special occasions.",
        keywords: ["top", "women", "party", "designer", "sequin", "evening wear"],
        sizes: ["S", "M", "L"],
        color: "Black",
        freeDelivery: true,
        trending: true,
        popular: false,
        specs: {
            material: "Polyester Blend",
            neckStyle: "Deep V-Neck",
            pattern: "Sequin Work"
        }
    },

    // Men's Clothing
    {
        id: 6,
        name: "Classic Men's T-Shirt",
        category: "Men",
        price: 499,
        discount: 30,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=700&fit=crop",
        description: "Premium quality cotton t-shirt with comfortable fit. Essential wardrobe staple for men.",
        keywords: ["tshirt", "men", "casual", "cotton", "basic"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        color: "Navy Blue",
        freeDelivery: true,
        trending: false,
        popular: true,
        specs: {
            material: "100% Cotton",
            neckStyle: "Crew Neck",
            pattern: "Solid"
        }
    },
    {
        id: 7,
        name: "Men's Formal Shirt",
        category: "Men",
        price: 1299,
        discount: 35,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=700&fit=crop",
        description: "Crisp formal shirt perfect for office and business meetings. Wrinkle-free fabric for easy maintenance.",
        keywords: ["shirt", "men", "formal", "office", "business"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        color: "White",
        freeDelivery: false,
        trending: false,
        popular: true,
        specs: {
            material: "Cotton Blend",
            neckStyle: "Formal Collar",
            pattern: "Solid"
        }
    },
    {
        id: 8,
        name: "Casual Checked Shirt",
        category: "Men",
        price: 899,
        discount: 40,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=700&fit=crop",
        description: "Trendy checked shirt for casual occasions. Comfortable cotton fabric with modern fit.",
        keywords: ["shirt", "men", "casual", "checked", "trendy"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        color: "Blue Check",
        freeDelivery: true,
        trending: true,
        popular: false,
        specs: {
            material: "Cotton",
            neckStyle: "Button-Down Collar",
            pattern: "Checked"
        }
    },
    {
        id: 9,
        name: "Men's Polo T-Shirt",
        category: "Men",
        price: 799,
        discount: 25,
        image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&h=700&fit=crop",
        description: "Classic polo t-shirt with collar. Perfect blend of casual and semi-formal style.",
        keywords: ["polo", "men", "tshirt", "casual", "collar"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        color: "Gray",
        freeDelivery: true,
        trending: false,
        popular: true,
        specs: {
            material: "Cotton Pique",
            neckStyle: "Polo Collar",
            pattern: "Solid"
        }
    },

    // Kids Clothing
    {
        id: 10,
        name: "Kids Cotton Hoodie",
        category: "Kids",
        price: 899,
        discount: 40,
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500&h=700&fit=crop",
        description: "Soft and comfortable hoodie for kids. Perfect for winter and cool weather.",
        keywords: ["hoodie", "kids", "winter", "warm", "casual"],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
        color: "Red",
        freeDelivery: true,
        trending: true,
        popular: true,
        specs: {
            material: "Cotton Fleece",
            neckStyle: "Hooded",
            pattern: "Solid"
        }
    },
    {
        id: 11,
        name: "Kids Printed T-Shirt",
        category: "Kids",
        price: 399,
        discount: 35,
        image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500&h=700&fit=crop",
        description: "Fun printed t-shirt for active kids. Comfortable cotton fabric that's easy to wash.",
        keywords: ["tshirt", "kids", "printed", "casual", "cartoon"],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
        color: "Yellow",
        freeDelivery: true,
        trending: false,
        popular: true,
        specs: {
            material: "100% Cotton",
            neckStyle: "Round Neck",
            pattern: "Printed"
        }
    },
    {
        id: 12,
        name: "Kids Denim Jacket",
        category: "Kids",
        price: 1499,
        discount: 45,
        image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=500&h=700&fit=crop",
        description: "Stylish denim jacket for kids. Perfect for layering in cool weather.",
        keywords: ["jacket", "kids", "denim", "winter", "trendy"],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
        color: "Blue Denim",
        freeDelivery: false,
        trending: true,
        popular: false,
        specs: {
            material: "Denim",
            neckStyle: "Shirt Collar",
            pattern: "Solid"
        }
    },
    {
        id: 13,
        name: "Girls Floral Dress",
        category: "Kids",
        price: 799,
        discount: 40,
        image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500&h=700&fit=crop",
        description: "Beautiful floral dress for girls. Perfect for parties and special occasions.",
        keywords: ["dress", "girls", "kids", "floral", "party", "festive"],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
        color: "Pink",
        freeDelivery: true,
        trending: false,
        popular: true,
        specs: {
            material: "Cotton Blend",
            neckStyle: "Round Neck",
            pattern: "Floral Print"
        }
    },

    // More Women's Ethnic Wear
    {
        id: 14,
        name: "Straight Cut Kurti Set",
        category: "Women",
        price: 1599,
        discount: 50,
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&h=700&fit=crop",
        description: "Elegant straight cut kurti with matching palazzo. Complete ethnic wear set.",
        keywords: ["kurti", "women", "ethnic", "set", "palazzo", "indian wear"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        color: "Mustard Yellow",
        freeDelivery: false,
        trending: true,
        popular: true,
        specs: {
            material: "Rayon",
            neckStyle: "V-Neck",
            pattern: "Solid"
        }
    },
    {
        id: 15,
        name: "Embroidered Festive Kurti",
        category: "Women",
        price: 2199,
        discount: 55,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&h=700&fit=crop",
        description: "Stunning embroidered kurti for festive occasions. Intricate thread work and sequin details.",
        keywords: ["kurti", "women", "festive", "embroidered", "party", "ethnic"],
        sizes: ["S", "M", "L", "XL"],
        color: "Royal Blue",
        freeDelivery: true,
        trending: true,
        popular: false,
        specs: {
            material: "Georgette",
            neckStyle: "Mandarin Collar",
            pattern: "Embroidered"
        }
    },

    // More Men's Wear
    {
        id: 16,
        name: "Men's Graphic Print T-Shirt",
        category: "Men",
        price: 599,
        discount: 40,
        image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&h=700&fit=crop",
        description: "Trendy graphic print t-shirt. Perfect for casual outings and weekend wear.",
        keywords: ["tshirt", "men", "graphic", "printed", "casual", "trendy"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        color: "Black",
        freeDelivery: true,
        trending: true,
        popular: true,
        specs: {
            material: "Cotton Jersey",
            neckStyle: "Round Neck",
            pattern: "Graphic Print"
        }
    },
    {
        id: 17,
        name: "Linen Casual Shirt",
        category: "Men",
        price: 1499,
        discount: 35,
        image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=500&h=700&fit=crop",
        description: "Premium linen shirt for summer. Breathable and comfortable for hot weather.",
        keywords: ["shirt", "men", "linen", "summer", "casual", "breathable"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        color: "Light Blue",
        freeDelivery: false,
        trending: false,
        popular: true,
        specs: {
            material: "100% Linen",
            neckStyle: "Cuban Collar",
            pattern: "Solid"
        }
    },

    // More Kids Wear
    {
        id: 18,
        name: "Boys Sports T-Shirt",
        category: "Kids",
        price: 499,
        discount: 30,
        image: "https://images.unsplash.com/photo-1622290146245-67e088c0084e?w=500&h=700&fit=crop",
        description: "Active wear t-shirt for boys. Moisture-wicking fabric perfect for sports.",
        keywords: ["tshirt", "kids", "boys", "sports", "active", "athletic"],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
        color: "Green",
        freeDelivery: true,
        trending: false,
        popular: false,
        specs: {
            material: "Polyester Blend",
            neckStyle: "Round Neck",
            pattern: "Solid"
        }
    },
    {
        id: 19,
        name: "Kids Winter Jacket",
        category: "Kids",
        price: 1799,
        discount: 50,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=700&fit=crop",
        description: "Warm padded jacket for cold weather. Water-resistant outer layer.",
        keywords: ["jacket", "kids", "winter", "warm", "padded", "waterproof"],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
        color: "Navy Blue",
        freeDelivery: false,
        trending: true,
        popular: true,
        specs: {
            material: "Polyester with Padding",
            neckStyle: "Hooded",
            pattern: "Solid"
        }
    },
    {
        id: 20,
        name: "Girls Casual Top",
        category: "Kids",
        price: 449,
        discount: 35,
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500&h=700&fit=crop",
        description: "Cute and comfortable top for girls. Perfect for everyday wear.",
        keywords: ["top", "girls", "kids", "casual", "comfortable"],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
        color: "Pink",
        freeDelivery: true,
        trending: false,
        popular: true,
        specs: {
            material: "Cotton Blend",
            neckStyle: "Round Neck",
            pattern: "Printed"
        }
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = products;
}