class Todo {
  constructor(data, templateSelector, handleCheck, handleDelete) {
    this._data = data;
    this._selectorElem = document.querySelector(templateSelector);
    this._HandleCheck = handleCheck;
    this._completed = data.completed;
    this._handleDelete = handleDelete;
  }

  _generateDate() {
    this._dueDate = new Date(this._data.date);
    if (!isNaN(this._dueDate)) {
      this._todoDate.textContent = `Due: ${this._dueDate.toLocaleString(
        "en-US",
        {
          year: "numeric",
          month: "short",
          day: "numeric",
        }
      )}`;
    }
  }

  _setEventListener() {
    this._todoCheckboxEl.addEventListener("change", () => {
    this._data.completed = !this._data.completed;
    this._HandleCheck(!this._completed); 
    this._handleDelete()
    this._remove();
  });
    
    this._todoDeleteBtn.addEventListener("click", this._itemRemove () => {
      this._todoElem.remove(); 
   });
      
  }
  _generateCheckboxEl() {
    this._todoCheckboxEl = this._todoElem.querySelector(".todo__completed");
    this._todoLabel = this._todoElem.querySelector(".todo__label");

    this._todoCheckboxEl.checked = this._data.completed;
    this._todoCheckboxEl.id = `todo-${this._data.id}`;
    this._todoLabel.setAttribute("for", `todo-${this._data.id}`);
  }


  _remove() {
    this._element.remove();

  }
  getView() {
    this._todoElem = this._selectorElem.content
      .querySelector(".todo")
      .cloneNode(true);
    const todoNameEl = this._todoElem.querySelector(".todo__name");
    this._todoDate = this._todoElem.querySelector(".todo__date");
    this._todoDeleteBtn = this._todoElem.querySelector(".todo__delete-btn");

    todoNameEl.textContent = this._data.name;
    this._generateCheckboxEl();
    this._setEventListener();
    this._generateDate();
    return this._todoElem;
  }
}
export default Todo;
