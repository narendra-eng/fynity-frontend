"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useMentorshipStudent } from "@/hooks/useMentorshipStudent";
import { useUpdateMentorshipStudent } from "@/hooks/useUpdateMentorshipStudent";

export default function EditMentorshipStudentPage() {
  const { id } = useParams();
  const router = useRouter();

  const { data, isLoading } = useMentorshipStudent(id as string);
  const { mutate, isPending } = useUpdateMentorshipStudent();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    college: "",
    course: "",
    year: "",
    status: "",
  });

  useEffect(() => {
    if (data?.mentorship_student) {
      setForm({
        full_name: data.mentorship_student.full_name || "",
        email: data.mentorship_student.email || "",
        phone: data.mentorship_student.phone || "",
        college: data.mentorship_student.college || "",
        course: data.mentorship_student.course || "",
        year: String(data.mentorship_student.year || ""),
        status: data.mentorship_student.status || "active",
      });
    }
  }, [data]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    mutate(
      {
        id: id as string,
        data: {
          ...form,
          year: Number(form.year),
        },
      },
      {
        onSuccess: () => {
          router.push("/mentorship-students");
        },
      }
    );
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">Loading...</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">

        <h1 className="mb-6 text-3xl font-bold">
          Edit Mentorship Student
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="full_name"
            value={form.full_name}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="text"
            name="college"
            value={form.college}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="text"
            name="course"
            value={form.course}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="number"
            name="year"
            value={form.year}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending ? "Updating..." : "Update Student"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}