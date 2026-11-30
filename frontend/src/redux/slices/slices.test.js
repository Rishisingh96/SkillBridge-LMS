import { describe, it, expect } from "vitest";
import courseReducer, {
  setSelectedCourse,
  clearCourseError,
  fetchPublishedCourses,
} from "./courseSlice.js";
import lectureReducer, {
  setLectureData,
  clearError as clearLectureError,
  createLecture,
  deleteLecture,
} from "./lectureSlice.js";
import moduleReducer, {
  setModuleData,
  clearModuleData,
  fetchModules,
} from "./moduleSlice.js";
import reviewReducer, { setReviewData } from "./reviewSlice.js";
import enrollmentReducer, {
  setSelectedEnrollment,
  clearEnrollments,
  fetchUserEnrollments,
} from "./enrollmentSlice.js";

describe("📚 Frontend Phase F4: Remaining Redux Slice Tests", () => {
  // ==========================================
  // COURSE SLICE
  // ==========================================
  describe("courseSlice", () => {
    it("should set and clear selected course", () => {
      const course = { _id: "c1", title: "React Course" };
      let state = courseReducer(undefined, setSelectedCourse(course));
      expect(state.selectedCourse).toEqual(course);

      state = courseReducer(state, clearCourseError());
      expect(state.error).toBeNull();
    });

    it("should handle fetchPublishedCourses fulfilled via thunk action type", () => {
      const courses = [{ _id: "c1" }, { _id: "c2" }];
      const state = courseReducer(
        undefined,
        { type: fetchPublishedCourses.fulfilled.type, payload: courses }
      );
      expect(state.courseData).toEqual(courses);
      expect(state.loading).toBe(false);
    });
  });

  // ==========================================
  // LECTURE SLICE
  // ==========================================
  describe("lectureSlice", () => {
    it("should set lecture data", () => {
      const lectures = [{ _id: "l1", lectureTitle: "Intro" }];
      const state = lectureReducer(undefined, setLectureData(lectures));
      expect(state.lectureData).toEqual(lectures);
    });

    it("should push new lecture on createLecture fulfilled", () => {
      const initial = lectureReducer(undefined, setLectureData([{ _id: "l1" }]));
      const state = lectureReducer(initial, {
        type: createLecture.fulfilled.type,
        payload: { _id: "l2", lectureTitle: "New" },
      });
      expect(state.lectureData.length).toBe(2);
      expect(state.lectureData[1]._id).toBe("l2");
    });

    it("should remove lecture on deleteLecture fulfilled", () => {
      const initial = lectureReducer(
        undefined,
        setLectureData([{ _id: "l1" }, { _id: "l2" }])
      );
      const state = lectureReducer(initial, {
        type: deleteLecture.fulfilled.type,
        payload: "l1",
      });
      expect(state.lectureData.length).toBe(1);
      expect(state.lectureData[0]._id).toBe("l2");
    });
  });

  // ==========================================
  // MODULE SLICE
  // ==========================================
  describe("moduleSlice", () => {
    it("should populate module stats on fetchModules fulfilled", () => {
      const payload = {
        modules: [{ _id: "m1" }],
        totalCourseLectures: 10,
        totalCourseDuration: 3600,
      };
      const state = moduleReducer(undefined, {
        type: fetchModules.fulfilled.type,
        payload,
      });
      expect(state.moduleData).toEqual(payload.modules);
      expect(state.totalCourseLectures).toBe(10);
      expect(state.totalCourseDuration).toBe(3600);
    });

    it("should clear all module data (logout safety)", () => {
      let state = moduleReducer(undefined, setModuleData([{ _id: "m1" }]));
      state = { ...state, totalCourseLectures: 5, totalCourseDuration: 100 };
      state = moduleReducer(state, clearModuleData());
      expect(state.moduleData).toEqual([]);
      expect(state.totalCourseLectures).toBe(0);
      expect(state.totalCourseDuration).toBe(0);
    });
  });

  // ==========================================
  // REVIEW SLICE
  // ==========================================
  describe("reviewSlice", () => {
    it("should set review data", () => {
      const reviews = [{ _id: "r1", rating: 5 }];
      const state = reviewReducer(undefined, setReviewData(reviews));
      expect(state.reviewData).toEqual(reviews);
    });
  });

  // ==========================================
  // ENROLLMENT SLICE
  // ==========================================
  describe("enrollmentSlice", () => {
    it("should split active vs expired enrollments on fetch fulfilled", () => {
      const payload = [
        { _id: "e1", status: "active" },
        { _id: "e2", status: "expired" },
        { _id: "e3", status: "active" },
      ];
      const state = enrollmentReducer(undefined, {
        type: fetchUserEnrollments.fulfilled.type,
        payload,
      });
      expect(state.enrollments.length).toBe(3);
      expect(state.activeEnrollments.length).toBe(2);
      expect(state.expiredEnrollments.length).toBe(1);
    });

    it("should set selected enrollment and clear all on logout", () => {
      let state = enrollmentReducer(undefined, setSelectedEnrollment({ _id: "e1" }));
      expect(state.selectedEnrollment).toEqual({ _id: "e1" });

      state = enrollmentReducer(state, clearEnrollments());
      expect(state.enrollments).toEqual([]);
      expect(state.selectedEnrollment).toBeNull();
      expect(state.enrollmentStatus).toBeNull();
    });
  });
});
