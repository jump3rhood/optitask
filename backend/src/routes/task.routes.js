const router = require('express').Router();
const { body, param } = require('express-validator');
const { authenticate } = require('../middleware/auth.middleware');
const ctrl = require('../controllers/task.controller');

const PRIORITIES = ['low', 'medium', 'high', 'critical'];
const STATUSES   = ['todo', 'in_progress', 'done', 'overdue', 'cancelled'];

function notBackdated(value) {
  if (!value) return true
  const deadline = new Date(value)
  deadline.setHours(0, 0, 0, 0)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (deadline < today) throw new Error('Deadline cannot be in the past')
  return true
}

const deadlineField = body('deadline')
  .optional({ nullable: true })
  .isISO8601().withMessage('Deadline must be a valid date')
  .custom(notBackdated)

const taskBody = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('priority').optional().isIn(PRIORITIES).withMessage(`Priority must be one of: ${PRIORITIES.join(', ')}`),
  body('status').optional().isIn(STATUSES).withMessage(`Status must be one of: ${STATUSES.join(', ')}`),
  deadlineField,
];

const updateBody = [
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
  body('priority').optional().isIn(PRIORITIES),
  body('status').optional().isIn(STATUSES),
  deadlineField,
];

const idParam = param('id').isInt({ min: 1 }).withMessage('Invalid task id');

router.use(authenticate);

// Bin routes MUST come before /:id to avoid param capture
router.get('/bin/list',         ctrl.listBin);
router.post('/:id/restore',     idParam, ctrl.restoreTask);
router.delete('/:id/permanent', idParam, ctrl.permanentDelete);

// Active tasks
router.get('/',       ctrl.listTasks);
router.get('/:id',    idParam, ctrl.getTask);
router.post('/',      taskBody, ctrl.createTask);
router.put('/:id',    [idParam, ...updateBody], ctrl.updateTask);
router.delete('/:id', idParam, ctrl.deleteTask);

module.exports = router;
