const express=require('express');
const router=express.Router();
const todo=require('../controllers/todo');

router.get('/',todo.homeController);
router.get('/add-todo',todo.addTodohomeController);
router.get('/update-todo',todo.updateTodoFormController);
router.get('/Delete-todo',todo.DeleteTodopagecontroller);
router.post('/add-todo',todo.addTodocontroller);
router.post('/update-todo/:id',todo.updateTodoController);
router.get('/confirm-delete',todo.DeleteTodocontroller);
module.exports=router;