from django.shortcuts import render

# Create your views here.
from django.http import HttpResponse

def home(request):
    return render(request, 'home.html', {})

def login_view(request):
    # без логики — просто рендер страницы
    return render(request, 'auth_login.html', {})