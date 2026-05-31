const siteData = {
    basicInfo: {
        businessName: "Farm2Home",
        slogan: "à¤¶à¤¿à¤µà¤¾à¤°à¤¾à¤¤à¥‚à¤¨ à¤¥à¥‡à¤Ÿ à¤¤à¤¾à¤Ÿà¤¾à¤¤ ...",
        whatsappNo: "816 933 4905",
        themeColor: "#1b5e20",
        logo: "./farm2home-logo.png",
        englishName: "Farm2Home"
    },
    business: {
        name: "Farm2Home",
        englishName: "Farm2Home",
        slogan: "à¤¶à¤¿à¤µà¤¾à¤°à¤¾à¤¤à¥‚à¤¨ à¤¥à¥‡à¤Ÿ à¤¤à¤¾à¤Ÿà¤¾à¤¤ ...",
        whatsapp: "816 933 4905",
        owner: "à¤¶à¥à¤°à¥€. à¤¨à¤¿à¤¤à¥€à¤¨ à¤¶à¤¿à¤µà¤¾à¤œà¥€ à¤®à¤³à¥‡à¤•à¤°",
        location: "Ajara, Kolhapur",
        deliveryAreas: ["Mumbai", "Navi Mumbai", "Ulwe", "Kokan Bhavan", "Panvel", "Uran"],
        social: {
            facebook: "#",
            instagram: "https://instagram.com/farm2home",
            youtube: "https://www.youtube.com/@Farm2Home"
        }
    },
    offerPopup: {
        active: "yes",
        title: "SUMMER à¤¬à¤‚à¤ªà¤° à¤§à¤®à¤¾à¤•à¤¾ ..",
        message: "à¤¸à¤°à¥à¤µ à¤‰à¤¤à¥à¤ªà¤¾à¤¦à¤¨à¤¾à¤µà¤° 5% à¤–à¤¾à¤¸ à¤¸à¥‚à¤Ÿ ..\nà¤¤à¥à¤µà¤°à¤¾ à¤•à¤°à¤¾ !!"
    },
    categories: [
        { id: "all", name: "à¤¸à¤°à¥à¤µ à¤‰à¤¤à¥à¤ªà¤¾à¤¦à¤¨à¥‡" },
        { id: "veg", name: "à¤­à¤¾à¤œà¥€à¤ªà¤¾à¤²à¤¾ (Veg)" },
        { id: "fruit", name: "à¤¤à¤¾à¤œà¥€ à¤«à¤³à¥‡ (Fruits)" },
        { id: "dry", name: "à¤¸à¥à¤•à¤¾ à¤®à¥‡à¤µà¤¾ (Dry Fruits)" }
    ],
    products: [
        {
            id: 1,
            name: "à¤®à¥‡à¤¥à¥€ à¤­à¤¾à¤œà¥€",
            category: "veg",
            price: 50,
            unit: "à¤œà¥à¤¡à¥€",
            image: "https://gavathishetmal.com/assets/img_895369.webp",
            description: "à¤¤à¤¾à¤œà¥€ à¤†à¤£à¤¿ à¤¨à¥ˆà¤¸à¤°à¥à¤—à¤¿à¤•à¤°à¥€à¤¤à¥à¤¯à¤¾ à¤ªà¤¿à¤•à¤µà¤²à¥‡à¤²à¥€ à¤®à¥‡à¤¥à¥€ à¤­à¤¾à¤œà¥€.",
            badge: "à¤¤à¤¾à¤œà¥€"
        },
        {
            id: 2,
            name: "à¤šà¤•à¤¾à¤µà¤¤ à¤­à¤¾à¤œà¥€",
            category: "veg",
            price: 20,
            unit: "à¤œà¥à¤¡à¥€",
            image: "https://gavathishetmal.com/assets/img_368297.webp",
            description: "à¤¶à¥à¤¦à¥à¤§ à¤—à¤¾à¤µà¤°à¤¾à¤¨ à¤šà¤µ à¤…à¤¸à¤²à¥‡à¤²à¥€ à¤šà¤•à¤¾à¤µà¤¤ à¤­à¤¾à¤œà¥€."
        },
        {
            id: 3,
            name: "à¤¹à¤¾à¤ªà¥‚à¤¸ à¤†à¤‚à¤¬à¤¾",
            category: "fruit",
            price: 800,
            unit: "à¤¡à¤à¤¨",
            image: "https://gavathishetmal.com/assets/img_114202.webp",
            description: "à¤…à¤¸à¥à¤¸à¤² à¤•à¥‹à¤•à¤£à¥€ à¤¹à¤¾à¤ªà¥‚à¤¸ à¤†à¤‚à¤¬à¤¾, à¤—à¥‹à¤¡ à¤†à¤£à¤¿ à¤°à¤¸à¤¾à¤³.",
            badge: "Best Seller"
        },
        {
            id: 4,
            name: "à¤•à¤¾à¤œà¥‚à¤—à¤°",
            category: "dry",
            price: 450,
            unit: "500g",
            image: "https://gavathishetmal.com/assets/img_458979.webp",
            description: "à¤‰à¤¤à¥à¤¤à¤® à¤ªà¥à¤°à¤¤à¥€à¤šà¥‡ à¤†à¤£à¤¿ à¤¤à¤¾à¤œà¥‡ à¤•à¤¾à¤œà¥‚à¤—à¤°."
        },
        {
            id: 5,
            name: "à¤«à¤£à¤¸",
            category: "fruit",
            price: 300,
            unit: "à¤¨à¤—",
            image: "https://gavathishetmal.com/assets/img_939729.webp",
            description: "à¤¨à¤¿à¤¸à¤°à¥à¤—à¤¦à¤¤à¥à¤¤ à¤—à¥‹à¤¡à¥€ à¤…à¤¸à¤²à¥‡à¤²à¤¾ à¤¤à¤¾à¤œà¤¾ à¤«à¤£à¤¸."
        }
    ]
};

export default siteData;



// Override with Admin Panel configurations if they exist
try {
    const config = JSON.parse(localStorage.getItem('siteConfig'));
    if (config) {
        siteData.business.name = config.name;
        siteData.business.whatsapp = config.whatsapp;
        siteData.business.slogan = config.slogan;
        siteData.basicInfo.businessName = config.name;
        siteData.basicInfo.whatsappNo = config.whatsapp;
        siteData.basicInfo.slogan = config.slogan;
    }
} catch (e) {}
