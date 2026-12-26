import { useEffect, useState } from 'react';
import { fetchStudents } from '../util/http';

export function useStudent() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadStudents() {
      try {
        const data = await fetchStudents();

        if (isMounted) {
          setStudents(data ? Object.values(data) : []);
        }
      } catch (loadError) {
        console.error('Failed to load students:', loadError);

        if (isMounted) {
          setError('Unable to load students.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadStudents();

    return () => {
      isMounted = false;
    };
  }, []);

  function addStudent(studentData) {
    setStudents(currentStudents => {
      const highestId = currentStudents.reduce(
        (highest, student) => Math.max(highest, Number(student.id) || 0),
        0
      );

      return [
        { ...studentData, id: highestId + 1 },
        ...currentStudents,
      ];
    });
  }

  function deleteStudent(id) {
    setStudents(currentStudents =>
      currentStudents.filter(student => String(student.id) !== String(id))
    );
  }

  return {
    students,
    addStudent,
    deleteStudent,
    isLoading,
    error,
  };
}