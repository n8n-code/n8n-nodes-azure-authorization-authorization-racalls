import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureAuthorizationAuthorizationRacallsApi implements ICredentialType {
        name = 'N8nDevAzureAuthorizationAuthorizationRacallsApi';

        displayName = 'Azure Authorization Authorization Racalls API';

        icon: Icon = { light: 'file:../nodes/AzureAuthorizationAuthorizationRacalls/azure-authorization-authorization-racalls.png', dark: 'file:../nodes/AzureAuthorizationAuthorizationRacalls/azure-authorization-authorization-racalls.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Authorization Authorization Racalls API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
