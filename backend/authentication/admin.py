# from django.contrib import admin
# from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
# from .models import User, Student, Parent, Teacher, PasswordResetToken


# @admin.register(User)
# class UserAdmin(BaseUserAdmin):
#     """
#     Admin configuration for custom User model
#     """
#     list_display = ('username', 'email', 'first_name', 'last_name', 'role', 'is_active', 'date_joined')
#     list_filter = ('role', 'is_active', 'is_staff', 'is_superuser', 'date_joined')
#     search_fields = ('username', 'email', 'first_name', 'last_name')
#     ordering = ('-date_joined',)
    
#     fieldsets = (
#         (None, {'fields': ('username', 'password')}),
#         ('Personal info', {'fields': ('first_name', 'last_name', 'email', 'phone', 'date_of_birth', 'address', 'profile_picture')}),
#         ('Role & Permissions', {'fields': ('role', 'is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions')}),
#         ('Important dates', {'fields': ('last_login', 'date_joined')}),
#     )
    
#     add_fieldsets = (
#         (None, {
#             'classes': ('wide',),
#             'fields': ('username', 'email', 'first_name', 'last_name', 'role', 'password1', 'password2'),
#         }),
#     )


# @admin.register(Student)
# class StudentAdmin(admin.ModelAdmin):
#     """
#     Admin configuration for Student model
#     """
#     list_display = ('user', 'grade', 'roll_number', 'parent', 'admission_date')
#     list_filter = ('grade', 'admission_date')
#     search_fields = ('user__username', 'user__first_name', 'user__last_name', 'roll_number')
#     raw_id_fields = ('user', 'parent')


# @admin.register(Parent)
# class ParentAdmin(admin.ModelAdmin):
#     """
#     Admin configuration for Parent model
#     """
#     list_display = ('user', 'occupation', 'workplace', 'relationship_with_student')
#     list_filter = ('occupation', 'relationship_with_student')
#     search_fields = ('user__username', 'user__first_name', 'user__last_name')
#     raw_id_fields = ('user',)


# @admin.register(Teacher)
# class TeacherAdmin(admin.ModelAdmin):
#     """
#     Admin configuration for Teacher model
#     """
#     list_display = ('user', 'employee_id', 'department', 'experience_years')
#     list_filter = ('department', 'experience_years')
#     search_fields = ('user__username', 'user__first_name', 'user__last_name', 'employee_id')
#     raw_id_fields = ('user',)
#     filter_horizontal = ('subjects',)


# @admin.register(PasswordResetToken)
# class PasswordResetTokenAdmin(admin.ModelAdmin):
#     """
#     Admin configuration for PasswordResetToken model
#     """
#     list_display = ('user', 'token', 'created_at', 'expires_at', 'is_used')
#     list_filter = ('is_used', 'created_at', 'expires_at')
#     search_fields = ('user__username', 'user__email', 'token')
#     readonly_fields = ('token', 'created_at')




from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin

from .models import (
    User,
    Parent,
    Student,
    Class,
    ParentRegistration,
    StudentRegistration,
    ParentStudentMapping,
    StudentProfile,
    PasswordResetToken,
    CoinTransaction,
    UserCoinBalance,
    StudentFeedback,
)

# -------------------------------------------------------------------
# Custom User admin (matches your actual fields)
# -------------------------------------------------------------------
@admin.register(User)
class UserAdmin(DjangoUserAdmin):
    model = User

    # Your model fields: firstname, lastname, email, username, phonenumber, role, createdat
    list_display = (
        'username', 'email', 'firstname', 'lastname',
        'role', 'is_active', 'is_staff', 'is_superuser',
        'createdat', 'last_login',
    )
    list_filter = ('role', 'is_active', 'is_staff', 'is_superuser')
    search_fields = ('username', 'email', 'firstname', 'lastname')
    ordering = ('-createdat',)

    fieldsets = (
        (None, {'fields': ('username', 'password')}),
        ('Personal info', {'fields': ('firstname', 'lastname', 'email', 'phonenumber')}),
        ('Permissions', {'fields': ('role', 'is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions')}),
        ('Important dates', {'fields': ('last_login', 'createdat')}),
    )

    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('username', 'email', 'firstname', 'lastname', 'role', 'password1', 'password2'),
        }),
    )

    readonly_fields = ('createdat', 'last_login')
    filter_horizontal = ('groups', 'user_permissions')


# -------------------------------------------------------------------
# Legacy models (match your actual field names/relations)
# -------------------------------------------------------------------
@admin.register(Parent)
class ParentAdmin(admin.ModelAdmin):
    # Parent has OneToOneField to User on field name "parent"
    list_display = ('parent',)
    search_fields = ('parent__username', 'parent__firstname', 'parent__lastname')
    raw_id_fields = ('parent',)


@admin.register(Class)
class ClassAdmin(admin.ModelAdmin):
    list_display = ('class_id', 'class_name')
    search_fields = ('class_name',)


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    # Student has OneToOneField "student" to User, FK "class_field" to Class, FK "parent" to Parent
    list_display = ('student', 'get_username', 'get_fullname', 'class_field', 'parent')
    list_filter = ('class_field',)
    search_fields = (
        'student__username',
        'student__firstname',
        'student__lastname',
        'parent__parent__username',
    )
    raw_id_fields = ('student', 'class_field', 'parent')

    def get_username(self, obj):
        return obj.student.username if obj.student_id else ''
    get_username.short_description = 'Username'

    def get_fullname(self, obj):
        if obj.student_id:
            first = obj.student.firstname or ''
            last = obj.student.lastname or ''
            return f"{first} {last}".strip()
        return ''
    get_fullname.short_description = 'Name'


# -------------------------------------------------------------------
# New registration/mapping/profile models
# -------------------------------------------------------------------
@admin.register(ParentRegistration)
class ParentRegistrationAdmin(admin.ModelAdmin):
    list_display = ('parent_id', 'first_name', 'last_name', 'email', 'phone_number', 'parent_username', 'created_at')
    search_fields = ('email', 'phone_number', 'parent_username', 'first_name', 'last_name')
    list_filter = ('created_at',)


@admin.register(StudentRegistration)
class StudentRegistrationAdmin(admin.ModelAdmin):
    list_display = ('student_id', 'first_name', 'last_name', 'student_username', 'student_email', 'parent_email', 'phone_number', 'created_at')
    search_fields = ('student_username', 'student_email', 'parent_email', 'first_name', 'last_name', 'phone_number')
    list_filter = ('created_at',)


@admin.register(ParentStudentMapping)
class ParentStudentMappingAdmin(admin.ModelAdmin):
    list_display = ('mapping_id', 'parent_email', 'student_id')
    search_fields = ('parent_email', 'student_id')


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = ('profile_id', 'student_id', 'student_username', 'parent_email', 'grade', 'school', 'course_id')
    search_fields = ('student_username', 'parent_email', 'grade', 'school')
    list_filter = ('grade',)


# -------------------------------------------------------------------
# Auth utilities / tokens
# -------------------------------------------------------------------
@admin.register(PasswordResetToken)
class PasswordResetTokenAdmin(admin.ModelAdmin):
    list_display = ('user', 'token', 'created_at', 'expires_at', 'is_used')
    list_filter = ('is_used', 'created_at', 'expires_at')
    search_fields = ('user__username', 'user__email', 'token')
    readonly_fields = ('token', 'created_at')


# -------------------------------------------------------------------
# Coins, balances, feedback
# -------------------------------------------------------------------
@admin.register(CoinTransaction)
class CoinTransactionAdmin(admin.ModelAdmin):
    list_display = ('transaction_id', 'get_student_username', 'transaction_type', 'coins', 'source', 'balance_after', 'created_at')
    list_filter = ('transaction_type', 'source', 'created_at')
    search_fields = ('student_id__student_username', 'source')
    raw_id_fields = ('student_id',)

    def get_student_username(self, obj):
        try:
            return obj.student_id.student_username
        except Exception:
            return ''
    get_student_username.short_description = 'Student Username'


@admin.register(UserCoinBalance)
class UserCoinBalanceAdmin(admin.ModelAdmin):
    list_display = ('balance_id', 'get_student_username', 'total_coins', 'total_earned', 'total_spent', 'last_transaction_at', 'updated_at')
    search_fields = ('student_id__student_username',)
    raw_id_fields = ('student_id',)

    def get_student_username(self, obj):
        try:
            return obj.student_id.student_username
        except Exception:
            return ''
    get_student_username.short_description = 'Student Username'


@admin.register(StudentFeedback)
class StudentFeedbackAdmin(admin.ModelAdmin):
    list_display = ('feedback_id', 'get_student_username', 'rating', 'coins_awarded', 'reward_received', 'created_at')
    list_filter = ('rating', 'reward_received', 'created_at')
    search_fields = ('student_id__student_username', 'comment')
    raw_id_fields = ('student_id',)

    def get_student_username(self, obj):
        try:
            return obj.student_id.student_username
        except Exception:
            return ''
    get_student_username.short_description = 'Student Username'







