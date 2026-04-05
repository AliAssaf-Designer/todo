export const fakeFetchTodos = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const stored = localStorage.getItem("tasks") || "[]";
      if (!stored) {
        resolve([]);
        return;
      }
      try {
        const data = stored ? JSON.parse(stored) : [];
        resolve(Array.isArray(data) ? data : []);
      } catch {
        resolve([]);
      }
    }, 500);
  });
};

export const fakeAddTodo = (todo) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(todo);
    }, 500);
  });
};
