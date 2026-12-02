export type MenuCategory =
  | "Starters"
  | "Mains"
  | "Breakfast"
  | "Lunch"
  | "Dinner"
  | "Grills"
  | "Coffee"
  | "Drinks"
  | "Desserts";


export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  image: string;
  popular?: boolean;
  seasonal?: boolean;
  dietary: ("Vegetarian" | "Vegan" | "Gluten-Free" | "Spicy" | "Halal")[];
  allergens: string[];
  customizations: string[];
}

export const MENU_ITEMS: MenuItem[] = [
  // ================= BREAKFAST (7 Items) =================
  {
    id: "b1",
    name: "Akara, Pap (Ogi) & Crispy Plantain",
    description:
      "Golden whipped black-eyed pea fritters served with silky fermented yellow corn pudding, sweet fried plantain, and spicy ata din-din sauce.",
    price: "₦4,500",
    category: "Breakfast",
    image: "/images/Pap and Akara.jpeg",
    popular: true,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["Extra Akara (+₦1,000)", "Add Fried Egg (+₦800)", "Honey or Sugar on Side"],
  },
  {
    id: "b2",
    name: "Yam & Egg Sauce Royale",
    description:
      "Boiled Puna yam slices paired with rich scrambled eggs simmered in plum tomatoes, scotch bonnet, sweet bell peppers, and smoked mackerel flakes.",
    price: "₦5,200",
    category: "Breakfast",
    image: "/images/Our yam and egg sauce is ready.jpeg",
    dietary: ["Gluten-Free", "Halal"],
    allergens: ["Eggs", "Fish"],
    customizations: ["Fried Yam Instead", "Omit Fish (Vegetarian)", "Mild or Extra Spicy"],
  },
  {
    id: "b3",
    name: "Steamed Moi-Moi & Custard Bowl",
    description:
      "Leaf-wrapped spiced bean pudding studded with boiled egg and corned beef, paired with warm creamy vanilla custard.",
    price: "₦4,800",
    category: "Breakfast",
    image: "/images/Moi Moi with Ogi Recipe.jpeg",
    dietary: ["Gluten-Free", "Halal"],
    allergens: ["Eggs", "Dairy"],
    customizations: ["Plain Vegetarian Moi-Moi", "Extra Boiled Egg (+₦600)", "Evaporated Milk on Side"],
  },
  {
    id: "b4",
    name: "Agege Bread & Suya Omelette Toastie",
    description:
      "Thick-cut warm Agege bread stuffed with a three-egg masala omelette, shredded beef suya, melted cheddar, and spicy mayo.",
    price: "₦5,500",
    category: "Breakfast",
    image: "/images/suya.jpg",
    popular: true,
    dietary: ["Spicy", "Halal"],
    allergens: ["Gluten (Wheat)", "Eggs", "Dairy", "Peanuts"],
    customizations: ["Chicken Suya Swap", "No Cheese", "Extra Yaji Dusting"],
  },
  {
    id: "b5",
    name: "Masa (Waina) & Spicy Miyan Taushe",
    description:
      "Soft fermented Northern rice cakes pan-seared to golden edges, served with rich pumpkin-peanut stew and tender diced beef.",
    price: "₦5,000",
    category: "Breakfast",
    image: "/images/Masa & miyan taushe.jpeg",
    seasonal: true,
    dietary: ["Gluten-Free", "Halal"],
    allergens: ["Peanuts"],
    customizations: ["Vegetarian (No Beef)", "Extra 3 Pieces of Masa (+₦1,200)", "Add Yaji Spice"],
  },
  {
    id: "b6",
    name: "Plantain Frittata & Avocado Smash",
    description:
      "Oven-baked sweet ripe plantain and farm egg frittata loaded with bell peppers, spinach, and fresh Abuja Hass avocado slices.",
    price: "₦5,800",
    category: "Breakfast",
    image: "/images/Breakfast goals 😋.jpeg",
    dietary: ["Vegetarian", "Gluten-Free", "Halal"],
    allergens: ["Eggs"],
    customizations: ["Add Grilled Chicken Strips (+₦1,500)", "Chili Flakes on Side"],
  },
  {
    id: "b7",
    name: "Abuja Full English & Naija Fusion",
    description:
      "Two sunny-side eggs, beef sausages, baked beans, grilled tomatoes, toasted brioche, and a side of crispy spiced potatoes.",
    price: "₦7,500",
    category: "Breakfast",
    image: "/images/Miguels cookingwithfire.jpeg",
    dietary: ["Halal"],
    allergens: ["Gluten (Wheat)", "Eggs"],
    customizations: ["Scrambled or Poached Eggs", "Swap Potatoes for Dodo", "Chicken Sausages"],
  },

  // ================= LUNCH (8 Items) =================
  {
    id: "l1",
    name: "Firewood Smoked Jollof & Quarter Chicken",
    description:
      "Signature party-style smoky long-grain rice served with spicy marinated grilled chicken, caramelized dodo, and house coleslaw.",
    price: "₦8,500",
    category: "Lunch",
    image: "/images/Smoky Nigerian Jollof Rice & Chicken  Party Recipe.jpeg",
    popular: true,
    dietary: ["Halal"],
    allergens: ["Eggs (in coleslaw)", "Mustard"],
    customizations: ["Swap Chicken for Turkey (+₦2,000)", "No Coleslaw (Gluten-Free)", "Extra Plantain (+₦1,000)"],
  },
  {
    id: "l2",
    name: "Abuja Native Fisherman Okra & Poundo",
    description:
      "Freshly chopped okra simmered in palm oil with prawns, periwinkle, stockfish, and crayfish, served with smooth pounded yam.",
    price: "₦10,500",
    category: "Lunch",
    image: "/images/Seafood Okra Soup (1).jpeg",
    seasonal: true,
    dietary: ["Gluten-Free"],
    allergens: ["Shellfish", "Fish"],
    customizations: ["Swap Poundo for Eba or Wheat", "Extra Prawns (+₦2,500)", "Pepper Level: Mild / Hot"],
  },
  {
    id: "l3",
    name: "Coconut Fried Rice & Peppered Turkey",
    description:
      "Fragrant basmati rice wok-tossed in fresh coconut milk with sweet corn, diced carrots, green peas, and jumbo peppered turkey wing.",
    price: "₦9,800",
    category: "Lunch",
    image: "/images/Coconut Rice with Fried Chicken and Turkey!.jpeg",
    popular: true,
    dietary: ["Gluten-Free", "Halal"],
    allergens: ["Tree Nuts (Coconut)"],
    customizations: ["Swap Turkey for Grilled Croaker", "Add Moi-Moi (+₦1,200)", "Extra Pepper Sauce"],
  },
  {
    id: "l4",
    name: "Egusi Melon Soup & Pounded Yam",
    description:
      "Rich ground melon seed soup simmered with bitterleaf, stockfish, and tender goat meat, served with fluffy hand-pounded yam.",
    price: "₦9,200",
    category: "Lunch",
    image: "/images/gizzard.jpg",
    dietary: ["Gluten-Free", "Halal"],
    allergens: ["Seeds", "Fish (Stockfish)"],
    customizations: ["Beef Instead of Goat Meat", "Swap Poundo for Amala or Garri", "Add Dry Fish (+₦1,500)"],
  },
  {
    id: "l5",
    name: "Asun Spicy Goat Meat Rice Bowl",
    description:
      "Steamed herb-infused white rice topped with smoky peppered roasted goat meat (Asun), grilled bell peppers, and sweet fried plantain.",
    price: "₦8,800",
    category: "Lunch",
    image: "/images/suya.jpg",
    popular: true,
    dietary: ["Gluten-Free", "Spicy", "Halal"],
    allergens: ["None"],
    customizations: ["Jollof Rice Base (+₦500)", "Mild Spice Level", "Extra Asun Portion (+₦2,500)"],
  },
  {
    id: "l6",
    name: "Oha Soup & Fufu Platter",
    description:
      "Traditional Eastern Nigerian cocoyam-thickened soup finished with tender Oha leaves, assorted beef, and fresh periwinkle.",
    price: "₦9,000",
    category: "Lunch",
    image: "/images/946952259135329726.jpeg",
    dietary: ["Gluten-Free"],
    allergens: ["Shellfish", "Fish"],
    customizations: ["Swap Fufu for Semovita or Poundo", "Boneless Beef Only"],
  },
  {
    id: "l7",
    name: "Grilled Chicken Caesar & Avocados Salad",
    description:
      "Crisp romaine lettuce, charcoal-grilled suya chicken breast, ripe avocado, shaved parmesan, and garlic croutons in creamy dressing.",
    price: "₦7,800",
    category: "Lunch",
    image: "/images/Chicken Avocado Caesar Salad (High-Protein Healthy Dinner).jpeg",
    dietary: ["Halal"],
    allergens: ["Gluten (Croutons)", "Dairy", "Eggs", "Fish (Anchovy)"],
    customizations: ["Omit Croutons (Gluten-Free)", "Dressing on the Side", "Sub Grilled Prawns (+₦2,000)"],
  },
  {
    id: "l8",
    name: "Ewa Agoyin & Caramelized Plantain",
    description:
      "Velvety mashed honey beans topped with dark, smoky roasted chili-onion Agoyin sauce and golden fried ripe plantains.",
    price: "₦6,200",
    category: "Lunch",
    image: "/images/825073594226853927.jpeg",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free", "Spicy"],
    allergens: ["None"],
    customizations: ["Add Soft Agege Bread (+₦800)", "Add Fried Fish (+₦2,000)", "Sauce on Side"],
  },

  // ================= DINNER (7 Items) =================
  {
    id: "d1",
    name: "Ofada Rice & Designer Ayamase Stew",
    description:
      "Aromatic unpolished local Ofada rice served in a traditional leaf wrap with bleached palm-oil green pepper sauce, assorted meats, and boiled egg.",
    price: "₦9,500",
    category: "Dinner",
    image: "/images/Ofada rice, a traditional Yoruba delicacy, got its….jpeg",
    popular: true,
    dietary: ["Gluten-Free", "Spicy", "Halal"],
    allergens: ["Eggs", "Fish (Crayfish)"],
    customizations: ["Beef Only (No Assorted)", "Extra Boiled Egg (+₦600)", "Add Fried Plantain (+₦1,000)"],
  },
  {
    id: "d2",
    name: "Efo Riro & Herb-Roasted Tilapia",
    description:
      "Savory Yoruba spinach stew cooked with locust beans (iru) and ground melon seeds, paired with a whole oven-roasted tilapia.",
    price: "₦11,500",
    category: "Dinner",
    image: "/images/Lunch is ready vegetable soup.jpeg",
    dietary: ["Gluten-Free", "Halal"],
    allergens: ["Fish", "Seeds"],
    customizations: ["Add Amala or Semovita (+₦1,200)", "Boneless Fillet Option"],
  },
  {
    id: "d3",
    name: "Abula: Amala, Ewedu & Gbegiri",
    description:
      "Silky yam flour Amala served with velvety jute-leaf Ewedu, slow-cooked bean soup (Gbegiri), and rich buka-style beef stew.",
    price: "₦8,500",
    category: "Dinner",
    image: "/images/Amala , gbegiri , ewedu and some proteins.jpeg",
    popular: true,
    dietary: ["Gluten-Free", "Halal"],
    allergens: ["None"],
    customizations: ["Add Goat Meat (+₦1,500)", "Extra Ewedu & Gbegiri"],
  },
  {
    id: "d4",
    name: "Edikang Ikong & Goat Meat Feast",
    description:
      "Nutritious Calabar vegetable soup packed with waterleaf, fluted pumpkin leaves (ugwu), dry fish, and slow-braised goat meat.",
    price: "₦10,200",
    category: "Dinner",
    image: "/images/Amala, ewedu and gbegiri (1).jpeg",
    dietary: ["Gluten-Free", "Halal"],
    allergens: ["Fish", "Shellfish"],
    customizations: ["Choice of Poundo, Eba, or Wheat", "Extra Vegetable Portion"],
  },
  {
    id: "d5",
    name: "Banga Soup & Fresh Catfish",
    description:
    "Delta-style rich palm fruit extract soup infused with aromatic oburunbebe spices and fresh point-and-kill catfish steaks.",
    price: "₦11,800",
    category: "Dinner",
    image: "/images/A beautifully styled catfish pepper soup served in….jpeg",
    seasonal: true,
    dietary: ["Gluten-Free", "Spicy"],
    allergens: ["Fish", "Shellfish"],
    customizations: ["Served with Starch or Poundo", "Mild Pepper Option"],
    },
    {
    id: "d6",
    name: "Suya-Crusted Lamb Chops & Jollof Risotto",
    description:
    "Three tender prime lamb chops crusted in roasted groundnut yaji spice, served over creamy smoked jollof risotto and charred asparagus.",
    price: "₦16,500",
    category: "Dinner",
    image: "/images/suya.jpg",
    popular: true,
    dietary: ["Gluten-Free", "Halal"],
    allergens: ["Peanuts", "Dairy"],
    customizations: ["Medium-Rare or Well-Done", "Swap Risotto for Garlic Mashed Yam"],
    },
    {
    id: "d7",
    name: "Grilled Vegetable & Mushroom Jollof Bowl",
    description:
    "Charred oyster mushrooms, zucchini, and sweet bell peppers served over smoky firewood jollof rice with avocado crema.",
    price: "₦7,800",
    category: "Dinner",
    image: "/images/607845280988855842.jpeg",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["Add Crispy Tofu (+₦1,200)", "Extra Avocado"],
    },
    // ================= GRILLS (7 Items) =================
    {
    id: "g1",
    name: "Charcoal-Grilled Croaker Fish",
    description:
    "Whole fresh croaker marinated for 12 hours in local herbs, ginger, and chili, served with crispy yam chips and fiery pepper sauce.",
    price: "₦12,000",
    category: "Grills",
    image: "/images/304767099782024304.jpeg",
    popular: true,
    dietary: ["Gluten-Free", "Spicy", "Halal"],
    allergens: ["Fish"],
    customizations: ["Swap Yam for Fried Plantain", "Sauce on the Side", "Large Family Size (+₦4,000)"],
    },
    {
    id: "g2",
    name: "RoseChops Suya Beef Platter",
    description:
    "Thinly sliced prime beef tenderloin skewers coated in roasted kuli-kuli groundnut spice, served with fresh red onions, tomatoes, and cabbage.",
    price: "₦7,500",
    category: "Grills",
    image: "/images/suya.jpg",
    popular: true,
    dietary: ["Gluten-Free", "Spicy", "Halal"],
    allergens: ["Peanuts (Groundnut)"],
    customizations: ["Extra Yaji Spice Packet", "Half Chicken / Half Beef Mix", "No Onions"],
    },
    {
    id: "g3",
    name: "Crispy Pepper Gizzard Skewers (Gizdodo)",
    description:
    "Char-grilled chicken gizzards and sweet ripe plantain cubes glazed in a rich scotch bonnet, onion, and bell pepper reduction.",
    price: "₦6,500",
    category: "Grills",
    image: "/images/gizzard.jpg",
    popular: true,
    dietary: ["Gluten-Free", "Spicy", "Halal"],
    allergens: ["None"],
    customizations: ["Gizzard Only (No Plantain)", "Mild Spice", "Extra Glaze Sauce"],
    },
    {
    id: "g4",
    name: "Charcoal Spatchcock Half Chicken",
    description:
    "Free-range chicken flattened and slow-grilled over hardwood embers with lemon-herb and suya butter glaze, served with sweet corn on the cob.",
    price: "₦9,500",
    category: "Grills",
    image: "/images/25K views · 317 reactions _ Charcoal Spatchcocked….jpeg",
    dietary: ["Gluten-Free", "Halal"],
    allergens: ["Dairy (Herb Butter)"],
    customizations: ["Dairy-Free Olive Oil Marinade", "Add French Fries (+₦1,500)", "Hot Pepper Dip"],
    },
    {
    id: "g5",
    name: "Jumbo Tiger Prawns & Bole (Roasted Plantain)",
    description:
    "Six garlic-chili charcoal-grilled tiger prawns paired with smoky roasted ripe plantain (Bole) and Port Harcourt style palm-oil fish sauce.",
    price: "₦14,500",
    category: "Grills",
    image: "/images/croakedsmokyfish.jpg",
    seasonal: true,
    dietary: ["Gluten-Free", "Spicy"],
    allergens: ["Shellfish", "Fish"],
    customizations: ["Swap Bole for Yam Chips", "Garlic Butter Sauce Instead"],
    },
    {
    id: "g6",
    name: "Smoky Asun & Ram Suya Combo",
    description:
    "A carnivore's favorite combining flame-licked peppered goat meat (Asun) with tender spiced ram skewers and grilled plantains.",
    price: "₦11,000",
    category: "Grills",
    image: "/images/SOUL TASTE 🌶 Good Food Always! shared a post on… (1).jpeg",
    dietary: ["Gluten-Free", "Spicy", "Halal"],
    allergens: ["Peanuts"],
    customizations: ["Extra Spicy Yaji", "Add Fried Yam (+₦1,200)"],
    },
    {
    id: "g7",
    name: "RoseChops Ultimate Grill Platter (For 4)",
    description:
    "Whole grilled croaker, half spatchcock chicken, beef suya skewers, peppered gizzards, yam chips, dodo, and three house dipping sauces.",
    price: "₦34,000",
    category: "Grills",
    image: "/images/Miguels cookingwithfire.jpeg",
    popular: true,
    dietary: ["Gluten-Free", "Halal"],
    allergens: ["Fish", "Peanuts"],
    customizations: ["Substitute Extra Chicken for Fish", "All Sauces on Side"],
    },
    // ================= COFFEE (7 Items) =================
    {
    id: "c1",
    name: "Mambilla Highland Spiced Latte",
    description:
    "Single-origin Nigerian Mambilla Plateau espresso steamed with velvety milk and a hint of warm cinnamon and nutmeg.",
    price: "₦3,500",
    category: "Coffee",
    image: "/images/994662267673870522.jpeg",
    seasonal: true,
    dietary: ["Vegetarian", "Gluten-Free"],
    allergens: ["Dairy"],
    customizations: ["Oat or Soy Milk (Vegan)", "Iced or Hot", "Extra Espresso Shot (+₦800)"],
    },
    {
    id: "c2",
    name: "Zobo-Infused Cold Brew Tonic",
    description:
    "18-hour cold-brewed Nigerian Arabica coffee layered over sparkling hibiscus-ginger reduction and fresh orange peel.",
    price: "₦3,800",
    category: "Coffee",
    image: "/images/zobo.jpg",
    popular: true,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["Less Sweet", "Add Mint Sprig"],
    },
    {
    id: "c3",
    name: "Double Espresso Macchiato",
    description:
    "Rich, full-bodied double shot of dark-roasted Mambilla beans marked with a dollop of micro-foamed milk.",
    price: "₦2,500",
    category: "Coffee",
    image: "/images/How to Make Cold Brew Jamaica Hibiscus Iced Tea.jpeg",
    dietary: ["Vegetarian", "Gluten-Free"],
    allergens: ["Dairy"],
    customizations: ["Oat Milk Foam (Vegan)", "Black Americano Style"],
    },
    {
    id: "c4",
    name: "Salted Palm-Sugar Caramel Cappuccino",
    description:
    "Bold espresso topped with thick steamed milk foam and drizzled with house-made Nigerian palm-sugar caramel.",
    price: "₦3,600",
    category: "Coffee",
    image: "/images/jay-wennington-N_Y88TWmGwA-unsplash.jpg",
    popular: true,
    dietary: ["Vegetarian", "Gluten-Free"],
    allergens: ["Dairy"],
    customizations: ["Almond or Oat Milk", "Iced Option", "Extra Caramel Drizzle"],
    },
    {
    id: "c5",
    name: "Nigerian Cocoa & Espresso Mocha",
    description:
    "Single-origin Ondo dark chocolate melted into hot espresso with steamed milk and cocoa powder dusting.",
    price: "₦3,900",
    category: "Coffee",
    image: "/images/zobo.jpg",
    dietary: ["Vegetarian", "Gluten-Free"],
    allergens: ["Dairy"],
    customizations: ["Vegan Oat Milk", "Whipped Cream Topping (+₦500)"],
    },
    {
    id: "c6",
    name: "Tiger Nut Milk Iced Flat White",
    description:
    "Double ristretto poured over chilled, creamy cold-pressed tiger nut milk (Kunun Aya) for a naturally sweet dairy-free lift.",
    price: "₦4,000",
    category: "Coffee",
    image: "/images/zobo.jpg",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["Add Cinnamon Dust", "Extra Shot (+₦800)"],
    },
    {
    id: "c7",
    name: "Cardamom & Clove Turkish-Style Brew",
    description:
    "Finely ground Mambilla coffee simmered slowly with crushed green cardamom pods and cloves for an aromatic finish.",
    price: "₦3,200",
    category: "Coffee",
    image: "/images/zobo.jpg",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["Sweetened with Honey", "Unsweetened"],
    },
    // ================= DRINKS (7 Items) =================
    {
    id: "dr1",
    name: "Hibiscus & Ginger Zobo Cooler",
    description:
    "Chilled infused hibiscus flower drink slow-brewed with fresh pineapple chunks, cloves, and crushed ginger root.",
    price: "₦2,500",
    category: "Drinks",
    image: "/images/zobo.jpg",
    popular: true,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["Unsweetened", "Add Fresh Mint Leaves", "1-Liter Pitcher (+₦3,500)"],
    },
    {
    id: "dr2",
    name: "Tiger Nut & Date Milk (Kunun Aya)",
    description:
    "Creamy cold-pressed tiger nuts blended with sweet Medjool dates, fresh coconut milk, and a touch of ginger.",
    price: "₦3,000",
    category: "Drinks",
    image: "/images/zobo.jpg",
    popular: true,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["Tree Nuts (Coconut)"],
    customizations: ["Extra Chilled", "No Ginger"],
    },
    {
    id: "dr3",
    name: "Chapman Lagos Classic",
    description:
    "Nigeria's iconic non-alcoholic cocktail blending grenadine, citrus sodas, aromatic bitters, cucumber ribbons, and fresh lemon.",
    price: "₦3,200",
    category: "Drinks",
    image: "/images/zobo.jpg",
    popular: true,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["Less Sweet", "1.5L Sharing Jug (+₦4,500)"],
    },
    {
    id: "dr4",
    name: "Fresh Pineapple, Mint & Ginger Press",
    description:
    "100% cold-pressed sweet Nigerian pineapple juice shaken with garden mint leaves and fiery fresh ginger.",
    price: "₦2,800",
    category: "Drinks",
    image: "/images/zobo.jpg",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["No Ice", "Mild Ginger"],
    },
    {
    id: "dr5",
    name: "Tamarind & Honey Refresher (Tsamiya)",
    description:
    "Tangy Northern Nigerian tamarind pulp steeped with wildflower honey, lime juice, and cracked ice.",
    price: "₦2,700",
    category: "Drinks",
    image: "/images/zobo.jpg",
    seasonal: true,
    dietary: ["Vegetarian", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["Agave Swap (Vegan)", "Sparkling Water Top-Up"],
    },
    {
    id: "dr6",
    name: "Fresh Palm Wine (Chilled Calabash)",
    description:
    "Naturally sweet, freshly tapped morning palm sap served chilled in a traditional calabash cup.",
    price: "₦3,500",
    category: "Drinks",
    image: "/images/zobo.jpg",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["1-Liter Bottle (+₦3,000)"],
    },
    {
    id: "dr7",
    name: "Watermelon & Hibiscus Fizz",
    description:
    "Juicy pressed watermelon blended with concentrated Zobo syrup, fresh lime, and sparkling soda.",
    price: "₦3,000",
    category: "Drinks",
    image: "/images/zobo.jpg",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["No Soda (Still Juice)", "Extra Lime"],
    },
    // ================= DESSERTS (7 Items) =================
    {
    id: "ds1",
    name: "Spiced Puff-Puff & Caramel Dip",
    description:
    "Warm, pillowy Nigerian sweet dough balls dusted with cinnamon sugar, served with salted palm-sugar caramel and vanilla bean ice cream.",
    price: "₦4,000",
    category: "Desserts",
    image: "/images/gizzard.jpg",
    popular: true,
    dietary: ["Vegetarian"],
    allergens: ["Gluten (Wheat)", "Dairy", "Eggs"],
    customizations: ["Chocolate Drizzle Instead", "Omit Ice Cream (Vegan)"],
    },
    {
    id: "ds2",
    name: "Ondo Dark Chocolate Lava Cake",
    description:
    "Warm molten chocolate cake crafted from 70% single-origin Ondo cocoa, served with roasted groundnut crumble and vanilla gelato.",
    price: "₦5,500",
    category: "Desserts",
    image: "/images/gizzard.jpg",
    popular: true,
    dietary: ["Vegetarian"],
    allergens: ["Gluten (Wheat)", "Dairy", "Eggs", "Peanuts"],
    customizations: ["Omit Peanut Crumble", "Add Fresh Strawberries (+₦1,000)"],
    },
    {
    id: "ds3",
    name: "Caramelized Plantain & Coconut Tart",
    description:
    "Flaky golden pastry filled with velvety coconut custard and topped with rum-free brown-sugar caramelized ripe plantain slices.",
    price: "₦4,500",
    category: "Desserts",
    image: "/images/664773595052288700.jpeg",
    dietary: ["Vegetarian"],
    allergens: ["Gluten (Wheat)", "Dairy", "Eggs", "Tree Nuts (Coconut)"],
    customizations: ["Add Scoop of Vanilla Ice Cream (+₦1,000)"],
    },
    {
    id: "ds4",
    name: "Zobo-Poached Pear & Hibiscus Sorbet",
    description:
    "Ripe conference pear slow-poached in spiced hibiscus and clove syrup, served alongside a refreshing Zobo sorbet.",
    price: "₦4,200",
    category: "Desserts",
    image: "/images/zobo.jpg",
    seasonal: true,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["None"],
    customizations: ["Add Toasted Coconut Flakes"],
    },
    {
    id: "ds5",
    name: "Chin-Chin Cheesecake Parfait",
    description:
    "Layers of whipped cream cheese mousse, spiced crunchy Nigerian chin-chin biscuit crumble, and mango passionfruit compote.",
    price: "₦4,800",
    category: "Desserts",
    image: "/images/gizzard.jpg",
    popular: true,
    dietary: ["Vegetarian"],
    allergens: ["Gluten (Wheat)", "Dairy"],
    customizations: ["Extra Chin-Chin Crunch", "Berry Compote Swap"],
    },
    {
    id: "ds6",
    name: "Coconut & Tiger Nut Rice Pudding",
    description:
    "Creamy slow-simmered short-grain rice pudding infused with tiger nut milk, nutmeg, and toasted coconut chips.",
    price: "₦3,800",
    category: "Desserts",
    image: "/images/zobo.jpg",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    allergens: ["Tree Nuts (Coconut)"],
    customizations: ["Served Warm or Chilled", "Add Sliced Mango"],
    },
    {
    id: "ds7",
    name: "Suya-Spiced Chocolate Truffle Box (4 Pcs)",
    description:
    "Artisanal dark chocolate truffles dusted with a subtle sweet-heat blend of roasted cocoa nibs, ginger, and cayenne.",
    price: "₦4,500",
    category: "Desserts",
    image: "/images/Izzy Ero on Instagram_ “Suya without News paper is….jpeg",
    dietary: ["Vegetarian", "Gluten-Free"],
    allergens: ["Dairy", "Soy"],
    customizations: ["Gift Box Ribbon Wrap", "Mild Spice Truffles"],
    },
];

export const REVIEWS = [
  {
    id: "r1",
    author: "Tunde A.",
    rating: "★★★★★",
    comment:
      "Easily deserves its 4.5-star rating. The grilled croaker and Ofada stew at RoseChops are unmatched in Wuse 2.",
    source: "Google Review",
  },
  {
    id: "r2",
    author: "Amaka N.",
    rating: "★★★★★",
    comment:
      "Love that they have clear dietary tags and authentic Kunun Aya. Great ambiance for dinner with friends.",
    source: "Google Review",
  },
  {
    id: "r3",
    author: "Ibrahim M.",
    rating: "★★★★☆",
    comment:
      "Consistent food quality every time I visit. The Suya platter and Mambilla coffee are my go-to orders.",
    source: "Google Review",
  },
  {
    id: "r4",
    author: "Chidinma O.",
    rating: "★★★★★",
    comment:
      "The firewood smoky Jollof tastes just like a Lagos party! Warm staff and very fast table service.",
    source: "Google Review",
  },
  {
    id: "r5",
    author: "Sadiq B.",
    rating: "★★★★★",
    comment:
      "Brought my family here on Sunday afternoon—the Ultimate Grill Platter fed all four of us with leftovers.",
    source: "Google Review",
  },
  {
    id: "r6",
    author: "Zainab K.",
    rating: "★★★★☆",
    comment:
      "Best Spiced Puff-Puff and caramel dip in Abuja. Gets busy on Friday nights, so definitely book ahead!",
    source: "Google Review",
  },
];
