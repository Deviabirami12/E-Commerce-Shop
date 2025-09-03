from rest_framework.permissions import BasePermission, SAFE_METHODS

class IsAdminOrOwnerOrReadOnly(BasePermission):
    """
    Allow read-only for everyone.
    For unsafe methods allow if user is admin (role='admin') OR object.owner == request.user
    """
    def has_permission(self, request, view):
        # allow list & retrieve to everyone (default DRF setting may apply)
        if request.method in SAFE_METHODS:
            return True
        return request.user and request.user.is_authenticated

    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True
        # admin by role OR owner field matches
        if getattr(request.user, 'role', None) == 'admin':
            return True
        owner = getattr(obj, 'owner', None)
        return owner == request.user
