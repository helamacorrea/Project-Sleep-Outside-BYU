function resolveCategoryFile(category) {
  switch ((category || "tents").toLowerCase()) {
    case "backpacks":
      return "/json/backpacks.json";
    case "sleeping-bags":
    case "sleeping_bags":
      return "/json/sleeping-bags.json";
    case "tents":
    default:
      return "/json/tents.json";
  }
}

async function loadJson(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load ${path}`);
  }
  return response.json();
}

export default class ProductData {
  constructor() { }

  async getData(category) {
    const path = resolveCategoryFile(category);
    return loadJson(path);
  }

  async findProductById(id) {
    const categories = ["tents", "backpacks", "sleeping-bags"];
    for (const category of categories) {
      const list = await this.getData(category);
      const product = list.find((item) => item.Id === id);
      if (product) {
        return product;
      }
    }
    throw new Error(`Product with ID ${id} not found.`);
  }
}
