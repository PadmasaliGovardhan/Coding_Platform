from django.shortcuts import render
from django.http import HttpResponse

def home(request):
    return HttpResponse("hii mawa")
def signup(request):
    return render(request, "mainapp/signup.html")

def login(request):
    return render(request, "mainapp/login.html")

def profile(request):
    return render(request, "mainapp/profile.html")
