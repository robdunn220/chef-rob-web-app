export interface MenuCategory {
  name: string;
  dishes: string[];
}

/** Sample menu. Edit names or add dishes and categories here; the form updates itself. */
export const MENU: MenuCategory[] = [
  {
    name: 'Proteins',
    dishes: ['Herb roasted chicken', 'Sliced flank steak', 'Baked salmon', 'Braised short rib'],
  },
  {
    name: 'Salads',
    dishes: ['Caesar salad', 'Garden salad', 'Tomato and cucumber salad'],
  },
  {
    name: 'Vegetarian',
    dishes: ['Eggplant parmesan', 'Stuffed peppers', 'Mushroom risotto'],
  },
  {
    name: 'Carbs',
    dishes: ['Garlic mashed potatoes', 'Rice pilaf', 'Baked mac and cheese', 'Dinner rolls'],
  },
  {
    name: 'Vegetables',
    dishes: ['Roasted carrots', 'Green beans with garlic', 'Grilled asparagus'],
  },
];
