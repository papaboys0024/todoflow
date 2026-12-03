'use client';
import { useState, type FormEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../store/filterSlice';
import type { RootState } from '../store/store';
import { sampleTodos, type Filter, type Todo } from '../types/todo';

const tabs: { value: Filter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행 중' },
  { value: 'completed', label: '완료' },
];

export default function TodoBoard() {
  const [todos, setTodos] = useState<Todo[]>(sampleTodos);
  const [text, setText] = useState('');
  const dispatch = useDispatch();
  const filter = useSelector((state: RootState) => state.filter.value);

  function addTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = text.trim();
    if (!title) return;
    const todo: Todo = { id: crypto.randomUUID(), text: title, isDone: false };
    setTodos(currentTodos => [...currentTodos, todo]);
    setText('');
  }

  function toggleTodo(id: string) {
    setTodos(currentTodos => currentTodos.map(todo => (
      todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
    )));
  }

  const visibleTodos = filter === 'all'
    ? todos
    : todos.filter(todo => todo.isDone === (filter === 'completed'));

  return (
    <main>
      <header><p>창업가 7기 · 프론트엔드 최종과제</p><h1>TodoFlow</h1></header>
      <form onSubmit={addTodo}>
        <label htmlFor="todo-text">새 할 일</label>
        <div className="row">
          <input id="todo-text" value={text} onChange={event => setText(event.target.value)} placeholder="예: 메뉴 사진 추가" />
          <button type="submit">추가</button>
        </div>
      </form>
      <div className="row filters" role="group" aria-label="할 일 필터">
        {tabs.map(tab => (
          <button type="button" key={tab.value} aria-pressed={filter === tab.value} onClick={() => dispatch(setFilter(tab.value))}>{tab.label}</button>
        ))}
      </div>
      {visibleTodos.length === 0 ? <p>표시할 할 일이 없어요.</p> : (
        <ul>{visibleTodos.map(todo => (
          <li key={todo.id}>
            <label><input type="checkbox" checked={todo.isDone} onChange={() => toggleTodo(todo.id)} />{todo.text}</label>
            <span>{todo.isDone ? '완료' : '진행 중'}</span>
          </li>
        ))}</ul>
      )}
    </main>
  );
}
