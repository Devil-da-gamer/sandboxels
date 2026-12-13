elements.black_acid = {
    color: ["#1a1a1a", "#0d0d0d", "#262626"],
    behavior: behaviors.LIQUID,
    category: "liquids",
    state: "liquid",
    density: 1050,
    viscosity: 1,
    reactions: {
        // Dissolves organic matter and creatures without melting walls/solids
        "plant": { elem1: null, elem2: null, chance: 0.2 },
        "wood": { elem1: null, elem2: "charcoal", chance: 0.1 },
        "meat": { elem1: null, elem2: null, chance: 0.2 },
        "human": { elem1: null, elem2: null, chance: 0.2 },
        "water": { elem1: "black_acid", elem2: "dirty_water", chance: 0.1 }
    }
};
