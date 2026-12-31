export default {
    dashboard: {
        title: 'Dashboard',
        subtitle: 'Track trips, expenses, and distance by month or year.',
        summary: 'Statistics summary',
        summaryTrips: 'Total trips',
        summaryExpenses: 'Total expenses',
        summaryDistance: 'Total distance',
        summaryAlerts: 'Vehicle alerts',
        last12Months: 'Over the last 12 months',
        period: 'Time period',
        periodMenuLabel: 'Select time period',
        monthsGroup: 'By month (last 12 months)',
        yearsGroup: 'By year (last 5 years)',
        alertThreshold: 'Over {distance} km/month',
        tripChartTitle: 'Trips by month',
        expenseChartTitle: 'Expenses by month',
        monthlyChartDescription: 'Confirmed trips over the last 12 months.',
        vehicleCharts: 'Vehicle statistics',
        tripsByVehicle: 'Trips by vehicle',
        expensesByVehicle: 'Expenses by vehicle',
        noVehiclePeriodData: 'No vehicle data for this period.',
        distanceChartTitle: 'Distance by vehicle',
        distanceChartDescription:
            'Monthly distance for each vehicle. Confirmed trips only.',
        toggleVehicleSeries: 'Click to show or hide {vehicle} on the chart',
        warningThresholdLegend: 'Warning threshold: {distance} km',
        distanceWarningsTitle: 'Vehicle distance warnings',
        distanceWarningsDescription:
            'Vehicles with monthly distance greater than {distance} km.',
        vehicleColumn: 'Vehicle',
        monthColumn: 'Month',
        distanceColumn: 'Distance',
        noDistanceData: 'No distance data in the last 12 months.',
        noDistanceWarnings:
            'No vehicles exceeded the monthly distance threshold.',
    },
    adminLayout: {
        breadcrumbs: {
            dashboard: 'Dashboard',
            calendar: 'Calendar',
            users: 'Users Management',
            cars: 'Cars Management',
            trips: 'Trips Management',
            expenses: 'Expenses Management',
        },
    },
    clientLayout: {
        nav: {
            home: 'Home',
            trips: 'Trips',
            expenses: 'Expenses',
            contact: 'Contact',
        },
        openMenu: 'Open menu',
        navigationMenu: 'Navigation menu',
        logIn: 'Log in',
        register: 'Register',
        toggleAppearance: 'Toggle light/dark appearance',
        installPwa: 'Install app',
        installIosInstructions:
            'Tap Share in Safari, then choose "Add to Home Screen".',
        offlineBanner:
            'Offline - only cached data is available; write operations are temporarily unavailable.',
        adminDashboard: 'Admin dashboard',
        settings: 'Settings',
        logOut: 'Log out',
        languageSelection: 'Choose language',
        backHome: 'Back to home',
        footer: {
            description:
                'Plan itineraries and manage vehicles and expenses for all your trips.',
            product: 'Product',
            support: 'Support',
            legal: 'Legal',
            pricing: 'Pricing',
            faq: 'Frequently asked questions',
            terms: 'Terms of service',
            privacy: 'Privacy policy',
            repository: 'Source repository',
            documentation: 'Documentation',
            email: 'Email',
            rightsReserved: 'All rights reserved.',
            builtWith: 'Built with Laravel, Inertia, and shadcn-vue.',
        },
    },
    adminSidebar: {
        group: 'Navigation',
        dashboard: 'Dashboard',
        calendar: 'Calendar',
        users: 'Users',
        cars: 'Cars',
        trips: 'Trips',
        tripList: 'Trip list',
        tripExport: 'Export trips',
        expenses: 'Expenses',
        clientHome: 'Client home',
    },
    adminCalendar: {
        title: 'Vehicle calendar',
        vehicle: 'Vehicle',
        free: 'Free',
        advisor: 'Advisor',
        driver: 'Driver',
        previousWeek: 'Previous week',
        nextWeek: 'Next week',
        thisWeek: 'This week',
        quickRange: 'Select week',
        allVehicles: 'All vehicles',
        filterVehicle: 'Filter vehicle',
        sortBy: 'Sort',
        status: {
            pending: 'Pending',
            editing: 'Editing',
            confirmed: 'Confirmed',
        },
    },
    home: {
        pageTitle: 'Home',
        hero: {
            title: 'Manage trips, vehicles, and expenses',
            description:
                'Manage trips, vehicles, and expenses easily and efficiently in one place.',
        },
        stats: {
            trips: 'Trips',
            vehicles: 'Vehicles',
            members: 'Members',
        },
        features: {
            title: 'Key features',
            description: 'Everything you need to organize a complete trip.',
            itinerary: {
                title: 'Itinerary management',
                description:
                    'Create and track each trip itinerary with clearly organized destinations and times.',
            },
            vehicles: {
                title: 'Vehicle management',
                description:
                    'Track vehicles, license plates, and usage status for each trip.',
            },
            expenses: {
                title: 'Expense management',
                description:
                    'Record expenses, review totals, and export reports for each trip.',
            },
        },
        latestTrips: {
            title: 'Latest trips',
            description: 'Recently updated trip itineraries.',
            viewAll: 'View all',
            destinationFallback: 'Destination not updated',
            time: 'Dates',
            expense: 'Expenses',
            details: 'View details',
            emptyTitle: 'No trips yet',
            emptyDescription: 'Create your first trip to get started.',
        },
    },
    common: {
        cancel: 'Cancel',
        close: 'Close',
        delete: 'Delete',
        saving: 'Saving...',
        uploadingImages: 'Uploading images...',
        noData: 'No data available.',
        none: '—',
        yes: 'Yes',
        no: 'No',
        reason: 'Reason',
        note: 'Note',
        sentAt: 'Sent at',
        language: 'Language',
        search: 'Search',
        checkAll: 'Check all',
        clearAll: 'Clear all',
        required: 'Required',
        forbidden: 'You do not have permission to perform this action.',
        select: 'Select',
        selectAll: 'Select all users',
        selectedCount: '{count} selected',
        number: 'No.',
        actions: 'Actions',
        edit: 'Edit',
        save: 'Save',
        create: 'Create',
        view: 'View details',
        resultRange: 'Showing {from}–{to} of {total} users',
        resultEmpty: 'No users match the current filters',
    },

    role: {
        admin: 'Administrator',
        manager: 'Manager',
        editor: 'Editor',
        advisor: 'Advisor',
        driver: 'Driver',
    },

    car: {
        admin: { pageTitle: 'Car Management', listTitle: 'Cars' },
        create: 'Add car',
        stats: { total: 'Total cars' },
        status: {
            active: 'Active',
            inactive: 'Inactive',
        },
        fields: {
            id: 'ID',
            name: 'Car name',
            brand: 'Brand',
            model: 'Model',
            year: 'Year',
            licensePlate: 'License plate',
            owner: 'Owner',
            isActive: 'Active',
            createdAt: 'Created at',
            updatedAt: 'Updated at',
        },
        table: {
            id: 'ID',
            chooseColumns: 'Columns',
            displayColumns: 'Visible columns',
            columnsSelected: '{count}/{total} columns enabled',
            resetColumns: 'Reset to default',
        },
        filters: {
            searchPlaceholder:
                'Search by ID, name, brand, model, license plate, or owner...',
            brand: 'Brand',
            allBrands: 'All brands',
            status: 'Status',
            allStatuses: 'All statuses',
            reset: 'Clear filters',
            activeCount: '{count} filters active',
            resultRange: 'Showing {from}–{to} of {total} cars',
            resultEmpty: 'No cars match the current filters',
        },
        actions: {
            activate: 'Activate',
            deactivate: 'Deactivate',
            selectRow: 'Select car {name}',
            selectAll: 'Select all cars',
            viewNumber: 'View car #{id}',
        },
        dialog: {
            createTitle: 'Add car',
            viewTitle: 'Car details',
            editTitle: 'Edit car',
            description: 'Manage the car, owner, and active status.',
        },
        delete: {
            title: 'Delete car?',
            description:
                'Are you sure you want to delete {name}? This cannot be undone.',
        },
        bulk: {
            activateTitle: 'Activate selected cars?',
            activateDescription: '{count} selected cars will be activated.',
            deactivateTitle: 'Deactivate selected cars?',
            deactivateDescription: '{count} selected cars will be deactivated.',
            deleteTitle: 'Delete selected cars?',
            deleteDescription:
                '{count} selected cars will be deleted. Cars used by trips will be kept.',
            confirm: 'Confirm',
        },
        flash: {
            created: 'Car created.',
            updated: 'Car {name} was updated.',
            deleted: 'Car {name} was deleted.',
            activated: 'Car {name} was activated.',
            deactivated: 'Car {name} was deactivated.',
            bulkCompleted: 'Action completed for {count} cars.',
            bulkNoChanges:
                'No cars were changed. You may lack permission or the cars may be used by trips.',
            bulkSkipped:
                'Skipped {count} cars due to missing permissions or trip usage.',
        },
    },

    expense: {
        admin: { pageTitle: 'Expense Management', listTitle: 'Expenses' },
        create: 'Add expense',
        stats: { total: 'Total expenses' },
        status: {
            active: 'Active',
            inactive: 'Inactive',
        },
        fields: {
            id: 'ID',
            name: 'Expense name',
            overkmRate: 'Over-kilometer rate',
            overtimeRate: 'Overtime rate',
            overnightRate: 'Overnight rate',
            holidayRate: 'Holiday rate',
            note: 'Note',
            isActive: 'Active',
            createdBy: 'Created by',
            createdAt: 'Created at',
            updatedAt: 'Updated at',
        },
        table: {
            chooseColumns: 'Columns',
            displayColumns: 'Visible columns',
            columnsSelected: '{count}/{total} columns enabled',
            resetColumns: 'Reset to default',
        },
        filters: {
            searchPlaceholder: 'Search by ID, name, or note...',
            status: 'Status',
            allStatuses: 'All statuses',
            creator: 'Created by',
            allCreators: 'All creators',
            reset: 'Clear filters',
            activeCount: '{count} filters active',
            resultRange: 'Showing {from}–{to} of {total} expenses',
            resultEmpty: 'No expenses match the current filters',
        },
        actions: {
            activate: 'Activate',
            deactivate: 'Deactivate',
            selectRow: 'Select expense {name}',
            selectAll: 'Select all expenses',
            viewNumber: 'View expense #{id}',
        },
        dialog: {
            createTitle: 'Add expense',
            viewTitle: 'Expense details',
            editTitle: 'Edit expense',
            description: 'Manage expense rates, note, and active status.',
        },
        delete: {
            title: 'Delete expense?',
            description:
                'Are you sure you want to delete {name}? Expenses used by trips cannot be deleted.',
        },
        bulk: {
            activateTitle: 'Activate selected expenses?',
            activateDescription: '{count} selected expenses will be activated.',
            deactivateTitle: 'Deactivate selected expenses?',
            deactivateDescription:
                '{count} selected expenses will be deactivated.',
            deleteTitle: 'Delete selected expenses?',
            deleteDescription:
                '{count} selected expenses will be deleted. Expenses used by trips will be kept.',
            confirm: 'Confirm',
        },
        flash: {
            created: 'Expense created.',
            updated: 'Expense {name} was updated.',
            deleted: 'Expense {name} was deleted.',
            activated: 'Expense {name} was activated.',
            deactivated: 'Expense {name} was deactivated.',
            bulkCompleted: 'Action completed for {count} expenses.',
            bulkNoChanges:
                'No expenses were changed. You may lack permission or the expenses may be used by trips.',
            bulkSkipped:
                'Skipped {count} expenses due to missing permissions or trip usage.',
        },
    },

    user: {
        admin: { pageTitle: 'User Management', listTitle: 'Users' },
        create: 'Add user',
        system: 'System',
        stats: { total: 'Total users' },
        status: {
            active: 'Active',
            inactive: 'Inactive',
            verified: 'Verified',
            unverified: 'Unverified',
        },
        fields: {
            name: 'Name',
            email: 'Email',
            phone: 'Phone',
            roles: 'Roles',
            directPermissions: 'Direct permissions',
            password: 'Password',
            passwordConfirm: 'Confirm password',
            markVerified: 'Verify email',
            isActive: 'Active',
            createdBy: 'Created by',
            createdAt: 'Created at',
            updatedAt: 'Last updated',
            verified: 'Email verification',
        },
        actions: {
            activate: 'Activate',
            deactivate: 'Deactivate',
            assignRole: 'Assign roles and permissions',
            verify: 'Verify email',
            selectRow: 'Select user {name}',
            viewNumber: 'View user #{id}',
        },
        table: {
            chooseColumns: 'Columns',
            displayColumns: 'Visible columns',
            columnsSelected: '{count}/{total} columns enabled',
            resetColumns: 'Reset to default',
        },
        filters: {
            searchPlaceholder: 'Search by name, email, phone, or ID...',
            role: 'Role',
            allRoles: 'All roles',
            status: 'Status',
            allStatuses: 'All statuses',
            verification: 'Email verification',
            allVerification: 'All email statuses',
            creator: 'Created by',
            allCreators: 'All creators',
            reset: 'Clear filters',
            activeCount: '{count} filters active',
        },
        dialog: {
            createTitle: 'Add user',
            viewTitle: 'User details',
            editTitle: 'Edit user',
            description:
                'Manage account information, roles, and access permissions.',
            passwordHint: 'Leave blank to keep the current password',
        },
        delete: {
            title: 'Delete user?',
            description:
                'Are you sure you want to delete {name}? This cannot be undone.',
        },
        bulk: {
            activateTitle: 'Activate selected users?',
            activateDescription: 'The selected accounts will be activated.',
            deactivateTitle: 'Deactivate selected users?',
            deactivateDescription: 'The selected accounts will be deactivated.',
            deleteTitle: 'Delete selected users?',
            deleteDescription:
                'The selected accounts will be deleted. This cannot be undone.',
            confirm: 'Confirm',
        },
        accessControl: {
            manage: 'Manage roles & permissions',
            title: 'Manage roles and permissions',
            description:
                'Create and update roles and permissions available throughout the system.',
            roles: 'Roles',
            roleDescription: 'Choose permissions inherited by each role.',
            permissionCount: '{count} permissions',
            noRoles: 'No roles yet.',
            roleName: 'Role name',
            permissions: 'Permissions',
            noPermissions: 'No permissions yet.',
            createRole: 'Create role',
            permissionDescription:
                'Permissions can be assigned to roles or directly to users.',
            permissionName: 'Permission name',
            createPermission: 'Create permission',
            deleteConfirmation:
                'Delete “{name}”? Related access assignments will be removed.',
            reservedAdminRole:
                'The admin role is a system role and cannot be renamed.',
        },
        flash: {
            created: 'User {name} was created.',
            updated: 'User {name} was updated.',
            deleted: 'User {name} was deleted.',
            activated: 'Account {name} was activated.',
            deactivated: 'Account {name} was deactivated.',
            verified: 'Email for {name} was verified.',
            bulkEmpty: 'There are no valid users to update.',
            bulkActivated: '{count} users were activated.',
            bulkDeactivated: '{count} users were deactivated.',
            bulkDeleted: '{count} users were deleted.',
            bulkNoPermission:
                'You are not allowed to act on the selected users.',
            roleCreated: 'Role {name} was created.',
            roleUpdated: 'Role {name} was updated.',
            roleDeleted: 'Role {name} was deleted.',
            permissionCreated: 'Permission {name} was created.',
            permissionUpdated: 'Permission {name} was updated.',
            permissionDeleted: 'Permission {name} was deleted.',
        },
    },

    notifications: {
        title: 'Notifications',
        viewAll: 'View all notifications',
        showRecent: 'Show recent notifications',
        loadingAll: 'Loading notifications…',
        loadFailed: 'Could not load all notifications. Please try again.',
        unreadCount: '{count} unread',
        markAllRead: 'Mark all as read',
        markRead: 'Mark as read',
        empty: 'You have no notifications.',
        generic: 'You have a new notification.',
        trip: {
            submitted: 'Trip #{id} on {day} is awaiting your review.',
            confirmed: 'Trip #{id} on {day} was confirmed.',
            rejected: 'Trip #{id} on {day} was rejected and needs changes.',
            reopened: 'Trip #{id} on {day} was unlocked for editing.',
            reopenSubmitted:
                'A reopen request for trip #{id} on {day} is awaiting review.',
            reopenApproved:
                'The reopen request for trip #{id} on {day} was approved.',
            reopenRejected:
                'The reopen request for trip #{id} on {day} was rejected.',
        },
        user: {
            created: 'Your account has been created.',
            activated: 'Your account has been activated.',
            deactivated: 'Your account has been deactivated.',
            emailVerified: 'Your email has been verified.',
            accessUpdated:
                'Your roles or access permissions have been updated.',
        },
    },

    settings: {
        title: 'Settings',
        description: 'Manage your profile and account settings',
        profile: 'Profile',
        security: 'Security',
        appearance: 'Appearance',
        account: {
            title: 'Account settings',
            password: {
                show: 'Show password',
                hide: 'Hide password',
            },
            profile: {
                title: 'Profile',
                description: 'Update your name and email address',
                name: 'Name',
                namePlaceholder: 'Full name',
                email: 'Email address',
                emailPlaceholder: 'Email address',
                unverified: 'Your email address is unverified.',
                resend: 'Click here to re-send the verification email.',
                verificationSent:
                    'A new verification link has been sent to your email address.',
                save: 'Save',
            },
            security: {
                title: 'Update password',
                description:
                    'Ensure your account is using a long, random password to stay secure',
                currentPassword: 'Current password',
                newPassword: 'New password',
                confirmPassword: 'Confirm password',
                save: 'Save',
            },
            appearance: {
                title: 'Appearance settings',
                description: 'Update the appearance settings for your account',
                light: 'Light',
                dark: 'Dark',
                system: 'System',
            },
            delete: {
                title: 'Delete account',
                description: 'Delete your account and all of its resources',
                warning: 'Warning',
                caution: 'Please proceed with caution, this cannot be undone.',
                button: 'Delete account',
                confirmTitle: 'Are you sure you want to delete your account?',
                confirmDescription:
                    'Once your account is deleted, all of its resources and data will also be permanently deleted. Please enter your password to confirm.',
                password: 'Password',
                cancel: 'Cancel',
                confirm: 'Delete account',
            },
        },
        push: {
            title: 'Push notifications',
            description:
                'Receive notifications on your phone even when the app is closed.',
            enable: 'Enable notifications',
            disable: 'Disable notifications',
            test: 'Send test notification',
            unsupported:
                'Push notifications are not supported by this browser or device.',
            missingKeys: 'The server VAPID keys are missing.',
            permissionDenied: 'Notification permission was denied.',
            enabled: 'Push notifications are enabled.',
            disabled: 'Push notifications are disabled.',
            enableFailed: 'Could not enable push notifications.',
            disableFailed: 'Could not disable push notifications.',
            testSent: 'Test notification sent.',
            testFailed: 'Could not send the test notification.',
        },
    },

    trip: {
        pageTitle: 'Trip Management',
        listTitle: 'Trip Itinerary',
        create: 'Create Trip',

        status: {
            pending: 'Pending',
            editing: 'Editing',
            confirmed: 'Confirmed',
            rejected: 'Rejected',
        },

        table: {
            chooseColumns: 'Columns',
            displayColumns: 'Visible columns',
            columnsSelected: '{count}/{total} columns enabled',
            resetColumns: 'Reset to default',
            stt: 'No.',
            id: 'ID',
            advisor: 'Advisor',
            driver: 'Driver',
            origin: 'Origin',
            car: 'Car',
            destination: 'Destination',
            day: 'Day',
            time: 'Time',
            distance: 'Distance',
            status: 'Status',
            overnight: 'Overnight',
            holiday: 'Holiday',
            totalFee: 'Total fee',
            created_at: 'Created at',
            updated_at: 'Updated at',
            submitted_at: 'Submitted at',
            reviewed_at: 'Reviewed at',
            actions: 'Actions',
            reviewer: 'Reviewer',
        },

        filters: {
            searchPlaceholder:
                'Search by ID, advisor, driver, origin/destination...',
            status: 'Status',
            allStatus: 'All statuses',
            fromDate: 'From date',
            toDate: 'To date',
            reset: 'Clear filters',
            activeCount: '{count} filters active',
            searching: 'Searching...',
            resultCount: 'Found {count} trips',
            resultRange: 'Showing {from} – {to} of {total} trips',
            resultEmpty: 'No trips match the current filters',
            surcharge: 'Surcharges',
            overnight: 'Overnight',
            holiday: 'Holiday',
            anyValue: 'All',
            optionYes: 'Yes',
            optionNo: 'No',
        },

        actions: {
            view: 'Details',
            edit: 'Edit',
            editRejected: 'Fix & resubmit',
            requestReopen: 'Request unlock',
            delete: 'Delete',
            approveReopen: 'Approve unlock',
            rejectReopen: 'Reject unlock',
            confirm: 'Confirm',
            reject: 'Reject',
            backToView: 'Back to details',
            submitCreate: 'Create trip',
            submitUpdate: 'Save & submit',
            noneAvailable: 'No actions available for this trip.',
            viewNumber: 'View trip #{id}',
        },

        hints: {
            updateConfirmed:
                'Trip already confirmed — request an unlock to edit.',
            updateNoPermission: 'You are not allowed to edit this trip.',
            updatePending: 'Trip is pending — you can still edit it.',
            updateEditing: 'Unlocked — edit and save to resubmit.',
            updateRejected: 'Trip was rejected — fix it and resubmit.',
            deleteAllowed: 'Delete trip',
            deleteDenied: 'Only deletable before the trip is confirmed.',
            requestReopen: 'Ask the advisor to unlock this trip for editing.',
            approveReopen: 'Allow the driver to update this trip.',
            rejectReopen: 'Reject the unlock request.',
            confirm: 'Confirm this trip.',
            reject: 'Send a rejection reason to the driver.',
        },

        dialog: {
            createTitle: 'Create a new trip',
            viewTitle: 'Trip details',
            editTitle: 'Edit trip',
            viewDescription:
                'Read-only view. Use the buttons below to take action.',
        },

        form: {
            advisor: 'Advisor',
            selectAdvisor: '-- Select advisor --',
            driver: 'Driver',
            selectDriver: '-- Select driver --',
            day: 'Day',
            car: 'Car',
            selectCar: '-- Select car --',
            origin: 'Origin',
            destination: 'Destination',
            departureTime: 'Departure time',
            arrivalTime: 'Arrival time',
            odoStart: 'Odometer start',
            odoEnd: 'Odometer end',
            distanceAuto: 'Distance (auto)',
            overtime: 'Overtime (hours)',
            tollFee: 'Toll fee',
            airportFee: 'Airport / parking fee',
            overnight: 'Overnight',
            holiday: 'Holiday',
            note: 'Note',
        },
        validation: {
            reopen_request_reason_required:
                'Please enter a reason for editing this trip.',
            reopen_request_reason_min:
                'The reason must be at least 10 characters so the advisor can understand it.',
            reopen_request_reason_max:
                'The reason may not exceed 500 characters.',
            reopen_reason_required:
                'Please enter a reason for asking the driver to make changes.',
            reopen_reason_min: 'The reason must be at least 5 characters.',
            reopen_reason_max: 'The reason may not exceed 500 characters.',
            review_note_required:
                'Please explain why you are rejecting the request.',
            review_note_min: 'The review note must be at least 5 characters.',
            review_note_max: 'The review note may not exceed 500 characters.',
            trip_reject_reason_required:
                'Please explain why the trip is rejected so the driver knows what to fix.',
            trip_reject_reason_min:
                'The rejection reason must be at least 5 characters.',
            trip_reject_reason_max:
                'The rejection reason may not exceed 500 characters.',
        },
        conflicts: {
            trip_state_changed:
                'The trip status has changed. Please reload the page.',
            duplicate_reopen_request:
                'There is already a pending unlock request for this trip.',
            trip_not_reviewable: 'This trip is no longer awaiting review.',
            trips_missing: 'One or more trips no longer exist.',
            trips_not_reviewable:
                'One or more trips are no longer awaiting review.',
        },
        policy: {
            permissionDenied: 'You are not allowed to perform this action.',
            inactiveUser: 'Your account is currently inactive.',
            tripNotVisible: 'You are not allowed to view this trip.',
            notTripDriver: 'You are not the driver of this trip.',
            confirmedTripCannotBeEdited:
                'This trip is confirmed. Submit an unlock request to edit it.',
            tripNotEditable: 'This trip cannot be edited in its current state.',
            confirmedTripCannotBeDeleted:
                'This trip is confirmed and cannot be deleted.',
            tripNotDeletable: 'Only trips awaiting review can be deleted.',
            tripMustBeConfirmedToRequestReopen:
                'Unlock requests can only be sent for confirmed trips.',
            reopenRequestPending:
                'There is already a pending unlock request for this trip.',
            notTripAdvisor: 'You are not the advisor assigned to this trip.',
            tripNotReviewable: 'This trip is not awaiting review.',
            requestNotVisible:
                'You are not allowed to view this unlock request.',
            notRequestOwner: 'You did not create this request.',
            requestNotPending: 'This request has already been processed.',
        },

        detail: {
            generalInfo: 'Trip information',
            expenses: 'Expenses',
            route: 'Route',
            totalFee: 'Total fee',
            overtimeHours: '{count} h',
            distanceKm: '{value} km',
            title: {
                total_fee:
                    'Includes fees overtime, tolls, airport/terminal access, overnight, holiday',
            },
        },

        images: {
            label: 'Trip images',
            counter: '{current}/{max} images',
            countOnly: '{count} images',
            dropHint: 'Click to select images (JPG, PNG, WEBP · max 5MB each)',
            preview: 'Image preview',
            empty: 'This trip has no attached images.',
            alt: 'Image #{id}',
        },

        banners: {
            rejectedTitle: '{name} rejected this trip',
            rejectedEditHint: 'Please update and save to resubmit.',
            reopenApprovedTitle: '{name} approved the unlock request',
            reopenRejectedTitle: '{name} rejected the unlock request',
            reopenPendingTitle: 'Unlock request pending review',
            reviewNote: 'Note',
            noReviewNote: 'No note provided.',
            requestReason: 'Submitted reason',
            defaultApproveNote:
                'Unlock request approved. Please update the information.',
        },

        cell: {
            rejectedBy: '{name} rejected:',
            waitingReopen: 'Unlock pending:',
            reopenApproved: 'Unlock approved:',
            reopenRejected: 'Unlock rejected:',
            fallbackAdvisor: 'Advisor',
        },

        warnings: {
            pending:
                'This trip is awaiting advisor review. You can still edit it before confirmation.',
            editing: 'After saving, the trip returns to "Pending" status.',
            rejected: 'After saving, the trip will be resubmitted for review.',
        },

        deleteDialog: {
            title: 'Delete trip',
            description: 'This action cannot be undone.',
            confirmText: 'Permanently delete trip #{id} on {day} ({route})?',
        },

        reopenRequest: {
            title: 'Request edit unlock',
            description:
                'The request goes to the assigned advisor. Once approved, the trip becomes "Editing" and you can update it.',
            reasonLabel: 'Reason for editing',
            reasonPlaceholder:
                'E.g. Wrong ending odometer, should be 45,320. Missing toll receipt.',
            submit: 'Send request',
        },

        reopenReview: {
            approveTitle: 'Approve unlock request',
            rejectTitle: 'Reject unlock request',
            approveDescription:
                'The trip moves to "Editing" so the driver can update it.',
            rejectDescription: 'The trip stays "Confirmed".',
            requesterSaid: '{name} requested to edit:',
            noteLabel: 'Review note',
            approvePlaceholder:
                'E.g. Approved, please attach the receipt photo.',
            rejectPlaceholder: 'E.g. Explain the rejection reason.',
            approveSubmit: 'Approve unlock',
            rejectSubmit: 'Reject',
        },

        rejectTrip: {
            title: 'Reject trip',
            description:
                'The trip becomes "Rejected". The driver can edit and resubmit.',
            reasonLabel: 'Rejection reason',
            reasonPlaceholder:
                'E.g. Odometer mismatch, please re-take the dashboard photo.',
            submit: 'Reject trip',
        },

        bulkReview: {
            selected: '{count} trips selected',
            selectAll: 'Select all reviewable trips on this page',
            selectTrip: 'Select trip #{id}',
            confirm: 'Confirm selected',
            reject: 'Reject selected',
            rejectTitle: 'Reject multiple trips',
            rejectDescription:
                'You are about to reject {count} trips. This reason will apply to all selected trips.',
        },

        admin: {
            pageTitle: 'Trip administration',
            listTitle: 'All trips',
            pendingReopen: 'Pending unlock',
        },
        flash: {
            created: 'Trip created (#{id}, date: {day}). Awaiting approval.',
            updated: 'Trip updated (#{id}, date: {day}).',
            updatedByAdmin: 'Trip updated (#{id}, date: {day}).',
            updatedPending:
                'Trip #{id} updated (date: {day}). Still awaiting approval.',
            updatedRejected:
                'Rejected trip #{id} (date: {day}) has been updated and resubmitted for approval.',
            updatedEditing:
                'Trip #{id} (date: {day}) updated and moved back to "awaiting approval".',
            deleted: 'Trip #{id} (date: {day}) deleted.',
            reopenRequested:
                'Unlock request sent for trip #{id} - day: {day}. Please wait for the advisor.',
            reopenCancelled:
                'Unlock request cancelled for trip #{id} - day: {day}.',
            tripReopened:
                'Trip #{id} - day: {day} has been unlocked for editing. The driver can update it.',
            reopenApproved:
                'Trip #{id} - day: {day} has been unlocked. The driver can edit it.',
            reopenRejected:
                'Unlock request rejected for trip #{id} - day: {day}.',
            reviewConfirmed: 'Trip #{id} - day: {day} confirmed.',
            reviewRejected:
                'Trip #{id} - day: {day} rejected. The driver can edit it and resubmit.',
            bulkReviewConfirmed: '{count} trips confirmed.',
            bulkReviewRejected: '{count} trips rejected.',
        },
    },
} as const;
