export default {
    dashboard: {
        title: 'Tổng quan',
        subtitle:
            'Theo dõi chuyến đi, chi phí và quãng đường theo tháng hoặc năm.',
        summary: 'Tóm tắt thống kê',
        summaryTrips: 'Tổng số chuyến',
        summaryExpenses: 'Tổng chi phí',
        summaryDistance: 'Tổng quãng đường',
        summaryAlerts: 'Cảnh báo xe',
        last12Months: 'Trong 12 tháng gần nhất',
        period: 'Thời gian',
        periodMenuLabel: 'Chọn khoảng thời gian',
        monthsGroup: 'Theo tháng (12 tháng gần nhất)',
        yearsGroup: 'Theo năm (5 năm gần nhất)',
        alertThreshold: 'Vượt ngưỡng {distance} km/tháng',
        tripChartTitle: 'Số chuyến theo tháng',
        expenseChartTitle: 'Chi phí theo tháng',
        monthlyChartDescription:
            'Các chuyến đã xác nhận trong 12 tháng gần nhất.',
        vehicleCharts: 'Thống kê theo xe',
        tripsByVehicle: 'Số chuyến theo xe',
        expensesByVehicle: 'Chi phí theo xe',
        noVehiclePeriodData: 'Không có dữ liệu xe trong khoảng thời gian này.',
        distanceChartTitle: 'Quãng đường theo xe',
        distanceChartDescription:
            'Tổng km đã chạy theo tháng cho từng xe. Chỉ tính chuyến đã xác nhận.',
        toggleVehicleSeries: 'Nhấn để ẩn hoặc hiện {vehicle} trên biểu đồ',
        warningThresholdLegend: 'Ngưỡng cảnh báo {distance} km',
        distanceWarningsTitle: 'Cảnh báo xe vượt ngưỡng',
        distanceWarningsDescription:
            'Xe có tổng quãng đường trong tháng vượt quá {distance} km.',
        vehicleColumn: 'Xe',
        monthColumn: 'Tháng',
        distanceColumn: 'Quãng đường',
        noDistanceData: 'Chưa có dữ liệu quãng đường trong 12 tháng gần nhất.',
        noDistanceWarnings:
            'Không có xe nào vượt quá ngưỡng quãng đường trong tháng.',
    },
    adminLayout: {
        breadcrumbs: {
            dashboard: 'Tổng quan',
            calendar: 'Lịch',
            users: 'QL Người dùng',
            cars: 'QL Xe',
            trips: 'QL Chuyến đi',
            expenses: 'QL Chi phí',
        },
    },
    clientLayout: {
        nav: {
            home: 'Trang chủ',
            trips: 'Chuyến đi',
            expenses: 'Chi phí',
            contact: 'Liên hệ',
        },
        openMenu: 'Mở menu',
        navigationMenu: 'Menu điều hướng',
        logIn: 'Đăng nhập',
        register: 'Đăng ký',
        toggleAppearance: 'Đổi giao diện sáng/tối',
        installPwa: 'Cài đặt ứng dụng',
        installIosInstructions:
            'Nhấn nút Chia sẻ trên Safari, sau đó chọn "Thêm vào màn hình chính".',
        offlineBanner:
            'Đang ngoại tuyến - chỉ có dữ liệu đã lưu trong bộ nhớ đệm; thao tác ghi tạm thời không khả dụng.',
        adminDashboard: 'Trang quản trị',
        settings: 'Cài đặt',
        logOut: 'Đăng xuất',
        languageSelection: 'Chọn ngôn ngữ',
        backHome: 'Quay lại trang chủ',
        footer: {
            description:
                'Lên kế hoạch lịch trình, quản lý xe và chi phí cho mọi chuyến đi của bạn.',
            product: 'Sản phẩm',
            support: 'Hỗ trợ',
            legal: 'Pháp lý',
            pricing: 'Bảng giá',
            faq: 'Câu hỏi thường gặp',
            terms: 'Điều khoản sử dụng',
            privacy: 'Chính sách bảo mật',
            repository: 'Kho mã nguồn',
            documentation: 'Tài liệu',
            email: 'Email',
            rightsReserved: 'Đã đăng ký bản quyền.',
            builtWith: 'Xây dựng với Laravel, Inertia và shadcn-vue.',
        },
    },
    adminSidebar: {
        group: 'Điều hướng',
        dashboard: 'Tổng quan',
        calendar: 'Lịch',
        users: 'Người dùng',
        cars: 'Xe',
        trips: 'Chuyến đi',
        tripList: 'Danh sách chuyến đi',
        tripExport: 'Xuất chuyến đi',
        expenses: 'Chi phí',
        clientHome: 'Trang khách hàng',
    },
    adminCalendar: {
        title: 'Lịch xe',
        vehicle: 'Xe',
        free: 'Free',
        advisor: 'Cố vấn',
        driver: 'Tài xế',
        previousWeek: 'Tuần trước',
        nextWeek: 'Tuần sau',
        thisWeek: 'Tuần hiện tại',
        quickRange: 'Chọn tuần',
        allVehicles: 'Tất cả xe',
        filterVehicle: 'Lọc xe',
        sortBy: 'Sắp xếp',
        status: {
            pending: 'Chờ duyệt',
            editing: 'Đang chỉnh sửa',
            confirmed: 'Đã xác nhận',
        },
    },
    home: {
        pageTitle: 'Trang chủ',
        hero: {
            title: 'Quản lý hành trình chuyến đi, xe và chi phí',
            description:
                'Quản lý toàn diện các chuyến đi, phương tiện và chi phí một cách dễ dàng và hiệu quả.',
        },
        stats: {
            trips: 'Chuyến đi',
            vehicles: 'Phương tiện',
            members: 'Thành viên',
        },
        features: {
            title: 'Tính năng chính',
            description: 'Mọi thứ bạn cần để tổ chức một chuyến đi trọn vẹn.',
            itinerary: {
                title: 'Quản lý lịch trình',
                description:
                    'Tạo và theo dõi lịch trình từng chuyến đi, phân chia điểm đến và thời gian rõ ràng.',
            },
            vehicles: {
                title: 'Quản lý xe',
                description:
                    'Theo dõi danh sách xe, biển số và tình trạng sử dụng cho từng chuyến.',
            },
            expenses: {
                title: 'Quản lý chi phí',
                description:
                    'Ghi nhận chi phí phát sinh, tổng hợp và xuất báo cáo theo từng chuyến đi.',
            },
        },
        latestTrips: {
            title: 'Chuyến đi mới nhất',
            description: 'Lịch trình các chuyến đi vừa được cập nhật gần đây.',
            viewAll: 'Xem tất cả',
            destinationFallback: 'Chưa cập nhật điểm đến',
            time: 'Thời gian',
            expense: 'Chi phí',
            details: 'Xem chi tiết',
            emptyTitle: 'Chưa có chuyến đi nào',
            emptyDescription: 'Hãy tạo chuyến đi đầu tiên của bạn để bắt đầu.',
        },
    },
    common: {
        cancel: 'Huỷ',
        close: 'Đóng',
        delete: 'Xoá',
        saving: 'Đang lưu...',
        uploadingImages: 'Đang tải ảnh...',
        noData: 'Chưa có dữ liệu.',
        none: '—',
        yes: 'Có',
        no: 'Không',
        reason: 'Lý do',
        note: 'Ghi chú',
        sentAt: 'Gửi lúc',
        language: 'Ngôn ngữ',
        search: 'Tìm kiếm',
        checkAll: 'Chọn tất cả',
        clearAll: 'Bỏ chọn tất cả',
        required: 'Bắt buộc',
        forbidden: 'Bạn không có quyền thực hiện thao tác này.',
        select: 'Chọn',
        selectAll: 'Chọn tất cả người dùng',
        selectedCount: 'Đã chọn {count}',
        number: 'STT',
        actions: 'Thao tác',
        edit: 'Chỉnh sửa',
        save: 'Lưu',
        create: 'Tạo mới',
        view: 'Xem chi tiết',
        resultRange: 'Hiển thị {from}–{to} trên tổng {total} người dùng',
        resultEmpty: 'Không tìm thấy người dùng phù hợp',
    },

    role: {
        admin: 'Quản trị viên',
        manager: 'Quản lý',
        editor: 'Biên tập viên',
        advisor: 'Cố vấn',
        driver: 'Tài xế',
    },

    car: {
        admin: { pageTitle: 'Quản lý xe', listTitle: 'Danh sách xe' },
        create: 'Thêm xe',
        stats: { total: 'Tổng số xe' },
        status: {
            active: 'Đang hoạt động',
            inactive: 'Không hoạt động',
        },
        fields: {
            id: 'ID',
            name: 'Tên xe',
            brand: 'Thương hiệu',
            model: 'Mẫu xe',
            year: 'Năm sản xuất',
            licensePlate: 'Biển số xe',
            owner: 'Chủ sở hữu',
            isActive: 'Đang hoạt động',
            createdAt: 'Ngày tạo',
            updatedAt: 'Ngày cập nhật',
        },
        table: {
            id: 'ID',
            chooseColumns: 'Cột',
            displayColumns: 'Cột hiển thị',
            columnsSelected: 'Đang chọn {count}/{total} cột',
            resetColumns: 'Khôi phục mặc định',
        },
        filters: {
            searchPlaceholder:
                'Tìm theo ID, tên, thương hiệu, mẫu xe, biển số hoặc chủ sở hữu...',
            brand: 'Thương hiệu',
            allBrands: 'Tất cả thương hiệu',
            status: 'Trạng thái',
            allStatuses: 'Tất cả trạng thái',
            reset: 'Xóa bộ lọc',
            activeCount: 'Đang áp dụng {count} bộ lọc',
            resultRange: 'Hiển thị {from}–{to} trên tổng {total} xe',
            resultEmpty: 'Không tìm thấy xe phù hợp',
        },
        actions: {
            activate: 'Kích hoạt',
            deactivate: 'Ngừng hoạt động',
            selectRow: 'Chọn xe {name}',
            selectAll: 'Chọn tất cả xe',
            viewNumber: 'Xem chi tiết xe #{id}',
        },
        dialog: {
            createTitle: 'Thêm xe',
            viewTitle: 'Thông tin xe',
            editTitle: 'Chỉnh sửa xe',
            description:
                'Quản lý thông tin xe, chủ sở hữu và trạng thái hoạt động.',
        },
        delete: {
            title: 'Xóa xe?',
            description:
                'Bạn có chắc muốn xóa xe {name}? Hành động này không thể hoàn tác.',
        },
        bulk: {
            activateTitle: 'Kích hoạt các xe đã chọn?',
            activateDescription: 'Sẽ kích hoạt {count} xe đã chọn.',
            deactivateTitle: 'Ngừng hoạt động các xe đã chọn?',
            deactivateDescription: 'Sẽ ngừng hoạt động {count} xe đã chọn.',
            deleteTitle: 'Xóa các xe đã chọn?',
            deleteDescription:
                'Sẽ xóa {count} xe đã chọn. Xe đang được dùng trong chuyến đi sẽ được giữ lại.',
            confirm: 'Xác nhận',
        },
        flash: {
            created: 'Đã tạo xe mới.',
            updated: 'Đã cập nhật xe {name}.',
            deleted: 'Đã xóa xe {name}.',
            activated: 'Đã kích hoạt xe {name}.',
            deactivated: 'Đã ngừng hoạt động xe {name}.',
            bulkCompleted: 'Đã hoàn tất thao tác với {count} xe.',
            bulkNoChanges:
                'Không có xe nào được cập nhật. Có thể bạn không có quyền hoặc xe đang được dùng trong chuyến đi.',
            bulkSkipped:
                'Đã bỏ qua {count} xe do thiếu quyền hoặc đang được dùng trong chuyến đi.',
        },
    },

    expense: {
        admin: { pageTitle: 'Quản lý chi phí', listTitle: 'Danh sách chi phí' },
        create: 'Thêm khoản chi phí',
        stats: { total: 'Tổng khoản chi phí' },
        status: {
            active: 'Đang hoạt động',
            inactive: 'Không hoạt động',
        },
        fields: {
            id: 'ID',
            name: 'Tên khoản chi phí',
            overkmRate: 'Phí vượt km',
            overtimeRate: 'Phí làm thêm giờ',
            overnightRate: 'Phí qua đêm',
            holidayRate: 'Phí ngày lễ',
            note: 'Ghi chú',
            isActive: 'Đang hoạt động',
            createdBy: 'Người tạo',
            createdAt: 'Ngày tạo',
            updatedAt: 'Ngày cập nhật',
        },
        table: {
            chooseColumns: 'Cột',
            displayColumns: 'Cột hiển thị',
            columnsSelected: 'Đang chọn {count}/{total} cột',
            resetColumns: 'Khôi phục mặc định',
        },
        filters: {
            searchPlaceholder: 'Tìm theo ID, tên hoặc ghi chú...',
            status: 'Trạng thái',
            allStatuses: 'Tất cả trạng thái',
            creator: 'Người tạo',
            allCreators: 'Tất cả người tạo',
            reset: 'Xóa bộ lọc',
            activeCount: 'Đang áp dụng {count} bộ lọc',
            resultRange: 'Hiển thị {from}–{to} trên tổng {total} khoản chi phí',
            resultEmpty: 'Không tìm thấy khoản chi phí phù hợp',
        },
        actions: {
            activate: 'Kích hoạt',
            deactivate: 'Ngừng hoạt động',
            selectRow: 'Chọn khoản chi phí {name}',
            selectAll: 'Chọn tất cả khoản chi phí',
            viewNumber: 'Xem chi tiết khoản chi phí #{id}',
        },
        dialog: {
            createTitle: 'Thêm khoản chi phí',
            viewTitle: 'Thông tin khoản chi phí',
            editTitle: 'Chỉnh sửa khoản chi phí',
            description:
                'Quản lý mức phí áp dụng, ghi chú và trạng thái hoạt động.',
        },
        delete: {
            title: 'Xóa khoản chi phí?',
            description:
                'Bạn có chắc muốn xóa khoản chi phí {name}? Khoản đang được dùng trong chuyến đi không thể xóa.',
        },
        bulk: {
            activateTitle: 'Kích hoạt các khoản đã chọn?',
            activateDescription: 'Sẽ kích hoạt {count} khoản chi phí đã chọn.',
            deactivateTitle: 'Ngừng hoạt động các khoản đã chọn?',
            deactivateDescription:
                'Sẽ ngừng hoạt động {count} khoản chi phí đã chọn.',
            deleteTitle: 'Xóa các khoản đã chọn?',
            deleteDescription:
                'Sẽ xóa {count} khoản chi phí đã chọn. Khoản đang dùng trong chuyến đi sẽ được giữ lại.',
            confirm: 'Xác nhận',
        },
        flash: {
            created: 'Đã tạo khoản chi phí mới.',
            updated: 'Đã cập nhật khoản chi phí {name}.',
            deleted: 'Đã xóa khoản chi phí {name}.',
            activated: 'Đã kích hoạt khoản chi phí {name}.',
            deactivated: 'Đã ngừng hoạt động khoản chi phí {name}.',
            bulkCompleted: 'Đã hoàn tất thao tác với {count} khoản chi phí.',
            bulkNoChanges:
                'Không có khoản chi phí nào được cập nhật. Có thể bạn không có quyền hoặc khoản đang được dùng trong chuyến đi.',
            bulkSkipped:
                'Đã bỏ qua {count} khoản do thiếu quyền hoặc đang được dùng trong chuyến đi.',
        },
    },

    user: {
        admin: {
            pageTitle: 'Quản lý người dùng',
            listTitle: 'Danh sách người dùng',
        },
        create: 'Thêm người dùng',
        system: 'Hệ thống',
        stats: { total: 'Tổng người dùng' },
        status: {
            active: 'Đang hoạt động',
            inactive: 'Không hoạt động',
            verified: 'Đã xác minh',
            unverified: 'Chưa xác minh',
        },
        fields: {
            name: 'Họ và tên',
            email: 'Email',
            phone: 'Số điện thoại',
            roles: 'Vai trò',
            directPermissions: 'Quyền trực tiếp',
            password: 'Mật khẩu',
            passwordConfirm: 'Xác nhận mật khẩu',
            markVerified: 'Xác minh email',
            isActive: 'Đang hoạt động',
            createdBy: 'Người tạo',
            createdAt: 'Ngày tạo',
            updatedAt: 'Cập nhật lần cuối',
            verified: 'Xác minh email',
        },
        actions: {
            activate: 'Mở khóa',
            deactivate: 'Khóa',
            assignRole: 'Gán vai trò và quyền',
            verify: 'Xác minh email',
            selectRow: 'Chọn người dùng {name}',
            viewNumber: 'Xem chi tiết người dùng #{id}',
        },
        table: {
            chooseColumns: 'Cột',
            displayColumns: 'Cột hiển thị',
            columnsSelected: 'Đang chọn {count}/{total} cột',
            resetColumns: 'Khôi phục mặc định',
        },
        filters: {
            searchPlaceholder: 'Tìm theo tên, email, số điện thoại hoặc ID...',
            role: 'Vai trò',
            allRoles: 'Tất cả vai trò',
            status: 'Trạng thái',
            allStatuses: 'Tất cả trạng thái',
            verification: 'Xác minh email',
            allVerification: 'Tất cả trạng thái email',
            creator: 'Người tạo',
            allCreators: 'Tất cả người tạo',
            reset: 'Xóa bộ lọc',
            activeCount: 'Đang áp dụng {count} bộ lọc',
        },
        dialog: {
            createTitle: 'Thêm người dùng',
            viewTitle: 'Thông tin người dùng',
            editTitle: 'Chỉnh sửa người dùng',
            description:
                'Quản lý thông tin tài khoản, vai trò và quyền truy cập.',
            passwordHint: 'Để trống nếu không đổi mật khẩu',
        },
        delete: {
            title: 'Xóa người dùng?',
            description:
                'Bạn có chắc muốn xóa {name}? Hành động này không thể hoàn tác.',
        },
        bulk: {
            activateTitle: 'Mở khóa người dùng đã chọn?',
            activateDescription: 'Các tài khoản được chọn sẽ được kích hoạt.',
            deactivateTitle: 'Khóa người dùng đã chọn?',
            deactivateDescription: 'Các tài khoản được chọn sẽ bị vô hiệu hóa.',
            deleteTitle: 'Xóa người dùng đã chọn?',
            deleteDescription:
                'Các tài khoản được chọn sẽ bị xóa. Hành động này không thể hoàn tác.',
            confirm: 'Xác nhận',
        },
        accessControl: {
            manage: 'Quản lý vai trò & quyền',
            title: 'Quản lý vai trò và quyền',
            description:
                'Tạo và cập nhật vai trò, quyền truy cập dùng trên toàn hệ thống.',
            roles: 'Vai trò',
            roleDescription: 'Chọn các quyền được kế thừa bởi vai trò.',
            permissionCount: '{count} quyền',
            noRoles: 'Chưa có vai trò nào.',
            roleName: 'Tên vai trò',
            permissions: 'Quyền',
            noPermissions: 'Chưa có quyền nào.',
            createRole: 'Tạo vai trò',
            permissionDescription:
                'Quyền có thể được gán cho vai trò hoặc trực tiếp cho người dùng.',
            permissionName: 'Tên quyền',
            createPermission: 'Tạo quyền',
            deleteConfirmation:
                'Xác nhận xóa “{name}”? Quyền truy cập liên quan sẽ bị gỡ.',
            reservedAdminRole:
                'Vai trò admin là vai trò hệ thống và không thể đổi tên.',
        },
        flash: {
            created: 'Đã tạo người dùng {name}.',
            updated: 'Đã cập nhật người dùng {name}.',
            deleted: 'Đã xóa người dùng {name}.',
            activated: 'Đã mở khóa tài khoản {name}.',
            deactivated: 'Đã khóa tài khoản {name}.',
            verified: 'Đã xác minh email của {name}.',
            bulkEmpty: 'Không có người dùng hợp lệ để thao tác.',
            bulkActivated: 'Đã mở khóa {count} người dùng.',
            bulkDeactivated: 'Đã khóa {count} người dùng.',
            bulkDeleted: 'Đã xóa {count} người dùng.',
            bulkNoPermission:
                'Bạn không có quyền thao tác trên các người dùng đã chọn.',
            roleCreated: 'Đã tạo vai trò {name}.',
            roleUpdated: 'Đã cập nhật vai trò {name}.',
            roleDeleted: 'Đã xóa vai trò {name}.',
            permissionCreated: 'Đã tạo quyền {name}.',
            permissionUpdated: 'Đã cập nhật quyền {name}.',
            permissionDeleted: 'Đã xóa quyền {name}.',
        },
    },

    notifications: {
        title: 'Thông báo',
        viewAll: 'Xem tất cả thông báo',
        showRecent: 'Hiển thị thông báo gần đây',
        loadingAll: 'Đang tải thông báo…',
        loadFailed: 'Không thể tải tất cả thông báo. Vui lòng thử lại.',
        unreadCount: '{count} chưa đọc',
        markAllRead: 'Đánh dấu tất cả đã đọc',
        markRead: 'Đánh dấu đã đọc',
        empty: 'Bạn chưa có thông báo nào.',
        generic: 'Bạn có thông báo mới.',
        trip: {
            submitted: 'Chuyến #{id} ngày {day} đang chờ bạn duyệt.',
            confirmed: 'Chuyến #{id} ngày {day} đã được xác nhận.',
            rejected: 'Chuyến #{id} ngày {day} bị từ chối và cần chỉnh sửa.',
            reopened: 'Chuyến #{id} ngày {day} đã được mở khóa để chỉnh sửa.',
            reopenSubmitted:
                'Có yêu cầu mở khóa chuyến #{id} ngày {day} đang chờ duyệt.',
            reopenApproved:
                'Yêu cầu mở khóa chuyến #{id} ngày {day} đã được duyệt.',
            reopenRejected:
                'Yêu cầu mở khóa chuyến #{id} ngày {day} đã bị từ chối.',
        },
        user: {
            created: 'Tài khoản của bạn đã được tạo.',
            activated: 'Tài khoản của bạn đã được kích hoạt.',
            deactivated: 'Tài khoản của bạn đã bị vô hiệu hóa.',
            emailVerified: 'Email của bạn đã được xác minh.',
            accessUpdated:
                'Vai trò hoặc quyền truy cập của bạn đã được cập nhật.',
        },
    },

    settings: {
        title: 'Cài đặt',
        description: 'Quản lý hồ sơ và cài đặt tài khoản',
        profile: 'Hồ sơ',
        security: 'Bảo mật',
        appearance: 'Giao diện',
        account: {
            title: 'Cài đặt tài khoản',
            password: {
                show: 'Hiện mật khẩu',
                hide: 'Ẩn mật khẩu',
            },
            profile: {
                title: 'Hồ sơ',
                description: 'Cập nhật tên và địa chỉ email',
                name: 'Tên',
                namePlaceholder: 'Họ và tên',
                email: 'Địa chỉ email',
                emailPlaceholder: 'Địa chỉ email',
                unverified: 'Địa chỉ email của bạn chưa được xác minh.',
                resend: 'Nhấn vào đây để gửi lại email xác minh.',
                verificationSent: 'Đã gửi email xác minh mới.',
                save: 'Lưu',
            },
            security: {
                title: 'Cập nhật mật khẩu',
                description:
                    'Đảm bảo tài khoản sử dụng mật khẩu dài, ngẫu nhiên và bảo mật',
                currentPassword: 'Mật khẩu hiện tại',
                newPassword: 'Mật khẩu mới',
                confirmPassword: 'Xác nhận mật khẩu',
                save: 'Lưu',
            },
            appearance: {
                title: 'Cài đặt giao diện',
                description: 'Cập nhật giao diện cho tài khoản',
                light: 'Sáng',
                dark: 'Tối',
                system: 'Hệ thống',
            },
            delete: {
                title: 'Xóa tài khoản',
                description: 'Xóa tài khoản và toàn bộ dữ liệu liên quan',
                warning: 'Cảnh báo',
                caution: 'Hãy thận trọng, hành động này không thể hoàn tác.',
                button: 'Xóa tài khoản',
                confirmTitle: 'Bạn có chắc chắn muốn xóa tài khoản?',
                confirmDescription:
                    'Sau khi xóa tài khoản, toàn bộ dữ liệu liên quan cũng sẽ bị xóa vĩnh viễn. Hãy nhập mật khẩu để xác nhận.',
                password: 'Mật khẩu',
                cancel: 'Hủy',
                confirm: 'Xóa tài khoản',
            },
        },
        push: {
            title: 'Thông báo đẩy',
            description:
                'Nhận thông báo trên điện thoại ngay cả khi không mở ứng dụng.',
            enable: 'Bật thông báo',
            disable: 'Tắt thông báo',
            test: 'Gửi thông báo thử',
            unsupported:
                'Trình duyệt hoặc thiết bị của bạn chưa hỗ trợ thông báo đẩy.',
            missingKeys: 'Thiếu khóa VAPID của máy chủ.',
            permissionDenied: 'Bạn đã từ chối quyền thông báo.',
            enabled: 'Đã bật thông báo đẩy.',
            disabled: 'Đã tắt thông báo đẩy.',
            enableFailed: 'Không thể bật thông báo đẩy.',
            disableFailed: 'Không thể tắt thông báo đẩy.',
            testSent: 'Đã gửi thông báo thử.',
            testFailed: 'Không thể gửi thông báo thử.',
        },
    },

    trip: {
        pageTitle: 'Quản lý chuyến đi',
        listTitle: 'Danh sách chuyến đi',
        create: 'Thêm chuyến',

        status: {
            pending: 'Chờ duyệt',
            editing: 'Đang chỉnh sửa',
            confirmed: 'Đã xác nhận',
            rejected: 'Bị từ chối',
        },

        table: {
            chooseColumns: 'Cột',
            displayColumns: 'Cột hiển thị',
            columnsSelected: 'Đang chọn {count}/{total} cột',
            resetColumns: 'Khôi phục mặc định',
            stt: 'STT',
            id: 'ID',
            advisor: 'Cố vấn',
            driver: 'Tài xế',
            car: 'Xe',
            origin: 'Điểm đi',
            destination: 'Điểm đến',
            day: 'Ngày',
            time: 'Thời gian',
            distance: 'Quãng đường',
            status: 'Trạng thái',
            overnight: 'Nghỉ đêm',
            holiday: 'Ngày lễ',
            totalFee: 'Tổng phí',
            created_at: 'Ngày tạo',
            updated_at: 'Ngày cập nhật',
            submitted_at: 'Ngày gửi lại',
            reviewed_at: 'Ngày duyệt',
            actions: 'Thao tác',
            reviewer: 'Người duyệt',
        },

        filters: {
            searchPlaceholder: 'Tìm theo mã, cố vấn, tài xế, điểm đi/đến...',
            status: 'Trạng thái',
            allStatus: 'Tất cả trạng thái',
            fromDate: 'Từ ngày',
            toDate: 'Đến ngày',
            reset: 'Xoá bộ lọc',
            activeCount: 'Đang áp dụng {count} bộ lọc',
            searching: 'Đang tìm...',
            resultCount: 'Tìm thấy {count} chuyến đi',
            resultRange: 'Hiển thị {from} – {to} trên tổng {total} chuyến đi',
            resultEmpty: 'Không có chuyến đi nào khớp với điều kiện lọc',
            surcharge: 'Phụ phí',
            overnight: 'Nghỉ đêm',
            holiday: 'Ngày lễ',
            anyValue: 'Tất cả',
            optionYes: 'Có',
            optionNo: 'Không',
        },

        actions: {
            view: 'Chi tiết',
            edit: 'Sửa',
            editRejected: 'Sửa lại',
            requestReopen: 'Xin mở khoá',
            delete: 'Xoá',
            approveReopen: 'Duyệt mở khoá',
            rejectReopen: 'Từ chối mở khoá',
            confirm: 'Xác nhận',
            reject: 'Từ chối',
            backToView: 'Quay lại xem',
            submitCreate: 'Tạo chuyến',
            submitUpdate: 'Lưu & gửi duyệt',
            noneAvailable: 'Bạn không có thao tác khả dụng với chuyến này.',
            viewNumber: 'Xem chi tiết chuyến #{id}',
        },

        hints: {
            updateConfirmed:
                'Chuyến đã được xác nhận — hãy gửi yêu cầu mở khoá để chỉnh sửa.',
            updateNoPermission: 'Bạn không có quyền chỉnh sửa chuyến này.',
            updatePending: 'Chuyến đang chờ duyệt — vẫn có thể chỉnh sửa.',
            updateEditing:
                'Đã được mở khoá — chỉnh sửa rồi lưu để gửi duyệt lại.',
            updateRejected: 'Chuyến bị từ chối — sửa lại rồi gửi duyệt.',
            deleteAllowed: 'Xoá chuyến đi',
            deleteDenied: 'Chỉ xoá được khi chuyến chưa được xác nhận.',
            requestReopen: 'Gửi yêu cầu cố vấn mở khoá để chỉnh sửa.',
            approveReopen: 'Đồng ý cho tài xế cập nhật lại chuyến.',
            rejectReopen: 'Từ chối yêu cầu mở khoá.',
            confirm: 'Xác nhận chuyến đi này.',
            reject: 'Thông báo lý do từ chối cho tài xế.',
        },

        dialog: {
            createTitle: 'Tạo chuyến đi mới',
            viewTitle: 'Chi tiết chuyến đi',
            editTitle: 'Chỉnh sửa chuyến đi',
            viewDescription:
                'Chế độ xem dữ liệu, chỉ đọc. Dùng các nút bên dưới để thao tác.',
        },

        form: {
            advisor: 'Cố vấn',
            selectAdvisor: '-- Chọn cố vấn --',
            driver: 'Tài xế',
            selectDriver: '-- Chọn tài xế --',
            day: 'Ngày',
            car: 'Xe',
            selectCar: '-- Chọn xe --',
            origin: 'Điểm đi',
            destination: 'Điểm đến',
            departureTime: 'Giờ đi',
            arrivalTime: 'Giờ đến',
            odoStart: 'Odo bắt đầu',
            odoEnd: 'Odo kết thúc',
            distanceAuto: 'Quãng đường (tự tính)',
            overtime: 'Tăng ca (giờ)',
            tollFee: 'Phí cầu đường',
            airportFee: 'Phí sân bay / gửi xe',
            overnight: 'Nghỉ đêm',
            holiday: 'Ngày lễ',
            note: 'Ghi chú',
        },
        validation: {
            reopen_request_reason_required:
                'Vui lòng nhập lý do cần chỉnh sửa lại chuyến.',
            reopen_request_reason_min:
                'Lý do phải có ít nhất 10 ký tự để cố vấn hiểu rõ.',
            reopen_request_reason_max: 'Lý do tối đa 500 ký tự.',
            reopen_reason_required:
                'Vui lòng nhập lý do yêu cầu tài xế sửa lại.',
            reopen_reason_min: 'Lý do phải có ít nhất 5 ký tự.',
            reopen_reason_max: 'Lý do tối đa 500 ký tự.',
            review_note_required: 'Vui lòng nêu lý do từ chối yêu cầu.',
            review_note_min: 'Ghi chú phải có ít nhất 5 ký tự.',
            review_note_max: 'Ghi chú tối đa 500 ký tự.',
            trip_reject_reason_required:
                'Vui lòng nêu lý do từ chối để tài xế biết cần sửa gì.',
            trip_reject_reason_min: 'Lý do từ chối phải có ít nhất 5 ký tự.',
            trip_reject_reason_max: 'Lý do từ chối tối đa 500 ký tự.',
        },
        conflicts: {
            trip_state_changed:
                'Trạng thái chuyến vừa thay đổi, vui lòng tải lại trang.',
            duplicate_reopen_request:
                'Đã có yêu cầu mở khoá đang chờ duyệt cho chuyến này.',
            trip_not_reviewable: 'Chuyến không còn ở trạng thái chờ duyệt.',
            trips_missing: 'Một hoặc nhiều chuyến không còn tồn tại.',
            trips_not_reviewable:
                'Một hoặc nhiều chuyến không còn ở trạng thái chờ duyệt.',
        },
        policy: {
            permissionDenied: 'Bạn không có quyền thực hiện thao tác này.',
            inactiveUser: 'Tài khoản của bạn hiện không hoạt động.',
            tripNotVisible: 'Bạn không có quyền xem chuyến đi này.',
            notTripDriver: 'Bạn không phải tài xế của chuyến đi này.',
            confirmedTripCannotBeEdited:
                'Chuyến đã được xác nhận. Vui lòng gửi yêu cầu mở khóa để chỉnh sửa.',
            tripNotEditable:
                'Không thể chỉnh sửa chuyến ở trạng thái hiện tại.',
            confirmedTripCannotBeDeleted:
                'Chuyến đã được xác nhận và không thể xóa.',
            tripNotDeletable: 'Chỉ có thể xóa chuyến ở trạng thái chờ duyệt.',
            tripMustBeConfirmedToRequestReopen:
                'Chỉ có thể gửi yêu cầu mở khóa cho chuyến đã được xác nhận.',
            reopenRequestPending:
                'Đã có yêu cầu mở khóa đang chờ duyệt cho chuyến này.',
            notTripAdvisor: 'Bạn không phải cố vấn phụ trách chuyến đi này.',
            tripNotReviewable: 'Chuyến đi này không ở trạng thái chờ duyệt.',
            requestNotVisible: 'Bạn không có quyền xem yêu cầu mở khóa này.',
            notRequestOwner: 'Bạn không phải người tạo yêu cầu này.',
            requestNotPending: 'Yêu cầu này đã được xử lý trước đó.',
        },

        detail: {
            generalInfo: 'Thông tin chuyến đi',
            expenses: 'Chi phí',
            route: 'Hành trình',
            totalFee: 'Tổng chi phí',
            overtimeHours: '{count} giờ',
            distanceKm: '{value} km',
            title: {
                total_fee:
                    'Gồm phí tăng ca, cầu đường, sân bay/bến bãi, qua đêm, ngày lễ',
            },
        },

        images: {
            label: 'Hình ảnh chuyến đi',
            counter: '{current}/{max} ảnh',
            countOnly: '{count} ảnh',
            dropHint: 'Nhấn để chọn ảnh (JPG, PNG, WEBP · tối đa 5MB/ảnh)',
            preview: 'Xem ảnh',
            empty: 'Chuyến này chưa có ảnh đính kèm.',
            alt: 'Ảnh #{id}',
        },

        banners: {
            rejectedTitle: '{name} đã từ chối chuyến này',
            rejectedEditHint: 'Vui lòng chỉnh sửa và lưu để gửi duyệt lần nữa.',
            reopenApprovedTitle: '{name} đã duyệt yêu cầu mở khoá',
            reopenRejectedTitle: '{name} đã từ chối yêu cầu mở khoá',
            reopenPendingTitle: 'Đang chờ duyệt yêu cầu mở khoá',
            reviewNote: 'Ghi chú',
            noReviewNote: 'Không kèm ghi chú.',
            requestReason: 'Lý do đã gửi',
            defaultApproveNote:
                'Đã duyệt yêu cầu mở khoá. Vui lòng cập nhật lại thông tin.',
        },

        cell: {
            rejectedBy: '{name} từ chối:',
            waitingReopen: 'Chờ duyệt mở khoá:',
            reopenApproved: 'Đã duyệt mở khoá:',
            reopenRejected: 'Từ chối mở khoá:',
            fallbackAdvisor: 'Cố vấn',
        },

        warnings: {
            pending:
                'Chuyến đang chờ cố vấn duyệt. Bạn vẫn có thể chỉnh sửa trước khi được xác nhận.',
            editing:
                'Sau khi lưu, chuyến sẽ chuyển lại trạng thái "Chờ duyệt".',
            rejected: 'Sau khi lưu, chuyến sẽ được gửi duyệt lại.',
        },

        deleteDialog: {
            title: 'Xoá chuyến đi',
            description: 'Hành động này không thể hoàn tác.',
            confirmText:
                'Bạn chắc chắn muốn xoá vĩnh viễn chuyến #{id} ngày {day} ({route})?',
        },

        reopenRequest: {
            title: 'Yêu cầu mở khoá chỉnh sửa',
            description:
                'Yêu cầu sẽ được gửi tới cố vấn phụ trách. Sau khi được duyệt, chuyến chuyển sang trạng thái "Đang chỉnh sửa" và bạn có thể cập nhật lại.',
            reasonLabel: 'Lý do cần chỉnh sửa',
            reasonPlaceholder:
                'VD: Nhập sai odo kết thúc, đúng là 45.320. Thiếu hoá đơn phí cầu đường.',
            submit: 'Gửi yêu cầu',
        },

        reopenReview: {
            approveTitle: 'Duyệt yêu cầu mở khoá',
            rejectTitle: 'Từ chối yêu cầu mở khoá',
            approveDescription:
                'Chuyến sẽ chuyển sang trạng thái "Đang chỉnh sửa" để tài xế cập nhật.',
            rejectDescription: 'Chuyến giữ nguyên trạng thái "Đã xác nhận".',
            requesterSaid: '{name} yêu cầu chỉnh sửa lại:',
            noteLabel: 'Ghi chú phản hồi',
            approvePlaceholder: 'VD: Đồng ý, nhớ đính kèm ảnh hoá đơn.',
            rejectPlaceholder: 'VD: Nêu rõ lý do từ chối.',
            approveSubmit: 'Duyệt mở khoá',
            rejectSubmit: 'Từ chối',
        },

        rejectTrip: {
            title: 'Từ chối chuyến đi',
            description:
                'Chuyến sẽ chuyển sang trạng thái "Bị từ chối". Tài xế có thể chỉnh sửa và gửi lại.',
            reasonLabel: 'Lý do từ chối',
            reasonPlaceholder:
                'VD: Số odo không khớp, vui lòng chụp lại ảnh đồng hồ.',
            submit: 'Từ chối chuyến',
        },

        bulkReview: {
            selected: 'Đã chọn {count} chuyến',
            selectAll: 'Chọn tất cả chuyến có thể duyệt trên trang này',
            selectTrip: 'Chọn chuyến #{id}',
            confirm: 'Xác nhận đã chọn',
            reject: 'Từ chối đã chọn',
            rejectTitle: 'Từ chối nhiều chuyến',
            rejectDescription:
                'Bạn sắp từ chối {count} chuyến. Lý do này sẽ được áp dụng cho tất cả chuyến đã chọn.',
        },

        admin: {
            pageTitle: 'Quản trị chuyến đi',
            listTitle: 'Tất cả chuyến đi',
            pendingReopen: 'Chờ duyệt mở khoá',
        },
        flash: {
            created:
                'Đã tạo chuyến đi (#{id}, ngày: {day}). Chuyến đi đang chờ duyệt.',
            updated: 'Đã cập nhật chuyến đi (#{id}, ngày: {day}).',
            updatedByAdmin: 'Đã cập nhật chuyến đi (#{id}, ngày: {day}).',
            updatedPending:
                'Đã cập nhật chuyến đi #{id}, ngày: {day}. Chuyến đi vẫn đang chờ duyệt.',
            updatedRejected:
                'Đã cập nhật chuyến đi #{id}, ngày: {day} từng bị từ chối. Chuyến đi được gửi lại để duyệt.',
            updatedEditing:
                'Đã cập nhật chuyến đi #{id}, ngày: {day}. Chuyến đi chuyển về trạng thái "chờ duyệt".',
            deleted: 'Đã xoá chuyến đi (ID: {id}, ngày: {day}).',
            reopenRequested:
                'Đã gửi yêu cầu mở khoá chuyến #{id}, ngày: {day}. Vui lòng chờ cố vấn duyệt.',
            reopenCancelled:
                'Đã huỷ yêu cầu mở khoá chuyến #{id}, ngày: {day}.',
            tripReopened:
                'Đã mở khoá chỉnh sửa cho chuyến #{id}, ngày: {day}. Tài xế có thể cập nhật lại.',
            reopenApproved:
                'Đã mở khoá chuyến #{id}, ngày: {day}. Tài xế có thể chỉnh sửa.',
            reopenRejected:
                'Đã từ chối yêu cầu mở khoá chuyến #{id}, ngày: {day}.',
            reviewConfirmed: 'Đã xác nhận chuyến #{id}, ngày: {day}.',
            reviewRejected:
                'Đã từ chối chuyến #{id}, ngày: {day}. Tài xế có thể chỉnh sửa lại.',
            bulkReviewConfirmed: 'Đã xác nhận {count} chuyến.',
            bulkReviewRejected: 'Đã từ chối {count} chuyến.',
        },
    },
} as const;
