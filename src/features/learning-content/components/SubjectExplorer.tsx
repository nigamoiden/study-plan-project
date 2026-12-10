"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { getFocusSubjects } from "../services/lesson.service";
import type { Lesson } from "../types/content.types";

const subjects: Array<[Lesson["subject"], string]> = [
  ["math", "Toán học"],
  ["physics", "Vật lý"],
  ["chemistry", "Hóa học"],
  ["biology", "Sinh học"],
  ["english", "Tiếng Anh"],
  ["literature", "Ngữ văn"],
  ["history", "Lịch sử"],
] as const;

export default function SubjectExplorer() {
  const [focusSubjects, setFocusSubjects] = useState<Lesson["subject"][]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getFocusSubjects()
      .then((selected) => {
        if (active) setFocusSubjects(selected);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error ? cause.message : "Không thể tải môn học."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleSubjects = subjects.filter(([id]) => focusSubjects.includes(id));

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-600">Môn học</p>
      <h1 className="mt-2 text-3xl font-bold">Khám phá môn học</h1>
      {loading && <p className="mt-6 text-slate-600">Đang tải môn học...</p>}
      {error && (
        <p role="alert" className="mt-6 rounded-lg bg-red-50 p-4 text-red-700">
          {error}
        </p>
      )}
      {!loading && !error && visibleSubjects.length === 0 && (
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-6 text-slate-600">
          Bạn chưa chọn môn tập trung. Hãy cập nhật lựa chọn tại{" "}
          <Link href="/profile" className="font-semibold text-violet-700 hover:underline">
            hồ sơ cá nhân
          </Link>
          .
        </p>
      )}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {!loading && !error && visibleSubjects.map(([id, label]) => (
          <Link key={id} href={`/lessons?subject=${id}`} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-violet-300">
            <h2 className="font-bold text-slate-900">{label}</h2>
            <p className="mt-2 text-sm text-slate-600">Xem bài học và bài tập do giáo viên đăng tải.</p>
          </Link>
        ))}
      </div>
    </main>
  );
}