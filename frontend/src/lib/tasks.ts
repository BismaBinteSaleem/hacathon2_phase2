import { getToken } from './session';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface TaskData {
    title: string;
    description?: string | null;
    completed?: boolean;
}

interface TaskResponse {
    id: string;
    title: string;
    description: string | null;
    completed: boolean;
    owner_id: string;
}

async function fetchWithAuth(url: string, options: RequestInit = {}): Promise<Response> {
    const token = getToken();
    const headers = {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
    };
    const response = await fetch(url, { ...options, headers });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `API request failed: ${response.status}`);
    }
    return response;
}

export async function getTasks(): Promise<TaskResponse[]> {
    const response = await fetchWithAuth(`${API_URL}/api/tasks`);
    return response.json();
}

export async function createTask(taskData: TaskData): Promise<TaskResponse> {
    const response = await fetchWithAuth(`${API_URL}/api/tasks/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
    });
    return response.json();
}

export async function getTaskById(id: string): Promise<TaskResponse> {
    const response = await fetchWithAuth(`${API_URL}/api/tasks/${id}`);
    return response.json();
}

export async function updateTask(id: string, taskData: TaskData): Promise<TaskResponse> {
    const response = await fetchWithAuth(`${API_URL}/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
    });
    return response.json();
}

export async function deleteTask(id: string): Promise<void> {
    await fetchWithAuth(`${API_URL}/api/tasks/${id}`, {
        method: 'DELETE',
    });
}

export async function completeTask(id: string): Promise<TaskResponse> {
    const response = await fetchWithAuth(`${API_URL}/api/tasks/${id}/complete`, {
        method: 'PATCH',
    });
    return response.json();
}
