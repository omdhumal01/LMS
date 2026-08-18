"use client";

import * as React from "react";
import {
  DEFAULT_ROLES,
  DEFAULT_USERS,
  getInitialRolePermissions,
  hasModuleAccess as resolveModuleAccess,
  hasSubmoduleAccess as resolveSubmoduleAccess,
  hasPermission as resolvePermission,
  canAccessRoute as resolveCanAccessRoute,
} from "@/lib/access-control";

const AccessControlContext = React.createContext(null);

export function AccessControlProvider({ children }) {
  const [isHydrated, setIsHydrated] = React.useState(false);
  const [currentUserId, setCurrentUserId] = React.useState("user-1");
  const [roles, setRoles] = React.useState(DEFAULT_ROLES);
  const [users, setUsers] = React.useState(DEFAULT_USERS);
  const [rolePermissions, setRolePermissions] = React.useState(getInitialRolePermissions);
  const [userOverrides, setUserOverrides] = React.useState({});

  // Hydrate from localStorage safely on client
  React.useEffect(() => {
    try {
      const storedUserId = localStorage.getItem("lms_access_current_user");
      const storedRolePerms = localStorage.getItem("lms_access_role_perms");
      const storedUserOverrides = localStorage.getItem("lms_access_user_overrides");
      const storedRoles = localStorage.getItem("lms_access_roles");
      const storedUsers = localStorage.getItem("lms_access_users");

      if (storedUserId) setCurrentUserId(storedUserId);
      if (storedRolePerms) setRolePermissions(JSON.parse(storedRolePerms));
      if (storedUserOverrides) setUserOverrides(JSON.parse(storedUserOverrides));
      if (storedRoles) setRoles(JSON.parse(storedRoles));
      if (storedUsers) setUsers(JSON.parse(storedUsers));
    } catch (e) {
      console.warn("Could not load stored permissions state from localStorage", e);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Save changes to localStorage
  const saveState = React.useCallback(
    (newUserId, newRolePerms, newUserOverrides, newRoles, newUsers) => {
      try {
        if (newUserId !== undefined) localStorage.setItem("lms_access_current_user", newUserId);
        if (newRolePerms !== undefined)
          localStorage.setItem("lms_access_role_perms", JSON.stringify(newRolePerms));
        if (newUserOverrides !== undefined)
          localStorage.setItem("lms_access_user_overrides", JSON.stringify(newUserOverrides));
        if (newRoles !== undefined)
          localStorage.setItem("lms_access_roles", JSON.stringify(newRoles));
        if (newUsers !== undefined)
          localStorage.setItem("lms_access_users", JSON.stringify(newUsers));
      } catch (e) {
        console.warn("Could not save permissions state to localStorage", e);
      }
    },
    []
  );

  // Active user and role
  const currentUser = React.useMemo(() => {
    return users.find((u) => u.id === currentUserId) || users[0];
  }, [users, currentUserId]);

  const currentRole = React.useMemo(() => {
    return roles.find((r) => r.id === currentUser.roleId) || roles[0];
  }, [roles, currentUser]);

  // Switch Active User
  const switchUser = React.useCallback(
    (userId) => {
      setCurrentUserId(userId);
      saveState(userId, undefined, undefined, undefined, undefined);
    },
    [saveState]
  );

  // Update Role Permissions
  const updateRolePermissions = React.useCallback(
    (roleId, newMatrix) => {
      // Safety: Super Admin permissions cannot be altered
      if (roleId === "super_admin") return;

      setRolePermissions((prev) => {
        const next = { ...prev, [roleId]: newMatrix };
        saveState(undefined, next, undefined, undefined, undefined);
        return next;
      });
    },
    [saveState]
  );

  // Update User Override
  const updateUserOverrides = React.useCallback(
    (userId, newOverrides) => {
      setUserOverrides((prev) => {
        const next = { ...prev, [userId]: newOverrides };
        saveState(undefined, undefined, next, undefined, undefined);
        return next;
      });
    },
    [saveState]
  );

  // Reset User Overrides to Role Defaults
  const resetUserOverrides = React.useCallback(
    (userId) => {
      setUserOverrides((prev) => {
        const next = { ...prev };
        delete next[userId];
        saveState(undefined, undefined, next, undefined, undefined);
        return next;
      });
    },
    [saveState]
  );

  // Permission Check Helpers
  const checkModuleAccess = React.useCallback(
    (moduleKey, overrideUser = currentUser) => {
      return resolveModuleAccess(
        moduleKey,
        overrideUser,
        overrideUser?.roleId,
        rolePermissions,
        userOverrides
      );
    },
    [currentUser, rolePermissions, userOverrides]
  );

  const checkSubmoduleAccess = React.useCallback(
    (moduleKey, submoduleKey, overrideUser = currentUser) => {
      return resolveSubmoduleAccess(
        moduleKey,
        submoduleKey,
        overrideUser,
        overrideUser?.roleId,
        rolePermissions,
        userOverrides
      );
    },
    [currentUser, rolePermissions, userOverrides]
  );

  const checkPermission = React.useCallback(
    (moduleKey, submoduleKey, action, overrideUser = currentUser) => {
      return resolvePermission(
        moduleKey,
        submoduleKey,
        action,
        overrideUser,
        overrideUser?.roleId,
        rolePermissions,
        userOverrides
      );
    },
    [currentUser, rolePermissions, userOverrides]
  );

  const checkCanAccessRoute = React.useCallback(
    (pathname, overrideUser = currentUser) => {
      return resolveCanAccessRoute(
        pathname,
        overrideUser,
        overrideUser?.roleId,
        rolePermissions,
        userOverrides
      );
    },
    [currentUser, rolePermissions, userOverrides]
  );

  // Value provided to consumers
  const contextValue = React.useMemo(
    () => ({
      isHydrated,
      currentUserId,
      currentUser,
      currentRole,
      roles,
      users,
      rolePermissions,
      userOverrides,
      switchUser,
      updateRolePermissions,
      updateUserOverrides,
      resetUserOverrides,
      hasModuleAccess: checkModuleAccess,
      hasSubmoduleAccess: checkSubmoduleAccess,
      hasPermission: checkPermission,
      canAccessRoute: checkCanAccessRoute,
    }),
    [
      isHydrated,
      currentUserId,
      currentUser,
      currentRole,
      roles,
      users,
      rolePermissions,
      userOverrides,
      switchUser,
      updateRolePermissions,
      updateUserOverrides,
      resetUserOverrides,
      checkModuleAccess,
      checkSubmoduleAccess,
      checkPermission,
      checkCanAccessRoute,
    ]
  );

  return (
    <AccessControlContext.Provider value={contextValue}>
      {children}
    </AccessControlContext.Provider>
  );
}

export function useAccessControl() {
  const context = React.useContext(AccessControlContext);
  if (!context) {
    throw new Error("useAccessControl must be used within an AccessControlProvider");
  }
  return context;
}
