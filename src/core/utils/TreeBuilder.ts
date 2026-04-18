// src/core/utils/TreeBuilder.ts

export interface TreeNode {
  unique_technical_name: string;
  parent_utn: string | null;
  children?: TreeNode[];
  [key: string]: any;
}

export class TreeBuilder {
  /**
   * Превращает плоский массив в дерево на основе UTN
   */
  public static build(items: any[], rootParent: string | null = null): TreeNode[] {
    const map: { [key: string]: any } = {};
    const tree: TreeNode[] = [];

    // 1. Создаем карту объектов
    items.forEach(item => {
      map[item.unique_technical_name] = { ...item, children: [] };
    });

    // 2. Распределяем по родителям
    items.forEach(item => {
      const parentUtn = item.parent_utn;
      if (parentUtn && map[parentUtn]) {
        map[parentUtn].children.push(map[item.unique_technical_name]);
      } else if (!parentUtn || parentUtn === rootParent) {
        // Если родителя нет или он равен корневому — это корень дерева
        tree.push(map[item.unique_technical_name]);
      }
    });

    return tree;
  }
}
