import { Subject } from "./types";
import { physics } from "./physics";
import { chemistry } from "./chemistry";
import { math } from "./math";
import { english, arabic, italian } from "./english";

export const subjects: Subject[] = [math, physics, chemistry, arabic, english, italian];

export function getSubject(id: string) {
  return subjects.find((s) => s.id === id);
}

export function getLesson(subjectId: string, lessonId: string) {
  return getSubject(subjectId)?.lessons.find((l) => l.id === lessonId);
}

export function totalQuestions(s: Subject) {
  return s.lessons.reduce((n, l) => n + l.quiz.length, 0);
}
