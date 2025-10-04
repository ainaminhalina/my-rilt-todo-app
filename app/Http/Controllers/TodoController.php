<?php

namespace App\Http\Controllers;

use App\Models\Todo;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;

class TodoController extends Controller
{
    public function index()
    {
        // For now, we'll just get all todos. Later, we can scope this to the user.
        $todos = Todo::latest()->get();

        // Render the React component and pass the 'todos' data as a prop
        return Inertia::render('Todos/Index', [
            'todos' => $todos,
            'auth' => [
                'user' => request()->user(),
            ],
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'text' => 'required|string|max:255',
        ]);

        $request->user()->todos()->create([
            'text' => $request->text,
        ]);

        return Redirect::route('todos.index');
    }

    public function update(Request $request, Todo $todo)
    {
        $request->validate([
            'completed' => 'required|boolean',
        ]);

        $todo->update([
            'completed' => $request->completed,
        ]);

        return Redirect::route('todos.index');
    }

    public function destroy(Todo $todo)
    {
        $todo->delete();

        return Redirect::route('todos.index');
    }
}
