<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles = [
            'admin',
            'advisor',
            'driver',
            'editor',
            'manager',
            'partner',
        ];
        foreach ($roles as $role) {
            Role::findOrCreate($role, 'web');
        }

        $userPermissions = [
            'users.view-any',
            'users.view',
            'users.create',
            'users.create-admin',
            'users.update',
            'users.update-admin',
            'users.delete',
            'users.delete-admin',
            'users.toggle-active',
            'users.toggle-admin-active',
            'users.assign-role',
            'users.assign-role-admin',
            'users.verify-email',
            'users.reset-password',
            'users.manage-access-control',
        ];

        $carPermissions = [
            'cars.view-any',
            'cars.view',
            'cars.create',
            'cars.update',
            'cars.delete',
            'cars.toggle-active',
        ];

        $expensePermissions = [
            'expenses.view-any',
            'expenses.view',
            'expenses.create',
            'expenses.update',
            'expenses.delete',
            'expenses.toggle-active',
        ];

        $tripPermissions = [
            'trips.view-any',
            'trips.view',
            'trips.create',
            'trips.update',
            'trips.delete',
            'trips.request-reopen',
            'trips.review-reopen',
            'trips.review',
        ];

        $tripReopenRequestPermissions = [
            'trip-reopen-requests.view',
            'trip-reopen-requests.review',
            'trip-reopen-requests.cancel',
        ];

        $viewPermissions = [
            'dashboard.view',
            'setting.view',
            '',
        ];

        $permissions = array_merge(
            $userPermissions,
            $carPermissions,
            $expensePermissions,
            $tripPermissions,
            $tripReopenRequestPermissions,
            $viewPermissions
        );
        foreach ($permissions as $permission) {
            Permission::findOrCreate($permission, 'web');
        }

        // gan permission cho role
        $admin = Role::findOrCreate('admin', 'web');
        $admin->syncPermissions($permissions);

        $manager = Role::findOrCreate('manager', 'web');
        $manager->syncPermissions([
            'trips.view-any',
            'trips.view',
            'trips.create',
            'trips.update',
            'trips.delete',
            'trips.request-reopen',
            'trips.review-reopen',
            'trips.review',
            ...$tripReopenRequestPermissions,
            'users.view-any',
            'users.view',
            'users.create',
            'users.update',
            'users.delete',
            'users.toggle-active',
            'users.assign-role',
            'users.verify-email',
            'users.reset-password',
            'users.manage-access-control',
            ...$carPermissions,
            ...$expensePermissions,
        ]);

        $advisor = Role::findOrCreate('advisor', 'web');
        $advisor->syncPermissions([
            'trips.view',
            'trips.review-reopen',
            'trips.review',
            'trip-reopen-requests.view',
            'trip-reopen-requests.review',
        ]);
        $driver = Role::findOrCreate('driver', 'web');
        $driver->syncPermissions([
            'trips.view',
            'trips.create',
            'trips.update',
            'trips.request-reopen',
            'trip-reopen-requests.view',
            'trip-reopen-requests.cancel',
        ]);

        $editor = Role::findOrCreate('editor', 'web');
        $editor->syncPermissions([
            ...$carPermissions,
            ...$expensePermissions,
            'trips.view',
            'trips.create',
            'trips.update',
            'trips.request-reopen',
            'trip-reopen-requests.view',
            'trip-reopen-requests.cancel',
        ]);
        $partner = Role::findOrCreate('partner', 'web');
        $partner->syncPermissions([
            'trips.view',
        ]);

        app(PermissionRegistrar::class)
            ->forgetCachedPermissions();
    }
}
