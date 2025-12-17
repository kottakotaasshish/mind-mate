from django.urls import path
from . import views

urlpatterns = [
    path("health", views.health),

    # Auth
    path("signup", views.signup),
    path("login", views.login),

    # Chat handlers
    path("chats", views.chats_list),
    path("chats/new", views.new_chat),
    path("chats/<int:chat_id>/messages", views.chat_messages),
    path("chats/<int:chat_id>/send", views.send_message),
    path("chats/<int:chat_id>/clear", views.clear_chat),
]