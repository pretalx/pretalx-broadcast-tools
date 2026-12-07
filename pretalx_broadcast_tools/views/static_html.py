from django.views.generic.base import TemplateView

from pretalx.cfp.views.event import EventPageMixin


class BroadcastToolsLowerThirdsView(EventPageMixin, TemplateView):
    template_name = "pretalx_broadcast_tools/lower_thirds.html"


class BroadcastToolsRoomInfoView(EventPageMixin, TemplateView):
    template_name = "pretalx_broadcast_tools/room_info.html"


class BroadcastToolsRoomTimerView(EventPageMixin, TemplateView):
    template_name = "pretalx_broadcast_tools/room_timer.html"
