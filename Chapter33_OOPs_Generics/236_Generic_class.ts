class TestDataStorage<K> {
  private items: K[] = [];
  add(item: K): void {
    this.items.push(item);
  }
  getFirst(): K {
    return this.items[0]!;
  }
  getAll(): K[] {
    return this.items;
  }
  count(): number {
    return this.items.length;
  }
}
let statuscodeStore = new TestDataStorage<number>();
let testNameStore = new TestDataStorage<string>();
statuscodeStore.add(200);
statuscodeStore.add(404);
statuscodeStore.add(500);
testNameStore.add("Login Test");
testNameStore.add("Checkout Test");
console.log("Codes:", statuscodeStore.getAll);
console.log("First code:", statuscodeStore.getFirst);
console.log("Tests:", testNameStore.getAll);
console.log("Test count:", testNameStore.count);
/* 

Codes: [Function: getAll]
First code: [Function: getFirst]
Tests: [Function: getAll]
Test count: [Function: count]
*/
