from django.shortcuts import render, redirect
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework import status
from rest_framework_simplejwt import authentication
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model, authenticate

from django.contrib.auth.models import User


@api_view(["GET"])
def healthTest(request):
    return Response(
        {"data" : "Hii from API",
         "status" : "Ok"},
        status=status.HTTP_200_OK
    )

@api_view(["POST"])

def signup(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')

    if not username or not password:
        return Response(
            {'details' : 'enter username and password'},
            status=status.HTTP_400_BAD_REQUEST
        
        )
    User.objects.create_user(
        username=username,
        email=email,
        password=password
    )
    return Response(
        {'details' : 'successfully created a user'},
        status=status.HTTP_201_CREATED
    )


@api_view(["POST"])

def login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    if(not username or not password):
        return Response(
            {"details" : "enter user details ra unga....!"},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    user = authenticate(request, username=username, password=password)

    if(user is None):
        return Response(
            {'details' : 'correct ga enter chey beyy......'},
            status=status.HTTP_401_UNAUTHORIZED

        )
    
    refresh = RefreshToken.for_user(user)

    return Response(
        {
            'access' : str(refresh.access_token),
            'refresh' : str(refresh)
        },
        status=status.HTTP_200_OK

    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):
    user = request.user
    return Response(
        {'username' : user.username,
         'email' : user.email
         },
         status=status.HTTP_200_OK  
    )
    
        

    





