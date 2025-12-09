from django.contrib import admin
from django.urls import path, include
from . import views



urlpatterns = [
    path('healthTest/', views.healthTest, name="HealthTest"),
    path('signup/', views.signup, name="signup"),
    path('login/', views.login, name="login"),
    path('profile/', views.profile, name='profile'),

    
]
