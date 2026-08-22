const pool = require("../config/database");

const createTask = async (title, description, status, dueDate) => {
  const query = `
    INSERT INTO tasks (title, description, status, due_date)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;

  const values = [title, description, status, dueDate];

  const result = await pool.query(query, values);

  return result.rows[0];
};

const getAllTasks = async () => {
  const query = `
    SELECT *
    FROM tasks
    ORDER BY created_at DESC
  `;

  const result = await pool.query(query);

  return result.rows;
};

const getTaskById = async (id) => {
  const query = `
    SELECT *
    FROM tasks
    WHERE id = $1
  `;

  const result = await pool.query(query, [id]);

  return result.rows[0];
};

const updateTask = async (
  id,
  title,
  description,
  status,
  dueDate
) => {
  const query = `
    UPDATE tasks
    SET
      title = $1,
      description = $2,
      status = $3,
      due_date = $4,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $5
    RETURNING *
  `;

  const values = [
    title,
    description,
    status,
    dueDate,
    id
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
};

const deleteTask = async (id) => {
  const query = `
    DELETE FROM tasks
    WHERE id = $1
    RETURNING *
  `;

  const result = await pool.query(query, [id]);

  return result.rows[0];
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask
};