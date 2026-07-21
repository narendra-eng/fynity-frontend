"use client";

import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";

import { useMentorshipStudents } from "@/hooks/useMentorshipStudents";
import { useDeleteMentorshipStudent } from "@/hooks/useDeleteMentorshipStudent";

export default function MentorshipStudentsPage() {
  const { data, isLoading } = useMentorshipStudents();
  const { mutate: deleteStudent } = useDeleteMentorshipStudent();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          Loading Mentorship Students...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl rounded-2xl bg-white p-8 shadow">

        <div className="mb-6 flex items-center justify-between">

          <h1 className="text-3xl font-bold">
            Mentorship Students
          </h1>

          <Link
            href="/mentorship-students/new"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            + Add Student
          </Link>

        </div>

        <table className="w-full border">

          <thead>

            <tr className="bg-gray-100">

              <th className="border p-3">Full Name</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">Phone</th>
              <th className="border p-3">College</th>
              <th className="border p-3">Course</th>
              <th className="border p-3">Year</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Actions</th>

            </tr>

          </thead>

          <tbody>

            {data?.mentorship_students?.map((student: any) => (

              <tr key={student.id}>

                <td className="border p-3">
                  {student.full_name}
                </td>

                <td className="border p-3">
                  {student.email}
                </td>

                <td className="border p-3">
                  {student.phone}
                </td>

                <td className="border p-3">
                  {student.college}
                </td>

                <td className="border p-3">
                  {student.course}
                </td>

                <td className="border p-3">
                  {student.year}
                </td>

                <td className="border p-3">
                  {student.status}
                </td>

                <td className="border p-3 space-x-3">

                  <Link
                    href={`/mentorship-students/${student.id}`}
                    className="text-blue-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => {
                      if (
                        confirm("Delete this student?")
                      ) {
                        deleteStudent(student.id);
                      }
                    }}
                    className="text-red-600"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </DashboardLayout>
  );
}