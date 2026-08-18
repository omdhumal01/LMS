/**
 * LMS Access Control & Permission Resolution Engine
 * 
 * 4-Tier Granular Hierarchy:
 * Role/User -> Module -> Submodule/Screen -> Permissions (View, Create, Edit, Delete)
 */

export const MODULE_DEFINITIONS = [
  {
    id: "platform",
    title: "Platform",
    submodules: [
      { id: "organizations", title: "Organizations", route: "/platform/organizations" },
      { id: "usersRoles", title: "Users & Roles", route: "/platform/users-roles" },
      { id: "academicStructure", title: "Academic Structure", route: "/platform/academic-structure" },
    ],
  },
  {
    id: "academics",
    title: "Academics",
    submodules: [
      { id: "courses", title: "Courses", route: "/academics/courses" },
      { id: "students", title: "Students", route: "/academics/students" },
      { id: "faculty", title: "Faculty", route: "/academics/faculty" },
      { id: "batchesSections", title: "Batches & Sections", route: "/academics/batches-sections" },
      { id: "enrollments", title: "Enrollments", route: "/academics/enrollments" },
    ],
  },
  {
    id: "learning",
    title: "Learning",
    submodules: [
      { id: "content", title: "Content", route: "/learning/content" },
      { id: "assignments", title: "Assignments", route: "/learning/assignments" },
      { id: "assessments", title: "Assessments", route: "/learning/assessments" },
      { id: "results", title: "Results", route: "/learning/results" },
    ],
  },
  {
    id: "operations",
    title: "Operations",
    submodules: [
      { id: "attendance", title: "Attendance", route: "/academics-learning/attendance" },
      { id: "timetable", title: "Timetable", route: "/operations/timetable" },
      { id: "events", title: "Events", route: "/operations/events" },
      { id: "communication", title: "Communication", route: "/operations/communication" },
    ],
  },
  {
    id: "reportsAnalytics",
    title: "Reports & Analytics",
    submodules: [
      { id: "reports", title: "Reports", route: "/reports-analytics/reports" },
      { id: "analytics", title: "Analytics", route: "/reports-analytics/analytics" },
      { id: "performance", title: "Performance", route: "/reports-analytics/performance" },
    ],
  },
  {
    id: "accessSecurity",
    title: "Access & Security",
    submodules: [
      { id: "rolesPermissions", title: "Roles & Permissions", route: "/access-security/roles-permissions" },
      { id: "accessControl", title: "Access Control", route: "/access-security/access-control" },
      { id: "auditLogs", title: "Audit Logs", route: "/access-security/audit-logs" },
    ],
  },
  {
    id: "system",
    title: "System",
    submodules: [
      { id: "settings", title: "Settings", route: "/settings" },
      { id: "integrations", title: "Integrations", route: "/system/integrations" },
      { id: "configuration", title: "System Configuration", route: "/system/configuration" },
    ],
  },
];

// Helper to build a full module permission matrix structure
export function createDefaultModulePermissions(defaultActionState = false) {
  const perms = {};
  MODULE_DEFINITIONS.forEach((mod) => {
    perms[mod.id] = {
      enabled: defaultActionState,
      submodules: {},
    };
    mod.submodules.forEach((sub) => {
      perms[mod.id].submodules[sub.id] = {
        enabled: defaultActionState,
        actions: {
          view: defaultActionState,
          create: defaultActionState,
          edit: defaultActionState,
          delete: defaultActionState,
        },
      };
    });
  });
  return perms;
}

// Initial Default Roles
export const DEFAULT_ROLES = [
  {
    id: "super_admin",
    name: "Super Admin",
    description: "Full platform management, system settings, security audits, and access management.",
    level: "Unrestricted",
    status: "Active",
    badgeVariant: "default",
    isImmutable: true,
  },
  {
    id: "admin",
    name: "Admin",
    description: "Academic administration, institution setup, user management, and operational reports.",
    level: "High",
    status: "Active",
    badgeVariant: "default",
  },
  {
    id: "faculty",
    name: "Faculty",
    description: "Course delivery, learning content, student assignments, grading, and attendance.",
    level: "Medium",
    status: "Active",
    badgeVariant: "secondary",
  },
  {
    id: "student",
    name: "Student",
    description: "Access to enrolled courses, study materials, assignment submission, and personal progress.",
    level: "Standard",
    status: "Active",
    badgeVariant: "outline",
  },
];

// Initial Role Permissions Matrix
export function getInitialRolePermissions() {
  // Super Admin: All true
  const superAdminPerms = createDefaultModulePermissions(true);

  // Admin: Platform, Academics, Learning, Operations, Reports, System (Settings only)
  const adminPerms = createDefaultModulePermissions(false);
  ["platform", "academics", "learning", "operations", "reportsAnalytics"].forEach((modId) => {
    adminPerms[modId].enabled = true;
    const modDef = MODULE_DEFINITIONS.find((m) => m.id === modId);
    if (modDef) {
      modDef.submodules.forEach((sub) => {
        adminPerms[modId].submodules[sub.id] = {
          enabled: true,
          actions: { view: true, create: true, edit: true, delete: true },
        };
      });
    }
  });
  // Admin gets settings in system
  adminPerms.system.enabled = true;
  adminPerms.system.submodules.settings = {
    enabled: true,
    actions: { view: true, create: false, edit: true, delete: false },
  };

  // Faculty: Academics (Courses, Students, Faculty, Batches), Learning (all), Operations (Attendance, Timetable, Events)
  const facultyPerms = createDefaultModulePermissions(false);
  facultyPerms.academics.enabled = true;
  facultyPerms.academics.submodules.courses = {
    enabled: true,
    actions: { view: true, create: true, edit: true, delete: false },
  };
  facultyPerms.academics.submodules.students = {
    enabled: true,
    actions: { view: true, create: false, edit: false, delete: false },
  };
  facultyPerms.academics.submodules.faculty = {
    enabled: true,
    actions: { view: true, create: false, edit: false, delete: false },
  };
  facultyPerms.academics.submodules.batchesSections = {
    enabled: true,
    actions: { view: true, create: false, edit: false, delete: false },
  };

  facultyPerms.learning.enabled = true;
  ["content", "assignments", "assessments", "results"].forEach((subId) => {
    facultyPerms.learning.submodules[subId] = {
      enabled: true,
      actions: { view: true, create: true, edit: true, delete: false },
    };
  });

  facultyPerms.operations.enabled = true;
  ["attendance", "timetable", "events", "communication"].forEach((subId) => {
    facultyPerms.operations.submodules[subId] = {
      enabled: true,
      actions: { view: true, create: true, edit: true, delete: false },
    };
  });

  // Student: Academics (Courses view), Learning (Content, Assignments, Assessments, Results view/submit), Operations (Attendance, Timetable, Events view)
  const studentPerms = createDefaultModulePermissions(false);
  studentPerms.academics.enabled = true;
  studentPerms.academics.submodules.courses = {
    enabled: true,
    actions: { view: true, create: false, edit: false, delete: false },
  };

  studentPerms.learning.enabled = true;
  ["content", "assignments", "assessments", "results"].forEach((subId) => {
    studentPerms.learning.submodules[subId] = {
      enabled: true,
      actions: { view: true, create: false, edit: false, delete: false },
    };
  });

  studentPerms.operations.enabled = true;
  ["attendance", "timetable", "events"].forEach((subId) => {
    studentPerms.operations.submodules[subId] = {
      enabled: true,
      actions: { view: true, create: false, edit: false, delete: false },
    };
  });

  return {
    super_admin: superAdminPerms,
    admin: adminPerms,
    faculty: facultyPerms,
    student: studentPerms,
  };
}

// Initial Mock Users
export const DEFAULT_USERS = [
  {
    id: "user-1",
    name: "Dr. Eleanor Vance",
    email: "eleanor.vance@lms.edu",
    roleId: "super_admin",
    avatar: "EV",
    department: "Executive Administration",
    status: "Active",
  },
  {
    id: "user-2",
    name: "Marcus Brody",
    email: "marcus.brody@lms.edu",
    roleId: "admin",
    avatar: "MB",
    department: "Academic Affairs",
    status: "Active",
  },
  {
    id: "user-3",
    name: "Dr. Alan Turing",
    email: "alan.turing@lms.edu",
    roleId: "faculty",
    avatar: "AT",
    department: "Computer Science",
    status: "Active",
  },
  {
    id: "user-4",
    name: "Sarah Jenkins",
    email: "sarah.jenkins@student.lms.edu",
    roleId: "student",
    avatar: "SJ",
    department: "Undergraduate Studies",
    status: "Active",
  },
];

// Map URL routes to Module and Submodule identifiers
export function mapRouteToModuleAndSubmodule(pathname) {
  if (!pathname || pathname === "/") {
    return { moduleKey: "dashboard", submoduleKey: "dashboard", isPublic: true };
  }

  // Check direct matches in MODULE_DEFINITIONS
  for (const mod of MODULE_DEFINITIONS) {
    for (const sub of mod.submodules) {
      if (pathname === sub.route || pathname.startsWith(sub.route + "/")) {
        return { moduleKey: mod.id, submoduleKey: sub.id, isPublic: false };
      }
    }
  }

  // Secondary subroutes handling
  if (pathname.startsWith("/academics/courses")) {
    return { moduleKey: "academics", submoduleKey: "courses", isPublic: false };
  }
  if (pathname.startsWith("/academics-learning/curriculum")) {
    return { moduleKey: "learning", submoduleKey: "content", isPublic: false };
  }
  if (pathname.startsWith("/academics-learning/attendance")) {
    return { moduleKey: "operations", submoduleKey: "attendance", isPublic: false };
  }

  return { moduleKey: null, submoduleKey: null, isPublic: true };
}

// -------------------------------------------------------------
// Permission Resolution Engine
// User Override -> Role Permission -> Default (Deny)
// Super Admin always gets full access.
// -------------------------------------------------------------

export function hasModuleAccess(moduleKey, user, roleId, rolePermissionsState, userOverridesState) {
  if (!moduleKey || moduleKey === "dashboard") return true;
  if (roleId === "super_admin") return true;

  const effectiveRoleId = roleId || user?.roleId || "student";

  // 1. Check User Override
  const userId = user?.id;
  if (userId && userOverridesState?.[userId]?.[moduleKey]?.enabled !== undefined) {
    return Boolean(userOverridesState[userId][moduleKey].enabled);
  }

  // 2. Check Role Permission
  const roleMatrix = rolePermissionsState?.[effectiveRoleId];
  if (roleMatrix?.[moduleKey]?.enabled !== undefined) {
    return Boolean(roleMatrix[moduleKey].enabled);
  }

  return false;
}

export function hasSubmoduleAccess(moduleKey, submoduleKey, user, roleId, rolePermissionsState, userOverridesState) {
  if (!moduleKey || moduleKey === "dashboard") return true;
  if (roleId === "super_admin") return true;

  // First check if parent module is accessible
  if (!hasModuleAccess(moduleKey, user, roleId, rolePermissionsState, userOverridesState)) {
    return false;
  }

  const effectiveRoleId = roleId || user?.roleId || "student";
  const userId = user?.id;

  // 1. Check User Override for Submodule
  if (userId && userOverridesState?.[userId]?.[moduleKey]?.submodules?.[submoduleKey]?.enabled !== undefined) {
    return Boolean(userOverridesState[userId][moduleKey].submodules[submoduleKey].enabled);
  }

  // 2. Check Role Permission for Submodule
  const roleMatrix = rolePermissionsState?.[effectiveRoleId];
  if (roleMatrix?.[moduleKey]?.submodules?.[submoduleKey]?.enabled !== undefined) {
    return Boolean(roleMatrix[moduleKey].submodules[submoduleKey].enabled);
  }

  return false;
}

export function hasPermission(moduleKey, submoduleKey, action, user, roleId, rolePermissionsState, userOverridesState) {
  if (!action) return false;
  if (roleId === "super_admin") return true;

  const normalizedAction = action.toLowerCase();

  // First check if submodule is accessible
  if (!hasSubmoduleAccess(moduleKey, submoduleKey, user, roleId, rolePermissionsState, userOverridesState)) {
    return false;
  }

  const effectiveRoleId = roleId || user?.roleId || "student";
  const userId = user?.id;

  // 1. Check User Override for Action
  if (userId && userOverridesState?.[userId]?.[moduleKey]?.submodules?.[submoduleKey]?.actions?.[normalizedAction] !== undefined) {
    return Boolean(userOverridesState[userId][moduleKey].submodules[submoduleKey].actions[normalizedAction]);
  }

  // 2. Check Role Permission for Action
  const roleMatrix = rolePermissionsState?.[effectiveRoleId];
  if (roleMatrix?.[moduleKey]?.submodules?.[submoduleKey]?.actions?.[normalizedAction] !== undefined) {
    return Boolean(roleMatrix[moduleKey].submodules[submoduleKey].actions[normalizedAction]);
  }

  return false;
}

export function canAccessRoute(pathname, user, roleId, rolePermissionsState, userOverridesState) {
  if (!pathname || pathname === "/") return true;
  if (roleId === "super_admin") return true;

  const { moduleKey, submoduleKey, isPublic } = mapRouteToModuleAndSubmodule(pathname);
  if (isPublic || !moduleKey) return true;

  if (submoduleKey) {
    return hasSubmoduleAccess(moduleKey, submoduleKey, user, roleId, rolePermissionsState, userOverridesState);
  }

  return hasModuleAccess(moduleKey, user, roleId, rolePermissionsState, userOverridesState);
}
