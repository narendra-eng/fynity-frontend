"use client";

import { useQuery } from "@tanstack/react-query";
import { getMentorshipStudentById } from "@/services/mentorshipStudent.service";

export function useMentorshipStudent(id: string) {
  return useQuery({
    queryKey: ["mentorship-student", id],
    queryFn: () => getMentorshipStudentById(id),
    enabled: !!id,
  });
}