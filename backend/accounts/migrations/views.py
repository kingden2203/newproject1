from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .ml import analyze_image

class UploadScan(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        image = request.FILES["image"]
        result = analyze_image(image)

        return Response(result)
