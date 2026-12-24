import Memo from "./memo.js";

export default class MemoRepository {
  #db;

  constructor(db) {
    this.#db = db;
  }

  async createTable() {
    await this.#run(
      "CREATE TABLE IF NOT EXISTS memos (id INTEGER PRIMARY KEY AUTOINCREMENT, content TEXT NOT NULL)",
    );
  }

  async save(content) {
    await this.#run("INSERT INTO memos (content) VALUES (?)", [content]);
  }

  async findAll() {
    const rows = await this.#all(
      "SELECT id, content FROM memos ORDER BY id ASC",
    );
    return rows.map((row) => new Memo(row.id, row.content));
  }

  async delete(id) {
    await this.#run("DELETE FROM memos WHERE id = ?", [id]);
  }

  #run(sql, params) {
    return new Promise((resolve, reject) => {
      this.#db.run(sql, params, function (err) {
        if (err) {
          reject(err);
        } else {
          resolve(this);
        }
      });
    });
  }

  #all(sql, params) {
    return new Promise((resolve, reject) => {
      this.#db.all(sql, params, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }
}
