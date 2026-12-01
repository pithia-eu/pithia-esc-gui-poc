from .services import CREATION_URL_BASE


def user_management_processor(request):
    return {
        'create_institution_url': CREATION_URL_BASE,
    }