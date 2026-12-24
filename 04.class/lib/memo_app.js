import readline from "node:readline";
import enquirer from "enquirer";

const { Select } = enquirer;

export default class MemoApp {
  #repository;
  #options;

  constructor(repository, options) {
    this.#repository = repository;
    this.#options = options;
  }

  async run() {
    if (this.#options.length > 1) {
      console.log("Invalid option");
      return;
    }

    await this.#repository.createTable();

    if (this.#options.length === 0) {
      await this.#add();
    } else if (this.#options[0] === "l") {
      await this.#list();
    } else if (this.#options[0] === "r") {
      await this.#read();
    } else if (this.#options[0] === "d") {
      await this.#delete();
    } else {
      console.log("Invalid option");
    }
  }

  async #add() {
    const rl = readline.createInterface({
      input: process.stdin,
    });
    const lines = [];
    for await (const line of rl) {
      lines.push(line);
    }
    const content = lines.join("\n");

    if (content.trim() === "") {
      console.log("Cannot save an empty memo");
      return;
    }

    await this.#repository.save(content);
  }

  async #list() {
    const memos = await this.#repository.findAll();
    if (!this.#checkMemos(memos)) return;
    for (const memo of memos) {
      console.log(memo.firstLine);
    }
  }

  async #read() {
    const memos = await this.#repository.findAll();
    if (!this.#checkMemos(memos)) return;
    const memoId = await this.#selectMemo(
      memos,
      "Choose a note you want to see:",
    );
    const foundMemo = memos.find((memo) => memo.id === memoId);
    console.log(`\n${foundMemo.content}`);
  }

  async #delete() {
    const memos = await this.#repository.findAll();
    if (!this.#checkMemos(memos)) return;
    const memoId = await this.#selectMemo(
      memos,
      "Choose a memo you want to delete:",
    );
    await this.#repository.delete(memoId);
  }

  #checkMemos(memos) {
    if (memos.length === 0) {
      console.log("No memos found");
      return false;
    }
    return true;
  }

  async #selectMemo(memos, message) {
    const memoChoices = memos.map((memo) => ({
      message: memo.firstLine,
      value: memo.id,
    }));
    const prompt = new Select({
      name: "memo",
      message: message,
      choices: memoChoices,
    });
    return await prompt.run();
  }
}
