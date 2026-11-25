"""This module contains methods for ScientificMetadata instances to
configure their 'json_support' fields (depending on metadata type)
upon saving to the database.

The configurations are in place to convert certain field values from dicts
to lists, which some other parts of the code expect when interacting with
these fields (e.g., when querying metadata for the search by content
functionalities). The dicts are generated when the xmltodict module converts
an XML document to JSON for the 'json_support' field, and it's not aware that
the field should support multiple items (e.g., only one item is present in
the XML, so the xmltodict library generates a dict for this instead of a list).
"""

import copy


def is_possible_to_convert_property_to_a_list(
        property_name: str,
        json_support: dict) -> bool:
    return (
        property_name in json_support
        and not isinstance(
            json_support.get(property_name),
            list
        ) 
    )


def convert_property_to_a_list_if_possible(
        property_name: str,
        json_support: dict) -> list:
    result = copy.deepcopy(json_support)
    if not is_possible_to_convert_property_to_a_list(
        property_name,
        json_support):
        return result
    result.update({
        property_name: [json_support.get(property_name)]
    })
    return result


# Projects
def configure_project_json_support(self, json_support: dict):
    result = convert_property_to_a_list_if_possible(
        'relatedParty',
        json_support
    )
    return result


# Platforms
def configure_platform_json_support(self, json_support: dict):
    result = copy.deepcopy(json_support)
    result = convert_property_to_a_list_if_possible(
        'relatedParty',
        result
    )
    result = convert_property_to_a_list_if_possible(
        'childPlatform',
        result
    )
    return result


# Operations
def configure_operation_json_support(self, json_support: dict):
    result = copy.deepcopy(json_support)
    result = convert_property_to_a_list_if_possible(
        'relatedParty',
        result
    )
    result = convert_property_to_a_list_if_possible(
        'platform',
        result
    )
    return result


# Instruments
def configure_instrument_json_support(self, json_support: dict):
    result = copy.deepcopy(json_support)
    result = convert_property_to_a_list_if_possible(
        'relatedParty',
        result
    )
    result = convert_property_to_a_list_if_possible(
        'operationalMode',
        result
    )
    return result


# Acquisition Capabilities
def configure_acquisition_capability_set_json_support(self, json_support: dict):
    result = copy.deepcopy(json_support)
    # Format the nested 'processCapability' property as a list, if it isn't
    # already.
    if ('capabilities' in result
        and 'processCapability' in result['capabilities']
        and not isinstance(result['capabilities']['processCapability'], list)):
        result['capabilities']['processCapability'] = [
            result['capabilities']['processCapability']
        ]
    return result


# Acquisitions
def configure_acquisition_json_support(self, json_support: dict):
    result = copy.deepcopy(json_support)
    # Format the nested 'capabilityLink' property as a list, if it isn't
    # already.
    if ('capabilityLinks' in result
        and 'capabilityLink' in result['capabilityLinks']
        and not isinstance(result['capabilityLinks']['capabilityLink'], list)):
        result['capabilityLinks']['capabilityLink'] = [
            result['capabilityLinks']['capabilityLink']
        ]
    return result


# Computation Capabilities
def configure_computation_capability_set_json_support(self, json_support: dict):
    result = copy.deepcopy(json_support)
    # Format the nested 'processCapability' property as a list, if it isn't
    # already.
    if ('capabilities' in result
        and 'processCapability' in result['capabilities']
        and not isinstance(result['capabilities']['processCapability'], list)):
        result['capabilities']['processCapability'] = [
            result['capabilities']['processCapability']
        ]
    result = convert_property_to_a_list_if_possible(
        'type',
        result
    )
    result = convert_property_to_a_list_if_possible(
        'childComputation',
        result
    )
    return result


# Computations
def configure_computation_json_support(self, json_support: dict):
    result = copy.deepcopy(json_support)
    result = convert_property_to_a_list_if_possible(
        'capability',
        result
    )
    # Format the nested 'capabilityLink' property as a list, if it isn't
    # already.
    if ('capabilityLinks' in result
        and 'capabilityLink' in result['capabilityLinks']
        and not isinstance(result['capabilityLinks']['capabilityLink'], list)):
        result['capabilityLinks']['capabilityLink'] = [
            result['capabilityLinks']['capabilityLink']
        ]
    return result


# Processes
def configure_process_json_support(self, json_support: dict):
    result = copy.deepcopy(json_support)
    result = convert_property_to_a_list_if_possible(
        'acquisitionComponent',
        result
    )
    result = convert_property_to_a_list_if_possible(
        'computationComponent',
        result
    )
    return result


# Data Collections
def configure_data_collection_json_support(self, json_support: dict):
    result = copy.deepcopy(json_support)
    result = convert_property_to_a_list_if_possible(
        'relatedParty',
        result
    )
    result = convert_property_to_a_list_if_possible(
        'type',
        result
    )
    result = convert_property_to_a_list_if_possible(
        'om:parameter',
        result
    )
    result = convert_property_to_a_list_if_possible(
        'project',
        result
    )
    # Format the nested 'namedRegion' property as a list, if it isn't
    # already.
    if ('om:featureOfInterest' in result
        and isinstance(result['om:featureOfInterest'], dict)
        and 'FeatureOfInterest' in result['om:featureOfInterest']
        and 'namedRegion' in result['om:featureOfInterest']['FeatureOfInterest']
        and not isinstance(result['om:featureOfInterest']['FeatureOfInterest']['namedRegion'], list)):
        result['om:featureOfInterest']['FeatureOfInterest']['namedRegion'] = [
            result['om:featureOfInterest']['FeatureOfInterest']['namedRegion']
        ]
    # Format the nested 'source' property as a list, if it isn't
    # already.
    if ('collectionResults' in result
        and 'source' in result['collectionResults']
        and not isinstance(result['collectionResults']['source'], list)):
        result['collectionResults']['source'] = [
            result['collectionResults']['source']
        ]
    # Format the nested 'dataFormat' property as a list, if it isn't
    # already.
    if ('collectionResults' in result
        and 'source' in result['collectionResults']):
        for source in result['collectionResults']['source']:
            source['OnlineResource']['dataFormat'] = convert_property_to_a_list_if_possible(
                'dataFormat',
                source['OnlineResource']
            )
    return result