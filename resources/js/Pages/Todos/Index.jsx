import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';

export default function Index({ auth, todos }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        text: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('todos.store'), {
            onSuccess: () => reset(),
        });
    };

    const toggleCompleted = (todo) => {
        router.patch(route('todos.update', todo.id), {
            completed: !todo.completed,
        });
    };

    const deleteTodo = (todo) => {
        if (confirm('Are you sure you want to delete this item?')) {
            router.delete(route('todos.destroy', todo.id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">To-Do List</h2>}
        >
            <Head title="To-Dos" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <form onSubmit={submit} className="flex gap-2">
                                <input
                                    type="text"
                                    value={data.text}
                                    onChange={(e) => setData('text', e.target.value)}
                                    placeholder="What needs to be done?"
                                    className="input input-bordered w-full"
                                />
                                {errors.text && <div className="text-red-500 mt-2">{errors.text}</div>}
                                <button className="btn btn-primary" type="submit" disabled={processing}>
                                    Add
                                </button>
                            </form>

                            <div className="mt-4">
                                {todos.map(todo => (
                                    <div key={todo.id} className="flex items-center justify-between p-2 border-b">
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={todo.completed}
                                                onChange={() => toggleCompleted(todo)}
                                                className="checkbox checkbox-primary"
                                            />
                                            <span className={todo.completed ? 'line-through text-gray-400' : ''}>
                                                {todo.text}
                                            </span>
                                        </div>
                                        <button
                                            onClick={() => deleteTodo(todo)}
                                            className="btn btn-xs btn-error btn-outline"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}