abstract class BaseTest {
  protected testName: string;
  constructor(testName: string) {
    this.testName = testName;
  }
  abstract setup(): void;
  abstract execute(): void;
  abstract teardown(): void;
  abstract loan(): void;
  loan1(): void {
    console.log("Loan Given already!");
  }
}
class UITest extends BaseTest {
  setup(): void {
    console.log("Setup : launch browser");
  }
  execute(): void {
    console.log("Execute : click buttons, fill forms");
  }
  teardown(): void {
    console.log("Teardown: close browser");
  }
  loan(): void {
    console.log("Give Loan");
  }
}
let resultt = new UITest("API");
resultt.loan();
resultt.setup();
resultt.teardown();
/* 

Give Loan
Setup : launch browser
Teardown: close browser
*/
