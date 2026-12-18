
const API_URL = 'http://localhost:5000/api/students'

// Get all students
export async function getStudents() {
  const response = await fetch(API_URL)
  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to fetch students.')
  }

  return result.students
}

// Get one student
export async function getStudentById(id) {
  const response = await fetch(`${API_URL}/${id}`)
  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Student not found.')
  }

  return result.student
}

// Add student
export async function addStudent(student) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(student),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to add student.')
  }

  return result.student
}

// Update student
export async function updateStudent(id, updatedData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedData),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to update student.')
  }

  return result.student
}

// Delete student
export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to delete student.')
  }

  return result
}
