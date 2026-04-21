const express = require('express');
const router = express.Router();
const tasks = require('./data');

function validateTask(body) {
  const { title, description, completed } = body;

  if (!title || typeof title !== 'string') {
    return 'El campo "title" es requerido y debe ser texto.';
  }
  if (!description || typeof description !== 'string') {
    return 'El campo "description" es requerido y debe ser texto.';
  }
  if (typeof completed !== 'boolean') {
    return 'El campo "completed" es requerido y debe ser un booleano (true/false).';
  }

  return null;
}

// Retornar todas las tareas
router.get('/tasks', (req, res) => {
  res.status(200).json({
    message: 'Tareas obtenidas correctamente.',
    tasks,
  });
});

// Retorna una sola tarea por ID
router.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res
      .status(404)
      .json({ message: `Tarea con id ${id} no encontrada.` });
  }

  res.status(200).json({
    message: 'Tarea obtenida correctamente.',
    task,
  });
});

// Crear una nueva tarea
router.post('/tasks', (req, res) => {
  const error = validateTask(req.body);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const { title, description, completed } = req.body;

  const newTask = {
    id: tasks.length + 1,
    title,
    description,
    completed,
  };

  tasks.push(newTask);

  res.status(201).json({
    message: 'Tarea creada correctamente.',
    task: newTask,
  });
});

// Actualizar una tarea existente
router.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res
      .status(404)
      .json({ message: `Tarea con id ${id} no encontrada.` });
  }

  const error = validateTask(req.body);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const { title, description, completed } = req.body;

  tasks[index] = { id, title, description, completed };

  res.status(200).json({
    message: 'Tarea actualizada correctamente.',
    task: tasks[index],
  });
});

// Eliminar una tarea por ID
router.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res
      .status(404)
      .json({ message: `Tarea con id ${id} no encontrada.` });
  }

  const [deleted] = tasks.splice(index, 1);

  res.status(200).json({
    message: 'Tarea eliminada correctamente.',
    task: deleted,
  });
});

module.exports = router;
