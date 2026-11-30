import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, lazy, Suspense } from "react";
import { ToastContainer } from "react-toastify";
import SEO from "./components/seo/SEO";
import { websiteSchema } from "./components/seo/SchemaData";

// Redux
import { fetchCurrentUser } from "./redux/slices/userSlice";
import {
  fetchCreatorCourses,
  fetchPublishedCourses,
} from "./redux/slices/courseSlice";
import { fetchAllReviews } from "./redux/slices/reviewSlice";
import {
  fetchAllUsers,
  fetchCourses,
  fetchPlatformStats,
} from "./redux/slices/adminSlice";
import { clearAllProgress } from "./redux/slices/progressSlice";
import { clearModuleData } from "./redux/slices/moduleSlice";

// Socket Context
import { SocketProvider } from "./context/SocketContext";

// Layouts
import EducatorLayout from "./components/educator/EducatorLayout";
import StudentLayout from "./components/student/StudentLayout";
import AdminLayout from "./components/admin/AdminLayout";

// Shared Components
import ScrollToTop from "./components/home/shared/ScrollToTop";
import StudentNotification from "./components/ui/StudentNotification";

// Lazy loaded Pages
const Home = lazy(() => import("./pages/home/Home"));
const SignUp = lazy(() => import("./pages/auth/SignUp"));
const Login = lazy(() => import("./pages/auth/Login"));
const Profile = lazy(() => import("./pages/student/Profile"));
const StudentDashboard = lazy(() => import("./pages/student/StudentDashboard"));
const PurchaseHistory = lazy(() => import("./pages/student/PurchaseHistory"));
const ForgetPassword = lazy(() => import("./pages/auth/ForgetPassword"));
const EditProfile = lazy(() => import("./pages/student/EditProfile"));
const EducatorDashboard = lazy(() => import("./pages/educator/EducatorDashboard"));
const Courses = lazy(() => import("./pages/educator/Courses"));
const CreateCourse = lazy(() => import("./pages/educator/CreateCourse"));
const EditCourse = lazy(() => import("./pages/educator/EditCourse"));
const AllCourses = lazy(() => import("./pages/student/AllCourses"));
const CreateLecture = lazy(() => import("./pages/educator/CreateLecture"));
const EditLecture = lazy(() => import("./pages/educator/EditLecture"));
const ViewCourse = lazy(() => import("./pages/educator/ViewCourse"));
const ViewLecture = lazy(() => import("./pages/student/ViewLecture"));
const MyEnrolledCourses = lazy(() => import("./pages/student/MyEnrolledCourses"));
const CourseDetail = lazy(() => import("./pages/student/CourseDetail"));
const Module = lazy(() => import("./pages/educator/Module"));
const EducatorProfile = lazy(() => import("./pages/educator/Profile"));
const Graph = lazy(() => import("./pages/educator/Graph"));
const RecentEnrollment = lazy(() => import("./pages/educator/RecentEnrollment"));
const Stats = lazy(() => import("./pages/educator/Stats"));
const CoursePerformance = lazy(() => import("./pages/educator/CoursePerformance"));
const CreateBlog = lazy(() => import("./pages/educator/CreateBlog"));
const MyBlogs = lazy(() => import("./pages/educator/MyBlogs"));
const EditBlogCategory = lazy(() => import("./pages/educator/EditBlogCategory"));
const BlogSubjects = lazy(() => import("./pages/educator/BlogSubjects"));
const BlogTopics = lazy(() => import("./pages/educator/BlogTopics"));
const BlogContent = lazy(() => import("./pages/educator/BlogContent"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const EducatorRequests = lazy(() => import("./pages/admin/EducatorRequests"));
const PendingApproval = lazy(() => import("./pages/educator/PendingApproval"));
const ManageUsers = lazy(() => import("./pages/admin/ManageUsers"));
const ManageCourses = lazy(() => import("./pages/admin/ManageCourses"));
const PlatformStats = lazy(() => import("./pages/admin/PlatformStats"));
const AdminCoupons = lazy(() => import("./pages/admin/Coupons"));
const AdminCreateBlog = lazy(() => import("./pages/admin/CreateBlog"));
const AdminMyBlogs = lazy(() => import("./pages/admin/MyBlogs"));
const CheckoutPage = lazy(() => import("./pages/student/CheckoutPage"));
const Certificates = lazy(() => import("./pages/student/Certificates"));
const BlogPanel = lazy(() => import("./pages/Blog/BlogPanal"));
const SubjectDetail = lazy(() => import("./pages/Blog/SubjectDetail"));
const CategoryBlog = lazy(() => import("./pages/Blog/CategoryBlog"));
const Blog = lazy(() => import("./pages/Blog/Blog"));

// export const BASE_URL  = import.meta.env.VITE_SERVER_URL;

function App() {
  const dispatch = useDispatch();
  const { userData } = useSelector(
    (state) => state.user,
  );

  useEffect(() => {
    // Critical: fetch user data immediately
    dispatch(fetchCurrentUser());

    // Clear course progress and module data on app load to prevent data leakage between users
    dispatch(clearAllProgress());
    dispatch(clearModuleData());

    // Defer non-critical data fetching to prioritize UI render
    const deferDataFetch = () => {
      if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
          dispatch(fetchAllReviews());
        });
      } else {
        setTimeout(() => {
          dispatch(fetchAllReviews());
        }, 100);
      }
    };

    deferDataFetch();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (userData) {
      // Defer non-critical data fetching to prioritize UI render
      const deferDataFetch = () => {
        if ('requestIdleCallback' in window) {
          requestIdleCallback(() => {
            dispatch(fetchPublishedCourses());
          });
        } else {
          setTimeout(() => {
            dispatch(fetchPublishedCourses());
          }, 100);
        }
      };
      
      deferDataFetch();
    }
    if (userData?.role === "educator") {
      const deferEducatorData = () => {
        if ('requestIdleCallback' in window) {
          requestIdleCallback(() => {
            dispatch(fetchCreatorCourses());
          });
        } else {
          setTimeout(() => {
            dispatch(fetchCreatorCourses());
          }, 100);
        }
      };
      
      deferEducatorData();
    }
    if (userData?.role === "admin") {
      const deferAdminData = () => {
        if ('requestIdleCallback' in window) {
          requestIdleCallback(() => {
            dispatch(fetchAllUsers());
            dispatch(fetchCourses());
            dispatch(fetchPlatformStats());
          });
        } else {
          setTimeout(() => {
            dispatch(fetchAllUsers());
            dispatch(fetchCourses());
            dispatch(fetchPlatformStats());
          }, 100);
        }
      };
      
      deferAdminData();
    }
  }, [userData]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <SocketProvider>
      <SEO
        title="SkillBridge LMS - Master New Skills Online"
        description="Learn from industry experts with SkillBridge LMS. Access high-quality courses, track your progress, and earn certificates. Start your learning journey today."
        keywords="online learning, LMS, courses, education, skill development, e-learning, online courses"
        schema={websiteSchema(import.meta.env.VITE_SERVER_URL || 'https://skillbridge-lms.com')}
      />
      <ToastContainer />
      <ScrollToTop />

      <Suspense fallback={
        <div className="w-full h-screen flex items-center justify-center bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-2xl">
          Loading...
        </div>
      }>
        <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />

        <Route
          path="/signup"
          element={
            !userData ? (
              <SignUp />
            ) : userData?.role === "admin" ? (
              <Navigate to="/admin/dashboard" />
            ) : userData?.role === "educator" ? (
              <Navigate to="/educator/dashboard" />
            ) : (
              <Navigate to="/student/dashboard" />
            )
          }
        />

        {/* <Route
          path="/signup"
          element={!userData ? <SignUp /> : <Navigate to="/" />}
        /> */}

        {/* <Route path="/login" element={!userData ? <Login /> : <Navigate to="/" />} /> */}

        <Route
          path="/login"
          element={
            !userData ? (
              <Login />
            ) : userData?.role === "admin" ? (
              <Navigate to="/admin/dashboard" />
            ) : userData?.role === "educator" ? (
              userData?.educatorApprovalStatus === "approved" ? (
                <Navigate to="/educator/dashboard" />
              ) : (
                <Navigate to="/educator/pending-approval" />
              )
            ) : (
              <Navigate to="/student/dashboard" />
            )
          }
        />

        <Route path="/forget-password" element={<ForgetPassword />} />

        {/* Protected - Student */}
        <Route
          path="/profile"
          element={userData ? <Profile /> : <Navigate to="/login" />}
        />
        <Route
          path="/editprofile"
          element={userData ? <EditProfile /> : <Navigate to="/login" />}
        />
        <Route
          path="/allcourses"
          element={userData ? <AllCourses /> : <Navigate to="/login" />}
        />
        <Route
          path="/course/:courseId"
          element={userData ? <CourseDetail /> : <Navigate to="/login" />}
        />
        <Route
          path="/viewlecture/:courseId"
          element={userData ? <ViewLecture /> : <Navigate to="/login" />}
        />
        <Route
          path="/mycourses"
          element={userData ? <MyEnrolledCourses /> : <Navigate to="/login" />}
        />

        <Route
          path="/checkout/:courseId"
          element={userData ? <CheckoutPage /> : <Navigate to="/login" />}
        />
        <Route path="/student/notifications" element={<StudentNotification />} />

        {/* Student Dashboard */}

        <Route
          path="/student"
          element={
            !userData ? (
              <Navigate to="/login" />
            ) : (
              <StudentLayout />
            )
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<StudentDashboard />} />

          <Route path="my-courses" element={<MyEnrolledCourses />} />

          <Route path="certificates" element={<Certificates />} />

          <Route path="purchase-history" element={<PurchaseHistory />} />

          <Route path="profile" element={<Profile />} />
        </Route>

        {/* Blog */}

        <Route
          path="/blogs"
          element={userData ? <BlogPanel /> : <Navigate to="/login" />}
        />

        <Route
          path="/blogs/subject/:courseId"
          element={userData ? <SubjectDetail /> : <Navigate to="/login" />}
        />

        <Route
          path="/blogs/:category"
          element={userData ? <CategoryBlog /> : <Navigate to="/login" />}
        />

        <Route
          path="/blogs/:category/:slug"
          element={userData ? <Blog /> : <Navigate to="/login" />}
        />

        {/* Educator redirect */}
        <Route
          path="/edu-dashboard"
          element={
            !userData ? (
              <Navigate to="/login" />
            ) : userData?.role === "educator" ? (
              userData?.educatorApprovalStatus === "approved" ? (
                <Navigate to="/educator/dashboard" />
              ) : (
                <Navigate to="/educator/pending-approval" />
              )
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Educator Pending Approval Page */}
        <Route
          path="/educator/pending-approval"
          element={
            !userData ? (
              <Navigate to="/login" />
            ) : userData?.role === "educator" && userData?.educatorApprovalStatus === "pending" ? (
              <PendingApproval />
            ) : userData?.role === "educator" && userData?.educatorApprovalStatus === "approved" ? (
              <Navigate to="/educator/dashboard" replace />
            ) : (
              <Navigate to="/student/dashboard" replace />
            )
          }
        />

        {/* Educator - nested under EducatorLayout with sidebar */}
        <Route
          path="/educator"
          element={
            !userData ? (
              <Navigate to="/login" />
            ) : userData?.role === "educator" ? (
              userData?.educatorApprovalStatus === "approved" ? (
                <EducatorLayout />
              ) : userData?.educatorApprovalStatus === "pending" ? (
                <Navigate to="/educator/pending-approval" replace />
              ) : (
                <Navigate to="/student/dashboard" replace />
              )
            ) : (
              <Navigate to="/" />
            )
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="profile" element={<EducatorProfile />} />
          <Route path="graph" element={<Graph />} />
          <Route path="recent-enrollment" element={<RecentEnrollment />} />
          <Route path="stats" element={<Stats />} />
          <Route path="course-performance" element={<CoursePerformance />} />
          <Route path="dashboard" element={<EducatorDashboard />} />
          <Route path="courses" element={<Courses />} />
          <Route path="coupons" element={<AdminCoupons />} />
          <Route path="create-course" element={<CreateCourse />} />
          <Route path="create-blog" element={<CreateBlog />} />
          <Route path="my-blogs" element={<MyBlogs />} />
          <Route path="edit-blog-category/:categoryId" element={<EditBlogCategory />} />
          <Route path="blog-subjects/:categoryId" element={<BlogSubjects />} />
          <Route path="blog-topics/:courseId" element={<BlogTopics />} />
          <Route path="blog-content/:modelId" element={<BlogContent />} />
          <Route path="blogs" element={<BlogPanel />} />
          <Route path="edit-course/:courseId" element={<EditCourse />} />
          <Route path="create-module/:courseId" element={<Module />} />
          <Route
            path="create-lecture/:courseId/:moduleId"
            element={<CreateLecture />}
          />
          <Route
            path="editlecture/:courseId/:moduleId/:lectureId"
            element={<EditLecture />}
          />
          <Route path="viewcourse/:courseId" element={<ViewCourse />} />
        </Route>

        {/* Admin redirect */}

       
        {/* ADMIN ROUTES */}
        <Route path="/admin"
          element={
            !userData ? (
              <Navigate to="/login" />
            ) : userData?.role === "admin" ? (
              <AdminLayout />
            ) : (
              <Navigate to="/" />
            )
          }
        >
          {/* DEFAULT */}

          <Route index element={<Navigate to="dashboard" replace />} />

          {/* DASHBOARD */}

          <Route path="dashboard" element={<AdminDashboard />} />

          {/* USERS */}
          <Route path="users" element={<ManageUsers />} />

          {/* EDUCATOR REQUESTS */}
          <Route path="educator-requests" element={<EducatorRequests />} />

          {/* COURSES */}

          <Route path="courses" element={<ManageCourses />} />

          {/* COUPONS */}
          <Route path="coupons" element={<AdminCoupons />} />

          {/* BLOG */}
          <Route path="create-blog" element={<AdminCreateBlog />} />
          <Route path="my-blogs" element={<AdminMyBlogs />} />

          {/* STATS */}

          <Route path="stats" element={<PlatformStats />} />
        </Route>
      </Routes>
      </Suspense>
    </SocketProvider>
  );
}

export default App;
