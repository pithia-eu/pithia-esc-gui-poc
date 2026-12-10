import os


def gtm_processor(request):
    return {
        'gtm_id': os.environ.get('GTM_ID'),
    }