"use client";

import { useQuery } from "@tanstack/react-query";
import { getMentorshipStudents } from "@/services/mentorshipStudent.service";

export function useMentorshipStudents() {
  return useQuery({
    queryKey: ["mentorship-students"],
    queryFn: getMentorshipStudents,
  });
}