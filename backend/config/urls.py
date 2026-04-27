from django.urls import path, include
from django.contrib import admin
from django.http import JsonResponse

def api_root(request):
    return JsonResponse({'message': 'Django API Server', 'endpoints': ['/api/auth/', '/api/hotels/', '/api/bookings/']})

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', api_root),
    path('api/auth/', include('accounts.urls')),
    path('api/', include('bookings.urls')),
]
