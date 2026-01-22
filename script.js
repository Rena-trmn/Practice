const todoInput = document.getElementById("todoInput");
const addButton = document.getElementById("addButton");
const todoList = document.getElementById("todoList");

addButton.addEventListener("click", () => {
  const todoText = todoInput.value;

  if (todoText === "") {
    return;
  }

  // liを作る
  const li = document.createElement("li");

  // チェックボックスを作る
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  // テキスト
  const span = document.createElement("span");
  span.textContent = todoText;

  // 削除ボタン
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "削除";

  // 削除処理
  deleteButton.addEventListener("click", () => {
    todoList.removeChild(li);
  });

  // チェックされたとき
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      span.classList.add("done");
      todoList.appendChild(li);
    } else {
      span.classList.remove("done");
    }
  });

  // li の中に入れる
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteButton);

  // ul に追加
  todoList.appendChild(li);

  //完了したリスト
  todoList.appendChild(li);

  // 入力欄を空に
  todoInput.value = "";
});
