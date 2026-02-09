import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MOCK_ROLES, MOCK_PERMISSIONS } from '@enterprise/shared/data-access';
import { Role, Permission } from '@enterprise/shared/models';

interface PermissionMatrix {
  [permissionKey: string]: {
    [roleId: string]: boolean;
  };
}

@Component({
  selector: 'app-roles-page',
  imports: [CommonModule],
  templateUrl: './roles-page.html',
  styleUrl: './roles-page.scss',
})
export class RolesPage {
  roles = signal<Role[]>(MOCK_ROLES);
  permissions = signal<Permission[]>(MOCK_PERMISSIONS);

  // Group permissions by module
  permissionsByModule = computed(() => {
    const grouped = new Map<string, Permission[]>();
    this.permissions().forEach(permission => {
      const module = permission.module;
      if (!grouped.has(module)) {
        grouped.set(module, []);
      }
      grouped.get(module)!.push(permission);
    });
    return grouped;
  });

  // Create permission matrix for easy lookup
  permissionMatrix = computed(() => {
    const matrix: PermissionMatrix = {};
    this.permissions().forEach(permission => {
      matrix[permission.key] = {};
      this.roles().forEach(role => {
        matrix[permission.key][role.id] = role.permissions.includes(permission.key);
      });
    });
    return matrix;
  });

  getPermissionCount(role: Role): number {
    return role.permissions.length;
  }

  hasPermission(permissionKey: string, roleId: string): boolean {
    const matrix = this.permissionMatrix();
    return matrix[permissionKey]?.[roleId] || false;
  }

  togglePermission(permissionKey: string, roleId: string): void {
    const roles = this.roles();
    const updatedRoles = roles.map(role => {
      if (role.id === roleId) {
        const hasPermission = role.permissions.includes(permissionKey);
        const updatedPermissions = hasPermission
          ? role.permissions.filter(p => p !== permissionKey)
          : [...role.permissions, permissionKey];

        return { ...role, permissions: updatedPermissions };
      }
      return role;
    });

    this.roles.set(updatedRoles);
  }
}
