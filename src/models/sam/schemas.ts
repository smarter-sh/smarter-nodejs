/**
 * The tolerant JSON Schema of every SAM kind: the platform's schema without `additionalProperties: false`.
 *
 * Do not edit: run `make sam-models`.
 */

/** The JSON Schema of each kind, by its manifest `kind`. */
export const SAM_SCHEMAS: Readonly<Record<string, object>> = {
  Account: {
    $defs: {
      SAMAccountMetadata: {
        description: "Smarter API Account Manifest - Metadata class.",
        properties: {
          accountNumber: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Account.metadata.accountNumber[str]. The 12-digit number of the Smarter Account, in the format '####-####-####'. Applying a manifest that creates the account gives it this number, so that an organization's accounts have the same numbers on every platform; omitted, a new account gets a random one. It never changes: a manifest whose number differs from its existing account's is refused.",
          },
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMAccountMetadata",
        type: "object",
      },
      SAMAccountSpec: {
        description: "Smarter API Account Manifest Account.spec.",
        properties: {
          config: {
            $ref: "#/$defs/SAMAccountSpecConfig",
            description: "Account.spec.config[object]. The configuration for the Account.",
          },
        },
        required: ["config"],
        title: "SAMAccountSpec",
        type: "object",
      },
      SAMAccountSpecConfig: {
        description: "Smarter API Account Manifest Account.spec.config.",
        properties: {
          address1: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Account.spec.configuration.address1[str]. The primary address for the Account.",
          },
          address2: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Account.spec.configuration.address2[str]. Optional. The secondary address for the Account.",
          },
          city: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Account.spec.configuration.city[str]. The city for the Account.",
          },
          companyName: {
            description:
              "Account.spec.configuration.companyName[str]. The legal entity of your Smarter Account for invoicing and legal correspondence.",
            type: "string",
          },
          country: {
            default: "US",
            description:
              "Account.spec.configuration.country[str]. The ISO 3166 country code for the Account. Default: USA.",
            type: "string",
          },
          currency: {
            default: "USD",
            description:
              "Account.spec.configuration.currency[str]. The primary ISO 4217 currency for the Account. Default: USD.",
            type: "string",
          },
          language: {
            default: "en-US",
            description:
              "Account.spec.configuration.language[str]. The primary BCP 47 language tag for the Account. Default: en-US.",
            type: "string",
          },
          parent: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Account.spec.configuration.parent[str]. Optional. The account number of the Account above this one in its organization, e.g. a department's company. Omitted means directly under the Smarter account, the root of the account tree.",
          },
          phoneNumber: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Account.spec.configuration.phoneNumber[str]. The primary phone number for the Account.",
          },
          postalCode: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Account.spec.configuration.postalCode[str]. The postal code for the Account.",
          },
          shareScope: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Account.spec.configuration.shareScope[str]. Optional. The account number of this Account or one of its ancestors, whose whole subtree may read this account's resources, e.g. an IT department that shares its Secrets and Connections with its company. Omitted means that the account shares nothing.",
          },
          state: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Account.spec.configuration.state[str]. The state for the Account.",
          },
          timezone: {
            default: "America/New_York",
            description:
              "Account.spec.configuration.timezone[str]. The primary IANA timezone for the Account. Default: America/New_York.",
            type: "string",
          },
          useSharedResources: {
            default: true,
            description:
              "Account.spec.configuration.useSharedResources[bool]. Optional. Whether this Account, and every one under it, may use what accounts outside its own subtree share. The Smarter account's resources, e.g. its Providers, are always shared. Omitted means yes.",
            type: "boolean",
          },
        },
        required: ["companyName"],
        title: "SAMAccountSpecConfig",
        type: "object",
      },
      SAMAccountStatus: {
        description: "Smarter API Account Manifest - Status class.",
        properties: {
          adminAccount: {
            description: "Account.status.adminAccount: The designated Smarter admin user for this Account. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "adminAccount"],
        title: "SAMAccountStatus",
        type: "object",
      },
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Account",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMAccountMetadata",
        description: "Account.metadata[obj]: Required, the Account metadata.",
      },
      spec: { $ref: "#/$defs/SAMAccountSpec", description: "Account.spec[obj]: Required, the Account specification." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMAccountStatus" }, { type: "null" }],
        default: null,
        description: "Account.status[obj]: Optional, Read-only. Stateful status information about the Account.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMAccount",
    type: "object",
  },
  ApiConnection: {
    $defs: {
      ApiConnection: {
        description: "Smarter API - generic API Connection class.",
        properties: {
          apiKey: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The API key for authentication, if required.",
          },
          authMethod: {
            default: "none",
            description: "The authentication method to use. Example: 'Basic Auth', 'Token Auth'.",
            type: "string",
          },
          baseUrl: { description: "The root domain of the API. Example: 'https://api.example.com'.", type: "string" },
          proxyHost: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The remote host of the proxy connection.",
          },
          proxyPassword: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The password for the proxy connection.",
          },
          proxyPort: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The port of the proxy connection.",
          },
          proxyProtocol: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The protocol of the proxy connection. Example: 'http', 'https'.",
          },
          proxyUsername: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The username for the proxy connection.",
          },
          timeout: {
            default: 30,
            description: "The timeout for the API request in seconds. Default is 30 seconds.",
            minimum: 1,
            type: "integer",
          },
        },
        required: ["baseUrl"],
        title: "ApiConnection",
        type: "object",
      },
      SAMApiConnectionSpec: {
        description: "Smarter API Api Connection Manifest ApiConnection.spec.",
        properties: {
          connection: {
            $ref: "#/$defs/ApiConnection",
            description: "ApiConnection.spec.connection[obj]: the connection settings of the ApiConnection",
          },
        },
        required: ["connection"],
        title: "SAMApiConnectionSpec",
        type: "object",
      },
      SAMConnectionCommonMetadata: {
        description: "Smarter API Connection Manifest - common Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMConnectionCommonMetadata",
        type: "object",
      },
      SAMConnectionCommonStatus: {
        description: "Smarter API Connection Manifest - Status class.",
        properties: {
          account_number: {
            description: "Connection.status.account_number: The account owner of this Connection. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "Connection.status.username: The Smarter user who created this Connection. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "account_number", "username"],
        title: "SAMConnectionCommonStatus",
        type: "object",
      },
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
    },
    description: "Smarter API Connection Manifest - ApiConnection Model",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMConnectionCommonMetadata",
        description: "Connection.metadata[obj]: Required, the Connection metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMApiConnectionSpec",
        description: "ApiConnection.spec[obj]: Required, the ApiConnection specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMConnectionCommonStatus" }, { type: "null" }],
        default: null,
        description: "Connection.status[obj]: Optional, Read-only. Stateful status information about the Connection.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMApiConnection",
    type: "object",
  },
  ApiPlugin: {
    $defs: {
      ApiData: {
        description: "Smarter API - apiData class.",
        properties: {
          body: {
            anyOf: [{ additionalProperties: true, type: "object" }, { items: {}, type: "array" }, { type: "null" }],
            default: null,
            description: "Any valid JSON object containing the body of the API request, if applicable.",
          },
          endpoint: {
            description: "The endpoint path for the API. Example: '/v1/weather'.",
            maxLength: 255,
            type: "string",
          },
          headers: {
            anyOf: [{ items: { $ref: "#/$defs/RequestHeader" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "A list of JSON dict containing headers to be sent with the API request. Example: {'Authorization': 'Bearer <token>'}",
          },
          limit: {
            anyOf: [{ exclusiveMinimum: 1, type: "integer" }, { type: "null" }],
            default: 100,
            description: "The maximum number of records to return from the API. Default is 100.",
          },
          method: {
            default: "GET",
            description: "The HTTP method to use for the API request. Default is 'GET'.",
            maxLength: 10,
            type: "string",
          },
          parameters: {
            anyOf: [{ items: { $ref: "#/$defs/Parameter" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "A JSON dict containing parameter names and data types. Example: {'city': {'type': 'string', 'description': 'City name'}}",
          },
          testValues: {
            anyOf: [{ items: { $ref: "#/$defs/TestValue" }, type: "array" }, { type: "null" }],
            default: null,
            description: "A JSON dict containing test values for each parameter. Example: {'city': 'San Francisco'}",
          },
          urlParams: {
            anyOf: [{ items: { $ref: "#/$defs/UrlParam" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "A list of URL parameters to be included in the API request. Example: {'city': 'San Francisco'}",
          },
        },
        required: ["endpoint"],
        title: "ApiData",
        type: "object",
      },
      Parameter: {
        description:
          "Parameter class for parameterized Plugins.\n\nThis structure is\nintended to match that which is used in the OpenAPI\nfunction calling specification.\nIt is used to define the parameters that a plugin can accept,\nand also for creating the function calling prompt api.",
        properties: {
          default: { default: null, description: "The default value of the parameter, if any." },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "A description of the parameter.",
          },
          enum: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description: "A list of allowed values for the parameter. Example: ['Celsius', 'Fahrenheit']",
          },
          name: { description: "The name of the parameter.", type: "string" },
          required: { default: false, description: "Whether the parameter is required.", type: "boolean" },
          type: {
            $ref: "#/$defs/ParameterType",
            description:
              "The data type of the parameter (one of: string, number, integer, boolean, object, array, null).",
          },
        },
        required: ["name", "type"],
        title: "Parameter",
        type: "object",
      },
      ParameterType: {
        description: "Enum for parameter types.",
        enum: ["string", "number", "integer", "boolean", "object", "array", "null"],
        title: "ParameterType",
        type: "string",
      },
      RequestHeader: {
        description: "Model for storing HTTP request headers.",
        properties: {
          name: { description: "The name of the HTTP header.", type: "string" },
          value: {
            anyOf: [{ type: "string" }, { type: "integer" }, { type: "number" }, { type: "boolean" }],
            description: "The value of the HTTP header.",
          },
        },
        required: ["name", "value"],
        title: "RequestHeader",
        type: "object",
      },
      SAMApiPluginSpec: {
        description: "Smarter API Manifest ApiConnection.spec.",
        properties: {
          apiData: {
            $ref: "#/$defs/ApiData",
            description: "ApiPlugin.spec.apiData[obj]: the ApiData to use for the ApiPlugin",
          },
          connection: {
            description:
              "ApiPlugin.spec.connection[str]: the name of an existing ApiConnection to use for the ApiPlugin",
            type: "string",
          },
          prompt: {
            $ref: "#/$defs/SAMPluginCommonSpecPrompt",
            description: "Plugin.spec.prompt[obj]: the LLM prompt engineering to apply to the Plugin",
          },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "Plugin.spec.selector[obj]: the selector logic to use for the Plugin",
          },
        },
        required: ["selector", "prompt", "connection", "apiData"],
        title: "SAMApiPluginSpec",
        type: "object",
      },
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "Smarter API Plugin Manifest - common Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          pluginClass: {
            description:
              "The class of the plugin. one of: ['api', 'imagesearch', 'skill', 'sql', 'static', 'websearch']",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "Smarter API Plugin Manifest - Spec - Prompt class.",
        properties: {
          maxTokens: {
            default: 2048,
            description:
              "Plugin.spec.prompt.maxTokens[int]. Optional. The maxTokens of the Plugin. Defaults to 2048. The maximum number of tokens the LLM should generate in the prompt response. ",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "Plugin.spec.prompt.model[str] Optional. The model of the Plugin. Defaults to gpt-6-luna. Must be one of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol']",
            type: "string",
          },
          provider: {
            default: "openai",
            description:
              "Plugin.spec.prompt.provider[str]. Optional. The provider of the LLM. Defaults to openai. The provider is the vendor name for the LLM service that will be used to generate the prompt response.",
            type: "string",
          },
          systemRole: {
            description:
              "Plugin.spec.prompt.systemRole[str]. Required. The system role that the Plugin will use for the LLM text completion prompt. Be verbose and specific. Ensure that systemRole accurately conveys to the LLM how you want it to use the Plugin data that is returned. The maximum length is 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "Plugin.spec.prompt.temperature[float] Optional. The temperature of the Plugin. Defaults to 1.0. Should be between 0 and 1.0. The higher the temperature, the more creative the response. The lower the temperature, the more predictable the response.",
            maximum: 1,
            minimum: 0,
            type: "number",
          },
        },
        required: ["systemRole"],
        title: "SAMPluginCommonSpecPrompt",
        type: "object",
      },
      SAMPluginCommonSpecSelector: {
        description: "Smarter API Plugin Manifest - Spec - Selector class.",
        properties: {
          directive: {
            description:
              "Plugin.spec.selector.directive[str]: Required. the kind of selector directive to use for the Plugin. Must be one of: ['search_terms', 'always', 'llm']",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "Plugin.spec.selector.searchTerms[list]. Optional. The keyword search terms to use when the Plugin directive is 'search_terms'. Keywords are most effective when constrained to 1 or 2 words each and lists are limited to a few dozen items.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "Smarter API Plugin Manifest - Status class.",
        properties: {
          accountNumber: {
            description: "Plugin.status.account_number: The account owner of this Plugin. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "Plugin.status.account_number: The Smarter user who created this Plugin. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
      TestValue: {
        description: "TestValue class for SqlPlugin and ApiPlugin test values.",
        properties: {
          name: { description: "The name of the parameter being tested.", type: "string" },
          value: { description: "The test value for the parameter." },
        },
        required: ["name", "value"],
        title: "TestValue",
        type: "object",
      },
      UrlParam: {
        description: "Model for storing url param k-v pairs.",
        properties: {
          key: { description: "The key (ie 'name') of the url param.", type: "string" },
          value: {
            anyOf: [{ type: "string" }, { type: "integer" }, { type: "number" }, { type: "boolean" }],
            description: "The value for the key.",
          },
        },
        required: ["key", "value"],
        title: "UrlParam",
        type: "object",
      },
    },
    description: "Smarter API Manifest - ApiPlugin Model.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "Plugin.metadata[obj]: Required, the Plugin metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMApiPluginSpec",
        description: "ApiPlugin.spec[obj]: Required, the ApiPlugin specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "Plugin.status[obj]: Optional, Read-only. Stateful status information about the Plugin.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMApiPlugin",
    type: "object",
  },
  Budget: {
    $defs: {
      SAMBudgetMetadata: {
        description: "Smarter API Budget Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMBudgetMetadata",
        type: "object",
      },
      SAMBudgetSpec: {
        description: "Smarter API Budget Manifest Budget.spec.",
        properties: {
          config: {
            $ref: "#/$defs/SAMBudgetSpecConfig",
            description: "Budget.spec.config[object]. The limits of the Budget.",
          },
          resources: {
            description:
              "Budget.spec.resources[list]. The resources that the Budget is enforced on. Resources that are removed from the list are detached.",
            items: { $ref: "#/$defs/SAMBudgetSpecResource" },
            maxItems: 1000,
            type: "array",
          },
        },
        required: ["config"],
        title: "SAMBudgetSpec",
        type: "object",
      },
      SAMBudgetSpecConfig: {
        description: "Smarter API Budget Manifest Budget.spec.config: the budget's limits.",
        properties: {
          absoluteLimit: {
            anyOf: [{ minimum: 0, type: "number" }, { type: "string" }],
            default: "0",
            description:
              "Budget.spec.config.absoluteLimit: the most that may be spent in total, from when the budget is attached, in USD to the cent, or in tokens. 0 means no limit.",
          },
          action: {
            default: "block",
            description: "Budget.spec.config.action: block further charges when a limit is reached, or only warn.",
            enum: ["block", "warn"],
            type: "string",
          },
          duration: {
            default: 0,
            description:
              "Budget.spec.config.duration: the billing periods, from when the budget is attached, after which it no longer applies. 0 means never.",
            minimum: 0,
            type: "integer",
          },
          message: {
            anyOf: [{ maxLength: 1000, type: "string" }, { type: "null" }],
            default: null,
            description:
              "Budget.spec.config.message: what people are told when the budget blocks their request. Defaults to a description of the limit that was reached.",
          },
          period: {
            default: "month",
            description: "Budget.spec.config.period: the billing period of periodicLimit and duration.",
            enum: ["hour", "day", "week", "month"],
            type: "string",
          },
          periodicLimit: {
            anyOf: [{ minimum: 0, type: "number" }, { type: "string" }],
            default: "0",
            description:
              "Budget.spec.config.periodicLimit: the most that may be spent in a billing period, in USD to the cent, or in tokens. 0 means no limit.",
          },
          unit: {
            default: "cost",
            description: "Budget.spec.config.unit: what the limits measure: cost in USD, or total tokens.",
            enum: ["cost", "tokens"],
            type: "string",
          },
          warningThreshold: {
            default: 80,
            description:
              "Budget.spec.config.warningThreshold: the percentage of a limit at which a warning is sent. 0 means never.",
            maximum: 100,
            minimum: 0,
            type: "integer",
          },
        },
        title: "SAMBudgetSpecConfig",
        type: "object",
      },
      SAMBudgetSpecResource: {
        description:
          "Smarter API Budget Manifest Budget.spec.resources[]: a resource that the budget is enforced on.\n\nEither kind and name, with an optional accountNumber, or a recordLocator.",
        properties: {
          accountNumber: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Budget.spec.resources.accountNumber: the account that the resource belongs to. Defaults to your own.",
          },
          kind: {
            anyOf: [
              {
                enum: [
                  "Account",
                  "User",
                  "ApiConnection",
                  "SqlConnection",
                  "LLMClient",
                  "LLMHost",
                  "LLMHostCompute",
                  "MCPClient",
                  "Orchestrator",
                  "Provider",
                  "Proxy",
                  "Vectorsearch",
                  "ApiPlugin",
                  "SkillPlugin",
                  "SqlPlugin",
                  "StaticPlugin",
                  "WebsearchPlugin",
                  "ImageSearchPlugin",
                  "SmarterAuthToken",
                ],
                type: "string",
              },
              { type: "null" },
            ],
            default: null,
            description: "Budget.spec.resources.kind: the resource's manifest kind, e.g. LLMClient.",
          },
          name: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Budget.spec.resources.name: the resource's name. For an Account, its account number; for a User, the username.",
          },
          recordLocator: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Budget.spec.resources.recordLocator: any resource's record locator, e.g. llmclient-rc2x, in place of kind and name.",
          },
        },
        title: "SAMBudgetSpecResource",
        type: "object",
      },
      SAMBudgetStatus: {
        description: "Smarter API Budget Manifest - Status class.\n\nRead only.",
        properties: {
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          resources: {
            description: "Budget.status.resources: the budget versus the actual spending of each resource. Read only.",
            items: { $ref: "#/$defs/SAMBudgetStatusResource" },
            type: "array",
          },
        },
        required: ["recordLocator", "created", "modified"],
        title: "SAMBudgetStatus",
        type: "object",
      },
      SAMBudgetStatusResource: {
        description: "The budget versus the actual spending of one of the budget's resources.\n\nRead only.",
        properties: {
          absoluteActual: {
            anyOf: [{ type: "number" }, { type: "string" }],
            description: "Budget.status.resources.absoluteActual: spending since startDate.",
          },
          absolutePercent: {
            anyOf: [{ type: "number" }, { type: "null" }],
            default: null,
            description: "Budget.status.resources.absolutePercent: absoluteActual, as a percentage of the limit.",
          },
          expiresAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "Budget.status.resources.expiresAt: when the budget's duration ends.",
          },
          isActive: {
            description: "Budget.status.resources.isActive: whether the budget is enforced on it.",
            type: "boolean",
          },
          isLocked: {
            description: "Budget.status.resources.isLocked: whether the budget refuses further charges.",
            type: "boolean",
          },
          lockReason: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Budget.status.resources.lockReason: which limit was reached.",
          },
          periodicActual: {
            anyOf: [{ type: "number" }, { type: "string" }],
            description: "Budget.status.resources.periodicActual: spending this billing period.",
          },
          periodicPercent: {
            anyOf: [{ type: "number" }, { type: "null" }],
            default: null,
            description: "Budget.status.resources.periodicPercent: periodicActual, as a percentage of the limit.",
          },
          recordLocator: {
            description: "Budget.status.resources.recordLocator: the resource's record locator.",
            type: "string",
          },
          startDate: {
            description: "Budget.status.resources.startDate: when the budget was attached.",
            format: "date-time",
            type: "string",
          },
        },
        required: ["recordLocator", "isActive", "startDate", "periodicActual", "absoluteActual", "isLocked"],
        title: "SAMBudgetStatusResource",
        type: "object",
      },
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Budget.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMBudgetMetadata",
        description: "Budget.metadata[obj]: Required, the Budget metadata.",
      },
      spec: { $ref: "#/$defs/SAMBudgetSpec", description: "Budget.spec[obj]: Required, the Budget specification." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMBudgetStatus" }, { type: "null" }],
        default: null,
        description: "Budget.status[obj]: Optional, Read-only. Stateful status information about the Budget.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMBudget",
    type: "object",
  },
  CustomDomain: {
    $defs: {
      SAMCustomDomainMetadata: {
        description: "Smarter API CustomDomain Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMCustomDomainMetadata",
        type: "object",
      },
      SAMCustomDomainSpec: {
        description: "Smarter API CustomDomain Manifest - CustomDomain.spec.",
        properties: {
          config: {
            $ref: "#/$defs/SAMCustomDomainSpecConfig",
            description: "CustomDomain.spec.config[object]. Required. The configuration of the CustomDomain.",
          },
        },
        required: ["config"],
        title: "SAMCustomDomainSpec",
        type: "object",
      },
      SAMCustomDomainSpecConfig: {
        description: "Smarter API CustomDomain Manifest - CustomDomain.spec.config.",
        properties: {
          domainName: {
            description:
              "CustomDomain.spec.config.domainName[str]. Required. The domain name, e.g. 'llmclients.example.com'. It cannot be changed once the domain has been registered.",
            type: "string",
          },
        },
        required: ["domainName"],
        title: "SAMCustomDomainSpecConfig",
        type: "object",
      },
      SAMCustomDomainStatus: {
        description:
          "Smarter API CustomDomain Manifest - Status class.\n\nRead only. Besides ownership, it reports the domain's AWS Route53 hosted zone, whether\nthe domain is verified, and its DNS records. The LLMClient that uses it is reported in\n``dependencies``.",
        properties: {
          accountNumber: {
            description: "CustomDomain.status.accountNumber: The account owner of this CustomDomain. Read only.",
            type: "string",
          },
          awsHostedZoneId: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "CustomDomain.status.awsHostedZoneId: The AWS Route53 hosted zone of this CustomDomain, once it is registered with smarter deploy. Read only.",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          dnsRecords: {
            description: "CustomDomain.status.dnsRecords: The DNS records of this CustomDomain. Read only.",
            items: { type: "string" },
            type: "array",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "CustomDomain.status.username: The Smarter user who created this CustomDomain. Read only.",
            type: "string",
          },
          verificationMessage: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "CustomDomain.status.verificationMessage: Why the domain is not verified yet, or why its verification failed. Read only.",
          },
          verificationStatus: {
            default: "Not Verified",
            description:
              "CustomDomain.status.verificationStatus: Not Verified, Verifying, Verified or Failed. The domain is Verified when its NS records are delegated to its hosted zone, and its certificate issuer is ready. Read only.",
            type: "string",
          },
          verifiedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "CustomDomain.status.verifiedAt: When the domain was verified. Read only.",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMCustomDomainStatus",
        type: "object",
      },
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
    },
    description: "Smarter API Manifest - CustomDomain.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMCustomDomainMetadata",
        description: "CustomDomain.metadata[obj]: Required, the CustomDomain metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMCustomDomainSpec",
        description: "CustomDomain.spec[obj]: Required, the CustomDomain specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMCustomDomainStatus" }, { type: "null" }],
        default: null,
        description:
          "CustomDomain.status[obj]: Optional, Read-only. Stateful status information about the CustomDomain.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMCustomDomain",
    type: "object",
  },
  Guardrail: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMGuardrailMetadata: {
        description: "Smarter API Guardrail Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMGuardrailMetadata",
        type: "object",
      },
      SAMGuardrailSpec: {
        description: "Smarter API Guardrail Manifest Guardrail.spec.",
        properties: {
          config: {
            $ref: "#/$defs/SAMGuardrailSpecConfig",
            description: "Guardrail.spec.config[object]. The configuration for the Guardrail.",
          },
        },
        required: ["config"],
        title: "SAMGuardrailSpec",
        type: "object",
      },
      SAMGuardrailSpecConfig: {
        description: "Smarter API Guardrail Manifest Guardrail.spec.config.",
        properties: {
          action: {
            description:
              "Guardrail.spec.config.action[str]: what the guardrail does when it triggers. One of: ['log', 'flag', 'redact', 'transform', 'block', 'escalate'].",
            enum: ["log", "flag", "redact", "transform", "block", "escalate"],
            type: "string",
          },
          caseSensitive: {
            default: false,
            description: "Guardrail.spec.config.caseSensitive[bool]: whether the keyword strategy is case sensitive.",
            type: "boolean",
          },
          categories: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "Guardrail.spec.config.categories[list]: the moderation strategy's categories. Empty means all. Any of: ['harassment', 'harassment/threatening', 'hate', 'hate/threatening', 'illicit', 'illicit/violent', 'self-harm', 'self-harm/intent', 'self-harm/instructions', 'sexual', 'sexual/minors', 'violence', 'violence/graphic'].",
          },
          category: {
            default: "custom",
            description:
              "Guardrail.spec.config.category[str]: the risk the guardrail addresses. One of: ['pii', 'secrets', 'prompt_injection', 'jailbreak', 'toxicity', 'self_harm', 'hallucination', 'off_topic', 'compliance', 'formatting', 'custom'].",
            enum: [
              "pii",
              "secrets",
              "prompt_injection",
              "jailbreak",
              "toxicity",
              "self_harm",
              "hallucination",
              "off_topic",
              "compliance",
              "formatting",
              "custom",
            ],
            type: "string",
          },
          detectors: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "Guardrail.spec.config.detectors[list]: the detector strategy's detectors. Any of: ['credit_card', 'us_ssn', 'email', 'phone_number', 'ip_address', 'iban', 'aws_access_key', 'private_key', 'api_key', 'jwt', 'password_assignment', 'nested_encoding'].",
          },
          failClosed: {
            default: false,
            description:
              "Guardrail.spec.config.failClosed[bool]: if true, block when the check itself fails, e.g. because the LLM provider is unavailable. If false, the failure is recorded, and the prompt continues.",
            type: "boolean",
          },
          flags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "Guardrail.spec.config.flags[list]: the regex strategy's flags. Any of: ['IGNORECASE', 'MULTILINE', 'DOTALL'].",
          },
          isActive: {
            default: true,
            description: "Guardrail.spec.config.isActive[bool]: whether the guardrail runs.",
            type: "boolean",
          },
          judgePrompt: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Guardrail.spec.config.judgePrompt[str]: the llm_judge strategy's prompt, with a {text} placeholder for the text to judge. Any other braces must be doubled, e.g. {{ and }}.",
          },
          keywords: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Guardrail.spec.config.keywords[list]: the keyword strategy's words and phrases.",
          },
          message: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Guardrail.spec.config.message[str]: what block returns to the user, instead of the LLM's reply.",
          },
          mode: {
            default: "enforce",
            description:
              "Guardrail.spec.config.mode[str]: enforce, to take the action, or monitor, to only record what the action would have been.",
            enum: ["enforce", "monitor"],
            type: "string",
          },
          model: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Guardrail.spec.config.model[str]: the model of the semantic, moderation and llm_judge strategies.",
          },
          normalize: {
            default: true,
            description:
              "Guardrail.spec.config.normalize[bool]: whether the regex, keyword and detector strategies also match the text as it reads with invisible characters removed, look-alike letters folded, and HTML entities, percent-encoding and base64 decoded. Defaults to true.",
            type: "boolean",
          },
          pattern: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Guardrail.spec.config.pattern[str]: the regex strategy's regular expression.",
          },
          priority: {
            default: 100,
            description: "Guardrail.spec.config.priority[int]: the order in which guardrails run. Lower runs first.",
            minimum: 0,
            type: "integer",
          },
          provider: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Guardrail.spec.config.provider[str]: the name of the Smarter LLM Provider that the semantic, moderation and llm_judge strategies call. Defaults to openai.",
          },
          referenceTexts: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "Guardrail.spec.config.referenceTexts[list]: the semantic strategy's examples of what to detect.",
          },
          replacement: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Guardrail.spec.config.replacement[str]: what redact and transform replace each match with. Defaults to [REDACTED], which an empty replacement also means. {label} is replaced with what matched, e.g. credit_card. For the regex strategy, transform may refer to groups, e.g. \\1.",
          },
          severity: {
            default: 3,
            description: "Guardrail.spec.config.severity[int]: from 1 (low) to 5 (critical), for reporting and review.",
            maximum: 5,
            minimum: 1,
            type: "integer",
          },
          stage: {
            description:
              "Guardrail.spec.config.stage[str]: when the guardrail runs. One of: ['input', 'output', 'tool', 'both', 'all', 'definition', 'arguments'].",
            enum: ["input", "output", "tool", "both", "all", "definition", "arguments"],
            type: "string",
          },
          strategy: {
            description:
              "Guardrail.spec.config.strategy[str]: how the guardrail detects. One of: ['regex', 'keyword', 'detector', 'semantic', 'moderation', 'llm_judge'].",
            enum: ["regex", "keyword", "detector", "semantic", "moderation", "llm_judge"],
            type: "string",
          },
          threshold: {
            anyOf: [{ maximum: 1, minimum: 0, type: "number" }, { type: "null" }],
            default: null,
            description:
              "Guardrail.spec.config.threshold[float]: the minimum confidence, from 0 to 1, at which the semantic, moderation and llm_judge strategies trigger. Defaults to 0.8.",
          },
          wholeWord: {
            default: true,
            description:
              "Guardrail.spec.config.wholeWord[bool]: whether the keyword strategy matches whole words only.",
            type: "boolean",
          },
        },
        required: ["stage", "strategy", "action"],
        title: "SAMGuardrailSpecConfig",
        type: "object",
      },
      SAMGuardrailStatus: {
        description:
          "Smarter API Guardrail Manifest - Status class.\n\nRead only. Besides ownership, it reports the guardrail's events of the last 30 days. The\nLLMClients that use it are reported in ``dependencies``.",
        properties: {
          accountNumber: {
            description: "Guardrail.status.account_number: The account owner of this Guardrail. Read only.",
            type: "string",
          },
          blocked: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description:
              "Guardrail.status.blocked: how many prompts this Guardrail blocked in the last 30 days. Read only.",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          errors: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description:
              "Guardrail.status.errors: how many times this Guardrail failed to run in the last 30 days. Read only.",
          },
          lastTriggered: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "Guardrail.status.lastTriggered: when this Guardrail last triggered. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          triggered: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description:
              "Guardrail.status.triggered: how many times this Guardrail triggered in the last 30 days. Read only.",
          },
          username: {
            description: "Guardrail.status.username: The Smarter user who created this Guardrail. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMGuardrailStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Guardrail.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMGuardrailMetadata",
        description: "Guardrail.metadata[obj]: Required, the Guardrail metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMGuardrailSpec",
        description: "Guardrail.spec[obj]: Required, the Guardrail specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMGuardrailStatus" }, { type: "null" }],
        default: null,
        description: "Guardrail.status[obj]: Optional, Read-only. Stateful status information about the Guardrail.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMGuardrail",
    type: "object",
  },
  ImageSearchPlugin: {
    $defs: {
      ImageSearchData: {
        description: "Smarter API - ImageSearchPlugin.spec.imageSearchData.",
        properties: {
          apiKey: {
            default: "brave_search_api_key",
            description:
              "ImageSearchPlugin.spec.apiKey[str]: the name of the Smarter Secret that contains a Brave Search API key. The api key itself is never included in the manifest.",
            type: "string",
          },
          cacheTtl: {
            default: 604800,
            description: "ImageSearchPlugin.spec.cacheTtl[int]: seconds to cache search results. 0 disables caching.",
            maximum: 604800,
            minimum: 0,
            type: "integer",
          },
          filters: {
            $ref: "#/$defs/ImageSearchFilters",
            description: "ImageSearchPlugin.spec.filters[obj]: the filters that Smarter applies to the search results.",
          },
          llmSearchParams: {
            default: false,
            description:
              "ImageSearchPlugin.spec.llmSearchParams[bool]: whether the LLM may set every Brave Image Search API parameter in each tool call: count (up to 20), country, search_lang, safesearch and spellcheck. searchParams are then the defaults. If false, the LLM may only lower the count.",
            type: "boolean",
          },
          queryTerms: {
            anyOf: [{ maxLength: 400, type: "string" }, { type: "null" }],
            default: null,
            description:
              "ImageSearchPlugin.spec.queryTerms[str]: optional search terms appended to every query that the LLM sends, e.g. 'black and white photograph'. The LLM always supplies the query itself, e.g. 'formula 1 race cars', so that Brave searches for 'formula 1 race cars black and white photograph'.",
          },
          searchParams: {
            $ref: "#/$defs/ImageSearchParams",
            description: "ImageSearchPlugin.spec.searchParams[obj]: the Brave Image Search API query parameters.",
          },
          timeout: {
            default: 10,
            description: "ImageSearchPlugin.spec.timeout[int]: seconds to wait for each web request, 1 to 60.",
            maximum: 60,
            minimum: 1,
            type: "integer",
          },
          validateUrls: {
            default: true,
            description:
              "ImageSearchPlugin.spec.validateUrls[bool]: only return image urls that respond to a request with HTTP 200, and not with a web page. Urls are always https.",
            type: "boolean",
          },
        },
        title: "ImageSearchData",
        type: "object",
      },
      ImageSearchFilters: {
        description:
          "Smarter API - ImageSearchPlugin.spec.imageSearchData.filters.\n\nSmarter applies these to the Brave Image Search API's results.",
        properties: {
          allowedDomains: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "ImageSearchPlugin.spec.filters.allowedDomains[list]: if not empty, only images from web pages on these domains, and their subdomains.",
          },
          blockedDomains: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "ImageSearchPlugin.spec.filters.blockedDomains[list]: never images on these domains, nor from web pages on them, including their subdomains.",
          },
          fileType: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "ImageSearchPlugin.spec.filters.fileType[str]: only images of these file types, separated by '|', e.g. jpg|png. Any of: ['jpg', 'png', 'gif', 'svg', 'webp', 'avif', 'bmp', 'ico']",
          },
          minHeight: {
            anyOf: [{ maximum: 10000, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "ImageSearchPlugin.spec.filters.minHeight[int]: only images at least this many pixels high. Images whose height Brave does not report are skipped.",
          },
          minWidth: {
            anyOf: [{ maximum: 10000, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "ImageSearchPlugin.spec.filters.minWidth[int]: only images at least this many pixels wide. Images whose width Brave does not report are skipped.",
          },
        },
        title: "ImageSearchFilters",
        type: "object",
      },
      ImageSearchParams: {
        description:
          "Smarter API - ImageSearchPlugin.spec.imageSearchData.searchParams.\n\nThese map 1:1 to the query parameters of the Brave Image Search API, except for ``q``, the\nquery itself, which the LLM supplies. See ``imageSearchData.queryTerms``.",
        properties: {
          count: {
            default: 10,
            description:
              "ImageSearchPlugin.spec.searchParams.count[int]: the maximum number of images per search, 1 to 20.",
            maximum: 20,
            minimum: 1,
            type: "integer",
          },
          country: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "ImageSearchPlugin.spec.searchParams.country[str]: a two letter country code, e.g. us, or all for worldwide results.",
          },
          safesearch: {
            default: "strict",
            description:
              "ImageSearchPlugin.spec.searchParams.safesearch[str]: adult content filtering. One of: ['off', 'strict']",
            enum: ["off", "strict"],
            type: "string",
          },
          searchLang: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "ImageSearchPlugin.spec.searchParams.searchLang[str]: prefer images from content in this language, e.g. en or pt-br.",
          },
          spellcheck: {
            default: true,
            description:
              "ImageSearchPlugin.spec.searchParams.spellcheck[bool]: whether Brave may correct the spelling of the query.",
            type: "boolean",
          },
        },
        title: "ImageSearchParams",
        type: "object",
      },
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMImageSearchPluginSpec: {
        description: "Smarter API Manifest - ImageSearchPlugin.spec.",
        properties: {
          imageSearchData: {
            $ref: "#/$defs/ImageSearchData",
            description:
              "ImageSearchPlugin.spec.imageSearchData[obj]: the image search configuration of the ImageSearchPlugin.",
          },
          prompt: {
            $ref: "#/$defs/SAMPluginCommonSpecPrompt",
            description: "Plugin.spec.prompt[obj]: the LLM prompt engineering to apply to the Plugin",
          },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "Plugin.spec.selector[obj]: the selector logic to use for the Plugin",
          },
        },
        required: ["selector", "prompt"],
        title: "SAMImageSearchPluginSpec",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "Smarter API Plugin Manifest - common Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          pluginClass: {
            description:
              "The class of the plugin. one of: ['api', 'imagesearch', 'skill', 'sql', 'static', 'websearch']",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "Smarter API Plugin Manifest - Spec - Prompt class.",
        properties: {
          maxTokens: {
            default: 2048,
            description:
              "Plugin.spec.prompt.maxTokens[int]. Optional. The maxTokens of the Plugin. Defaults to 2048. The maximum number of tokens the LLM should generate in the prompt response. ",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "Plugin.spec.prompt.model[str] Optional. The model of the Plugin. Defaults to gpt-6-luna. Must be one of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol']",
            type: "string",
          },
          provider: {
            default: "openai",
            description:
              "Plugin.spec.prompt.provider[str]. Optional. The provider of the LLM. Defaults to openai. The provider is the vendor name for the LLM service that will be used to generate the prompt response.",
            type: "string",
          },
          systemRole: {
            description:
              "Plugin.spec.prompt.systemRole[str]. Required. The system role that the Plugin will use for the LLM text completion prompt. Be verbose and specific. Ensure that systemRole accurately conveys to the LLM how you want it to use the Plugin data that is returned. The maximum length is 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "Plugin.spec.prompt.temperature[float] Optional. The temperature of the Plugin. Defaults to 1.0. Should be between 0 and 1.0. The higher the temperature, the more creative the response. The lower the temperature, the more predictable the response.",
            maximum: 1,
            minimum: 0,
            type: "number",
          },
        },
        required: ["systemRole"],
        title: "SAMPluginCommonSpecPrompt",
        type: "object",
      },
      SAMPluginCommonSpecSelector: {
        description: "Smarter API Plugin Manifest - Spec - Selector class.",
        properties: {
          directive: {
            description:
              "Plugin.spec.selector.directive[str]: Required. the kind of selector directive to use for the Plugin. Must be one of: ['search_terms', 'always', 'llm']",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "Plugin.spec.selector.searchTerms[list]. Optional. The keyword search terms to use when the Plugin directive is 'search_terms'. Keywords are most effective when constrained to 1 or 2 words each and lists are limited to a few dozen items.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "Smarter API Plugin Manifest - Status class.",
        properties: {
          accountNumber: {
            description: "Plugin.status.account_number: The account owner of this Plugin. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "Plugin.status.account_number: The Smarter user who created this Plugin. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - ImageSearchPlugin Model.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "Plugin.metadata[obj]: Required, the Plugin metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMImageSearchPluginSpec",
        description: "ImageSearchPlugin.spec[obj]: Required, the ImageSearchPlugin specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "Plugin.status[obj]: Optional, Read-only. Stateful status information about the Plugin.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMImageSearchPlugin",
    type: "object",
  },
  LLMClient: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMLLMClientCustomDomain: {
        description: "Smarter API LLMClient Manifest LLMClient.spec.config.customDomain.",
        properties: {
          aws_hosted_zone_id: {
            description:
              "LLMClient.spec.configuration.customDomain.aws_hosted_zone_id[str]. Required. The AWS hosted zone ID for this domain name. Example: Z08678681MEAGNEVHT5I8",
            type: "string",
          },
          domain_name: {
            description:
              "LLMClient.spec.configuration.customDomain.domain_name[str]. Required. The domain name. Example: example.com",
            type: "string",
          },
        },
        required: ["aws_hosted_zone_id", "domain_name"],
        title: "SAMLLMClientCustomDomain",
        type: "object",
      },
      SAMLLMClientMetadata: {
        description: "Smarter API LLMClient Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMLLMClientMetadata",
        type: "object",
      },
      SAMLLMClientSpec: {
        description: "Smarter API LLMClient Manifest LLMClient.spec.",
        properties: {
          apiKey: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.apiKey[str]. Optional. The name of the API key that this llmclient uses for authentication. Example: 'my_api_key'. API keys are only necessary for llmclients that are not public facing. This is the name of the API key that is used to authenticate the llmclient with the Smarter API. API keys are issued by an administrator of the Smarter installation and are used to authenticate the llmclient with the Smarter API.",
          },
          config: {
            $ref: "#/$defs/SAMLLMClientSpecConfig",
            description: "LLMClient.spec.config[object]. The configuration for the LLMClient.",
          },
          extensions: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.extensions[list]. Optional. The slugs of the Extensions whose tools the LLMClient offers the LLM. Example: ['weather', 'calculator']. Extensions are Python packages that a platform administrator installs; each must be installed, enabled and available to your account. See https://docs.smarter.sh/ for more information.",
          },
          guardrails: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.guardrails[list]. Optional. The names of the Guardrails that protect the LLMClient's prompts. Example: ['pii_redaction_input', 'prompt_injection_keyword_input']. Each must be a Guardrail that you own, or that is shared with you, such as Smarter's built-in guardrails. Input guardrails run on the user's message before it is sent to the LLM, and output guardrails on the LLM's reply before it is returned to the user, in order of their priority. Experimental.",
          },
          mcpClients: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.mcpClients[list]. Optional. The names of the MCPClients whose MCP servers' tools the LLMClient offers the LLM. Example: ['deepwiki']. Each must be an MCPClient that you own, or that is shared with you. Experimental.",
          },
          plugins: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.plugins[list]. Optional. The names of existing plugins (Plugin, ApiPlugin, SqlPlugin, WebsearchPlugin, ImageSearchPlugin, SkillPlugin) whose tools the LLMClient offers the LLM. Example: ['image_search']. Each must be a plugin that you own, or that is shared with you. Plugins are a proprietary extensibility model for tool calling and are not the same as OpenAI plugins. See https://docs.smarter.sh/smarter-resources/smarter-llmtool.html for more information.",
          },
          vectorsearches: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.vectorsearches[list]. Optional. The names of the Vectorsearches that the LLMClient offers the LLM, each as a tool that searches the documents of its Vectorstore. Example: ['stackademy_handbook']. Each must be a Vectorsearch that you own, or that is shared with you. The LLM calls one with a search query of its own, and answers from the passages that it returns.",
          },
        },
        required: ["config"],
        title: "SAMLLMClientSpec",
        type: "object",
      },
      SAMLLMClientSpecConfig: {
        description:
          "Smarter API LLMClient Manifest LLMClient.spec.config.\n\n``prompt``, which is required, configures the LLMClient, and ``styles``, which is optional, the\nlook of its chat.\n\nManifests written before the split have their settings directly in ``spec.config``. Apply\nrejects them, with an error that says where each setting belongs now. See\n:meth:`smarter.apps.llmclient.manifest.brokers.llmclient.SAMLLMClientBroker.raise_for_unknown_keys`.",
        properties: {
          prompt: {
            $ref: "#/$defs/SAMLLMClientSpecConfigPrompt",
            description:
              "LLMClient.spec.configuration.prompt[object]. Required. The LLMClient's LLM provider, model and system prompt, the text of its chat, and where it is published.",
          },
          styles: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigStyles" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.styles[object]. Optional. The look of the LLMClient's chat, in the Smarter workbench and on every page that embeds it: its logo, background image, fonts and colors. See https://docs.smarter.sh/smarter-resources/llmclient/styles.html",
          },
        },
        required: ["prompt"],
        title: "SAMLLMClientSpecConfig",
        type: "object",
      },
      SAMLLMClientSpecConfigPrompt: {
        description:
          "Smarter API LLMClient Manifest LLMClient.spec.config.prompt.\n\nWhat the LLMClient is and does: its LLM provider, model and system prompt, the text of its chat\n(its name, welcome message, example prompts and placeholder), and where it is published.",
        properties: {
          allowedOrigins: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "LLMClient.spec.configuration.prompt.allowed_origins[list[str]]. Optional. The origins of the web pages that may call this llmclient from a browser, with the @smarter.sh/ui-chat React component, in addition to those that the Smarter installation allows. An origin is a scheme, a host and an optional port, without a path or a wildcard. Example: ['https://www.example.com', 'http://localhost:5173'].",
          },
          appAssistant: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.app_assistant[str]. Optional. The assistant name of the llmclient. Example: 'Joe'. This is the fictitious assistant name that will be displayed to users in the Smarter Prompt Engineer Workbench, as well as any production UI that leverages the SmarterChat React.js Component - https://www.npmjs.com/package/@smarter.sh/ui-prompt.",
          },
          appExamplePrompts: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.app_example_prompts[list]. Optional. A list of example prompts to add to new prompt sessions. These are intended to be brief, and the list is assumed to include only a few examples. Example: ['How do I get a refund?', 'What is the return policy?']. These are intended to help the user to understand the llmclient's capabilities. These will be displayed to users in the Smarter Prompt Engineer Workbench, as well as any production UI that leverages the SmarterChat React.js Component - https://www.npmjs.com/package/@smarter.sh/ui-prompt.",
          },
          appFileAttachment: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: false,
            description:
              "LLMClient.spec.configuration.prompt.app_file_attachment[bool]. Optional. Whether the llmclient supports file attachments. Defaults to False. When set to True, a file attachment button will be displayed in the prompt input box of the Smarter Prompt Engineer Workbench, as well as any production UI that leverages the SmarterChat React.js Component - https://www.npmjs.com/package/@smarter.sh/ui-prompt.",
          },
          appInfoUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.app_info_url[str]. Optional. The custom info URL of the llmclient. This is a user control button located on the right-hand side of the header of the Smarter Prompt Engineer Workbench, as well as any production UI that leverages the SmarterChat React.js Component - https://www.npmjs.com/package/@smarter.sh/ui-prompt.",
          },
          appName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.app_name[str]. Optional. The name of the llmclient. Example: 'Sales Support LLMClient'. This is the name that will be displayed to users in the Smarter Prompt Engineer Workbench, as well as any production UI that leverages the SmarterChat React.js Component - https://www.npmjs.com/package/@smarter.sh/ui-prompt.",
          },
          appPlaceholder: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.app_placeholder[str]. Optional. The text placeholder added to the prompt input box for all new prompt sessions. Example: 'ask me anything...'. The place holder will be displayed to users in the Smarter Prompt Engineer Workbench, as well as any production UI that leverages the SmarterChat React.js Component - https://www.npmjs.com/package/@smarter.sh/ui-prompt.",
          },
          appWelcomeMessage: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.app_welcome_message[str]. Optional. The welcome message of the llmclient. Example: 'Welcome to Smarter's sales support llmclient!' The welcome messages will appear as the first assistant message in each message list from the Smarter Prompt Engineer Workbench, as well as any production UI that leverages the SmarterChat React.js Component - https://www.npmjs.com/package/@smarter.sh/ui-prompt.",
          },
          customDomain: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientCustomDomain" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.custom_domain[str]. Optional. The custom domain to use for the llmclient. Example: example.com",
          },
          defaultMaxTokens: {
            anyOf: [{ exclusiveMinimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.default_max_tokens[int]. Optional. The default max tokens to use for the llmclient. This defaults to 2048.\nThe max tokens is an integer value that controls the maximum number of tokens in the llmclient's response. The maximum number of tokens is the sum of the tokens in the prompt and the tokens in the response. The maximum number of tokens varies by provider. Refer to vendor documentation as this value routinely changes as new models are released.",
          },
          defaultModel: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.default_model[str]. Optional. The default model to use for the llmclient. This changes routinely and is currently defaults to gpt-6-luna",
          },
          defaultReasoningEffort: {
            anyOf: [{ enum: ["none", "minimal", "low", "medium", "high", "xhigh"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.default_reasoning_effort[str]. Optional. How much a reasoning model reasons before it answers: none, minimal, low, medium, high or xhigh. When it is not set, the model reasons at its own default effort. Each model supports some of these values, and models that don't reason, e.g. gpt-4o, support none of them: an effort that the model doesn't support is left out, with a warning in the chat's sandbox mode. Some models use function tools only with none, e.g. gpt-6-luna, so the requests that offer the llmclient's tools use none, and the final answer uses this effort. A reasoning model ignores defaultTemperature at any effort but none. Example: high.",
          },
          defaultSystemRole: {
            anyOf: [{ maxLength: 32768, type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.default_system_role[str]. Optional. The default system prompt to use for the llmclient. This defaults to the following value:\nYou are a helpful llmclient. When given the opportunity to utilize function calling, you should always do so. This will allow you to provide the best possible responses to the user. If you are unable to provide a response, you should prompt the user for more information. If you are still unable to provide a response, you should inform the user that you are unable to help them at this time..\nThe system prompt is the first message in the conversation and is used to set the context for the llmclient. It is sent with every prompt, so its tokens count towards every turn's cost. The maximum length of the system prompt is 32768 characters.",
          },
          defaultTemperature: {
            anyOf: [{ maximum: 1, minimum: 0, type: "number" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.default_temperature[float]. Optional. The default temperature to use for the llmclient. This defaults to 1.0.\nThe temperature is a floating point value between 0 and 1 that controls the randomness of the llmclient's responses. A value of 0 means that the llmclient will always choose the most likely response, while a value of 1 means that the llmclient will choose a random response. Low values work better for information retrieval tasks, while high values work better for creative tasks.",
          },
          deployed: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.deployed[bool]. Optional. Whether the llmclient is deployed. Deployed means that the llmclient is available for use outside the Smarter Prompt Engineer Workbench, at its own url. true deploys it and false undeploys it, as smarter deploy and smarter undeploy do. Leave it out to keep the llmclient's deployed state as it is, e.g. when a deployed llmclient's manifest is applied again.",
          },
          provider: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.provider[str]. Optional. The provider to use for the llmclient.",
          },
          staffOnly: {
            default: false,
            description:
              "LLMClient.spec.configuration.prompt.staff_only[bool]. Optional. Whether only the platform's own staff may see and use the llmclient: the staff users of the Smarter account that runs the platform, not the admins of other accounts. Defaults to False. A staff-only llmclient is in no other user's lists, workbench or apis, including at its deployed url, and only the platform's staff may apply one. Use it for an llmclient whose tools read what only staff may see, e.g. one with the smarter_operations MCPClient, of the MCPServer's staff-only tools.",
            type: "boolean",
          },
          subdomain: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.spec.configuration.prompt.subdomain[str]. Optional. The subdomain to use for the llmclient for published public urls. Example: https://<subdomain>.3141-5926-5359.api.example.com",
          },
        },
        title: "SAMLLMClientSpecConfigPrompt",
        type: "object",
      },
      SAMLLMClientSpecConfigStyles: {
        description:
          "Smarter API LLMClient Manifest LLMClient.spec.config.styles.\n\nThe look of Smarter Chat for this LLMClient. Every setting is optional. See the module's docstring.",
        properties: {
          appBackgroundImageSize: {
            anyOf: [{ enum: ["cover", "contain", "auto"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.appBackgroundImageSize[str]. Optional. How the background image fills the conversation: 'cover' (the default) fills it and crops the image's edges, 'contain' shows the whole image, and 'auto' shows the image at its own size, repeated like tiles.",
          },
          appBackgroundImageUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.appBackgroundImageUrl[str]. Optional. The url of an image that is displayed behind the conversation. Choose a quiet image, so that the messages stay readable, or tint it with a semi-transparent messageList.backgroundColor. Example: 'https://cdn.example.com/images/background.png'.",
          },
          appLogoUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.appLogoUrl[str]. Optional. The url of the LLMClient's logo, a square image that is displayed in a circle at the left of the chat's header, and on the LLMClient's card in the web console. chatscope's Avatar. Example: 'https://cdn.example.com/images/logo.png'.",
          },
          assistantAvatarUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.assistantAvatarUrl[str]. Optional. The url of a small square picture, displayed in a circle beside each of the assistant's messages. chatscope's Message Avatar. Example: 'https://cdn.example.com/images/assistant.png'.",
          },
          borderRadius: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.borderRadius[str]. Optional. How round the corners of the message bubbles and of the message input box are. '0' is square. chatscope's $default-border-radius. Example: '0.7em' (the default) or '18px'.",
          },
          buttons: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesButtons" }, { type: "null" }],
            default: null,
            description: "LLMClient.styles.buttons[object]. Optional. The chat's buttons.",
          },
          conversationHeader: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesConversationHeader" }, { type: "null" }],
            default: null,
            description: "LLMClient.styles.conversationHeader[object]. Optional. The bar at the top of the chat.",
          },
          fontFamily: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.fontFamily[str]. Optional. The chat's fonts, the first that the visitor's browser has, in order. chatscope's $default-font-family. Example: '\"Fredoka\", system-ui, sans-serif'.",
          },
          fontSize: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.fontSize[str]. Optional. The size of the chat's text, of which every other size is a proportion. chatscope's $main-container-font-size. Example: '16px' or '1.1rem'.",
          },
          googleFont: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.googleFont[str]. Optional. The name of a font from https://fonts.google.com, which the chat downloads. When fontFamily is not set, the chat uses this font. Example: 'Fredoka'.",
          },
          incomingMessage: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesMessage" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.incomingMessage[object]. Optional. The assistant's message bubbles, on the left.",
          },
          mainContainer: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesMainContainer" }, { type: "null" }],
            default: null,
            description: "LLMClient.styles.mainContainer[object]. Optional. The frame around the whole chat.",
          },
          messageInput: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesMessageInput" }, { type: "null" }],
            default: null,
            description: "LLMClient.styles.messageInput[object]. Optional. The box in which the user types.",
          },
          messageList: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesMessageList" }, { type: "null" }],
            default: null,
            description: "LLMClient.styles.messageList[object]. Optional. The area that holds the conversation.",
          },
          outgoingMessage: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesMessage" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.outgoingMessage[object]. Optional. The user's message bubbles, on the right.",
          },
          typingIndicator: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesTypingIndicator" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.typingIndicator[object]. Optional. The indicator that the assistant is answering.",
          },
          userAvatarUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.userAvatarUrl[str]. Optional. The url of a small square picture, displayed in a circle beside each of the user's messages. chatscope's Message Avatar. Example: 'https://cdn.example.com/images/user.png'.",
          },
        },
        title: "SAMLLMClientSpecConfigStyles",
        type: "object",
      },
      SAMLLMClientStatus: {
        description: "Smarter API LLMClient Manifest - Status class.",
        properties: {
          accountNumber: {
            description: "LLMClient.status.account_number: The account owner of this LLMClient. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          customUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "LLMClient.status.customUrl: The custom URL for this LLMClient. Read only.",
          },
          defaultHost: {
            description: "LLMClient.status.defaultHost: The default host URL for this LLMClient. Read only.",
            type: "string",
          },
          defaultUrl: {
            description: "LLMClient.status.defaultUrl: The default URL for this LLMClient. Read only.",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          deployed: {
            description: "LLMClient.status.deployed: Whether this LLMClient is currently deployed. Read only.",
            type: "boolean",
          },
          dnsVerificationStatus: {
            description:
              "LLMClient.status.dnsVerificationStatus: The DNS verification status for this LLMClient. Read only.",
            type: "string",
          },
          hostname: {
            description: "LLMClient.status.hostname: The hostname for this LLMClient. Read only.",
            type: "string",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          sandboxHost: {
            description: "LLMClient.status.sandboxHost: The sandbox host URL for this LLMClient. Read only.",
            type: "string",
          },
          sandboxUrl: {
            description: "LLMClient.status.sandboxUrl: The sandbox URL for this LLMClient. Read only.",
            type: "string",
          },
          url: { description: "LLMClient.status.url: The URL for this LLMClient. Read only.", type: "string" },
          urlChatConfig: {
            description: "LLMClient.status.urlChatConfig: The prompt config URL for this LLMClient. Read only.",
            type: "string",
          },
          urlChatapp: {
            description: "LLMClient.status.urlChatapp: The chatapp URL for this LLMClient. Read only.",
            type: "string",
          },
          urlLLMClient: {
            description: "LLMClient.status.urlLLMClient: The llmclient URL for this LLMClient. Read only.",
            type: "string",
          },
          username: {
            description: "LLMClient.status.username: The Smarter user who created this LLMClient. Read only.",
            type: "string",
          },
        },
        required: [
          "recordLocator",
          "created",
          "modified",
          "accountNumber",
          "username",
          "deployed",
          "defaultHost",
          "defaultUrl",
          "customUrl",
          "sandboxHost",
          "sandboxUrl",
          "hostname",
          "url",
          "urlLLMClient",
          "urlChatapp",
          "urlChatConfig",
          "dnsVerificationStatus",
        ],
        title: "SAMLLMClientStatus",
        type: "object",
      },
      SAMLLMClientStylesButtons: {
        description:
          "``spec.config.styles.buttons``: the send and attach buttons, on the message input.\n\nThe header's buttons take the header's text color, ``conversationHeader.color``, so that\nthey contrast with the header, whose background is usually the opposite of the input's.\n\nchatscope's ``Button``, class ``.cs-button``.",
        properties: {
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.buttons.color[str]. Optional. The color of the send and attach buttons' icons, on the message input. The header's buttons use conversationHeader.color, or this color if it is not set. chatscope's $button-color. Example: '#6ea9d7'.",
          },
        },
        title: "SAMLLMClientStylesButtons",
        type: "object",
      },
      SAMLLMClientStylesConversationHeader: {
        description:
          "``spec.config.styles.conversationHeader``: the bar at the top of the chat.\n\nIt holds the logo, the LLMClient's name, its model, and the buttons. chatscope's\n``ConversationHeader``, class ``.cs-conversation-header``.",
        properties: {
          backgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.conversationHeader.backgroundColor[str]. Optional. The header's background color. chatscope's $conversation-header-bg-color. Example: '#1b1f3b'.",
          },
          borderColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.conversationHeader.borderColor[str]. Optional. The color of the line under the header. chatscope's $conversation-header-border-bottom. Example: '#ff5733'.",
          },
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.conversationHeader.color[str]. Optional. The color of the LLMClient's name, and of the header's buttons: new chat, show or hide the Console, sandbox or production, and Docs. Choose a color that contrasts with backgroundColor. chatscope's $conversation-header-user-name-color. Example: '#ffffff'.",
          },
          infoColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.conversationHeader.infoColor[str]. Optional. The color of the line under the name, which names the LLM provider and model. chatscope's $conversation-header-info-color. Example: '#c0c4e0'.",
          },
        },
        title: "SAMLLMClientStylesConversationHeader",
        type: "object",
      },
      SAMLLMClientStylesMainContainer: {
        description:
          "``spec.config.styles.mainContainer``: the frame around the whole chat.\n\nchatscope's ``MainContainer``, class ``.cs-main-container``.",
        properties: {
          backgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.mainContainer.backgroundColor[str]. Optional. The color behind the whole chat. chatscope's $main-container-bg-color. Example: '#ffffff'.",
          },
          borderColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.mainContainer.borderColor[str]. Optional. The color of the line around the chat. chatscope's $main-container-border. Example: '#ff5733'.",
          },
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.mainContainer.color[str]. Optional. The default text color of the chat. chatscope's $main-container-color. Example: '#212121'.",
          },
        },
        title: "SAMLLMClientStylesMainContainer",
        type: "object",
      },
      SAMLLMClientStylesMessage: {
        description:
          "``spec.config.styles.incomingMessage`` and ``outgoingMessage``: the message bubbles.\n\nIncoming messages are the assistant's, on the left. Outgoing messages are the user's, on the\nright. chatscope's ``Message``, classes ``.cs-message--incoming`` and ``.cs-message--outgoing``.",
        properties: {
          backgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.message.backgroundColor[str]. Optional. The bubble's color. chatscope's $message-content-incoming-bg-color and $message-content-outgoing-bg-color. Example: '#c6e3fa'.",
          },
          borderColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.message.borderColor[str]. Optional. The color of a thin line around the bubble, which has none by default. Example: '#6ea9d7'.",
          },
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.message.color[str]. Optional. The color of the text in the bubble. chatscope's $message-content-incoming-color and $message-content-outgoing-color. Example: '#212121'.",
          },
          linkColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.message.linkColor[str]. Optional. The color of links in the bubble. Example: '#0b57d0'.",
          },
        },
        title: "SAMLLMClientStylesMessage",
        type: "object",
      },
      SAMLLMClientStylesMessageInput: {
        description:
          "``spec.config.styles.messageInput``: the box at the bottom, in which the user types.\n\nchatscope's ``MessageInput``, class ``.cs-message-input``.",
        properties: {
          backgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.messageInput.backgroundColor[str]. Optional. The color of the strip around the box. chatscope's $message-input-bg-color. Example: '#ffffff'.",
          },
          borderColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.messageInput.borderColor[str]. Optional. The color of the line above the box. chatscope's $chat-container-message-input-border-top. Example: '#d1dbe3'.",
          },
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.messageInput.color[str]. Optional. The color of the text that the user types. chatscope's $message-input-content-editor-color. Example: '#212121'.",
          },
          editorBackgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.messageInput.editorBackgroundColor[str]. Optional. The color of the box itself. chatscope's $message-input-content-editor-wrapper-bg-color. Example: '#c6e3fa'.",
          },
          placeholderColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.messageInput.placeholderColor[str]. Optional. The color of the placeholder, the hint in the empty box (spec.config.prompt.appPlaceholder). chatscope's $message-input-placeholder-color. Example: '#9e9e9e'.",
          },
        },
        title: "SAMLLMClientStylesMessageInput",
        type: "object",
      },
      SAMLLMClientStylesMessageList: {
        description:
          "``spec.config.styles.messageList``: the scrolling area that holds the conversation.\n\nIt is painted over ``appBackgroundImageUrl``, so a semi-transparent ``backgroundColor`` tints the\nimage. chatscope's ``MessageList``, class ``.cs-message-list``.",
        properties: {
          backgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.messageList.backgroundColor[str]. Optional. The color of the conversation's background. Over a background image, use a semi-transparent color, such as 'rgba(255, 255, 255, 0.6)', which tints the image. chatscope's $message-list-bg-color. Example: '#f6fbff'.",
          },
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.messageList.color[str]. Optional. The color of text in the conversation outside of the messages, such as the typing indicator's. chatscope's $message-list-color. Example: '#212121'.",
          },
        },
        title: "SAMLLMClientStylesMessageList",
        type: "object",
      },
      SAMLLMClientStylesTypingIndicator: {
        description:
          '``spec.config.styles.typingIndicator``: "Assistant is typing", and its dots, while the LLM answers.\n\nchatscope\'s ``TypingIndicator``, class ``.cs-typing-indicator``.',
        properties: {
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMClient.styles.typingIndicator.color[str]. Optional. The color of the text and of the animated dots. chatscope's $typing-indicator-text-color and $typing-indicator-dot-bg-color. Example: '#6ea9d7'.",
          },
        },
        title: "SAMLLMClientStylesTypingIndicator",
        type: "object",
      },
    },
    description: "Smarter API Manifest - LLMClient.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMLLMClientMetadata",
        description: "LLMClient.metadata[obj]: Required, the LLMClient metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMLLMClientSpec",
        description: "LLMClient.spec[obj]: Required, the LLMClient specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMLLMClientStatus" }, { type: "null" }],
        default: null,
        description: "LLMClient.status[obj]: Optional, Read-only. Stateful status information about the LLMClient.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMLLMClient",
    type: "object",
  },
  LLMHost: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMLLMHostEngineConfig: {
        description:
          "Spec.engine: the inference server.\n\nThe common settings, e.g. ``contextLength``, are translated into each engine's own\narguments, e.g. vLLM's ``--max-model-len`` and llama.cpp's ``--ctx-size``. ``args`` and\n``env`` are passed to the engine as they are, for everything else.",
        properties: {
          apiFormat: {
            default: "openai_compatible",
            description:
              "LLMHost.spec.engine.apiFormat[str]: the wire protocol. One of: ['openai_compatible', 'huggingface', 'ollama_native', 'custom'].",
            enum: ["openai_compatible", "huggingface", "ollama_native", "custom"],
            type: "string",
          },
          args: {
            description: "LLMHost.spec.engine.args[list]: additional arguments, passed to the engine as they are.",
            items: { type: "string" },
            type: "array",
          },
          command: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.engine.command[list]: overrides the image's entrypoint. For custom engines.",
          },
          contextLength: {
            anyOf: [{ minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.engine.contextLength[int]: the maximum context the server allocates, in tokens.",
          },
          dtype: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.engine.dtype[str]: e.g. auto, bfloat16, float16.",
          },
          env: {
            additionalProperties: { type: "string" },
            description: "LLMHost.spec.engine.env[dict]: additional environment variables.",
            type: "object",
          },
          gpuMemoryUtilization: {
            anyOf: [{ exclusiveMinimum: 0, maximum: 1, type: "number" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.engine.gpuMemoryUtilization[float]: the fraction of GPU memory the server may use.",
          },
          image: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.engine.image[str]: the container image. Defaults to the engine's official image. Pin a version in production. Required for custom.",
          },
          maxConcurrentRequests: {
            anyOf: [{ minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.engine.maxConcurrentRequests[int]: the requests that one replica serves at once.",
          },
          name: {
            description:
              "LLMHost.spec.engine.name[str]: the inference server. One of: ['vllm', 'tgi', 'sglang', 'llama_cpp', 'ollama', 'tei', 'custom'].",
            enum: ["vllm", "tgi", "sglang", "llama_cpp", "ollama", "tei", "custom"],
            type: "string",
          },
          port: {
            anyOf: [{ maximum: 65535, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.engine.port[int]: the container port. Defaults to the engine's port. Required for custom.",
          },
          tensorParallelSize: {
            anyOf: [{ maximum: 16, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.engine.tensorParallelSize[int]: the GPUs that one replica shards the model across.",
          },
          trustRemoteCode: {
            default: false,
            description:
              "LLMHost.spec.engine.trustRemoteCode[bool]: run Python code from the model repository. Only for repositories that you trust.",
            type: "boolean",
          },
        },
        required: ["name"],
        title: "SAMLLMHostEngineConfig",
        type: "object",
      },
      SAMLLMHostHealthCheck: {
        description: "Spec.healthCheck: the probes that decide when a replica is ready.",
        properties: {
          path: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.healthCheck.path[str]: the HTTP health path. Defaults to the engine's, e.g. /health.",
          },
          periodSeconds: {
            default: 10,
            description: "LLMHost.spec.healthCheck.periodSeconds[int]: how often the probes run.",
            maximum: 300,
            minimum: 1,
            type: "integer",
          },
          startupTimeoutSeconds: {
            default: 3600,
            description:
              "LLMHost.spec.healthCheck.startupTimeoutSeconds[int]: the time the server has to download and load the weights before it is restarted. Large models need more.",
            maximum: 21600,
            minimum: 60,
            type: "integer",
          },
        },
        title: "SAMLLMHostHealthCheck",
        type: "object",
      },
      SAMLLMHostMetadata: {
        description: "Smarter API LLMHost Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMLLMHostMetadata",
        type: "object",
      },
      SAMLLMHostModel: {
        description: "Spec.model: what is served, and where its weights come from.",
        properties: {
          architecture: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.model.architecture[str]: e.g. llama, qwen3, gemma3.",
          },
          capabilities: {
            $ref: "#/$defs/SAMLLMHostModelCapabilities",
            description: "LLMHost.spec.model.capabilities[object]: what the model can do.",
          },
          contextWindow: {
            anyOf: [{ minimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.model.contextWindow[int]: the model's maximum context, in tokens.",
          },
          embeddingDimensions: {
            anyOf: [{ minimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.model.embeddingDimensions[int]: for embedding models.",
          },
          file: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.model.file[str]: a single weights file within the repository, e.g. a GGUF file for llama_cpp. For ollama with a Hugging Face source, the quantization tag, e.g. Q4_K_M.",
          },
          license: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.model.license[str]: e.g. apache-2.0.",
          },
          parameterCount: {
            anyOf: [{ minimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.model.parameterCount[int]: the number of parameters.",
          },
          quantization: {
            default: "none",
            description:
              "LLMHost.spec.model.quantization[str]: the weights' precision. One of: ['none', 'fp32', 'fp16', 'bf16', 'fp8', 'mxfp4', 'int8', 'int4', 'gguf', 'awq', 'gptq'].",
            enum: ["none", "fp32", "fp16", "bf16", "fp8", "mxfp4", "int8", "int4", "gguf", "awq", "gptq"],
            type: "string",
          },
          repository: {
            description:
              "LLMHost.spec.model.repository[str]: the model, in the source's terms: a Hugging Face repository id, e.g. Qwen/Qwen3-8B; an Ollama tag, e.g. llama3.1:8b; an S3 prefix, e.g. s3://bucket/models/qwen3; a URL; or, for pvc, a path within the volume.",
            type: "string",
          },
          revision: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.model.revision[str]: a Hugging Face branch, tag or commit SHA. Pin a commit SHA for reproducible deployments. Defaults to main.",
          },
          servedName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.model.servedName[str]: the model name that clients send in their requests. Defaults to the LLMHost's name. Ollama always uses repository.",
          },
          source: {
            default: "huggingface",
            description:
              "LLMHost.spec.model.source[str]: where the weights come from. One of: ['huggingface', 'ollama', 's3', 'url', 'pvc'].",
            enum: ["huggingface", "ollama", "s3", "url", "pvc"],
            type: "string",
          },
          task: {
            default: "text-generation",
            description: "LLMHost.spec.model.task[str]: what the model does. One of: ['text-generation', 'embedding'].",
            enum: ["text-generation", "embedding"],
            type: "string",
          },
          tokenSecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.model.tokenSecret[str]: the name of a Smarter Secret with a Hugging Face access token, for gated models, e.g. Llama and Gemma. You must also accept the model's license on huggingface.co.",
          },
        },
        required: ["repository"],
        title: "SAMLLMHostModel",
        type: "object",
      },
      SAMLLMHostModelCapabilities: {
        description: "What the model can do.\n\nInformational, for discovery and for the LLMClients that use it.",
        properties: {
          functionCalling: {
            default: false,
            description:
              "LLMHost.spec.model.capabilities.functionCalling[bool]: supports tool calls. Some engines also require args, e.g. vLLM's --enable-auto-tool-choice and --tool-call-parser.",
            type: "boolean",
          },
          reasoning: {
            default: false,
            description: "LLMHost.spec.model.capabilities.reasoning[bool]: a reasoning model.",
            type: "boolean",
          },
          streaming: {
            default: true,
            description: "LLMHost.spec.model.capabilities.streaming[bool]: streams responses.",
            type: "boolean",
          },
          vision: {
            default: false,
            description: "LLMHost.spec.model.capabilities.vision[bool]: accepts images.",
            type: "boolean",
          },
        },
        title: "SAMLLMHostModelCapabilities",
        type: "object",
      },
      SAMLLMHostNetwork: {
        description:
          "Spec.network: how the LLMHost is reached.\n\nIt is always reachable inside the cluster, at its Service. With ``ingress``, it is also\nreachable at ``https://<hostname>``, with a TLS certificate from cert-manager. A public\nendpoint requires an API key, unless ``allowUnauthenticated``.",
        properties: {
          allowUnauthenticated: {
            default: false,
            description:
              "LLMHost.spec.network.allowUnauthenticated[bool]: permit an Ingress for an engine that does not authenticate requests, e.g. tgi and ollama. Anyone who knows the hostname can use the model.",
            type: "boolean",
          },
          apiKeySecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.network.apiKeySecret[str]: the name of a Smarter Secret with the API key that clients must send as a Bearer token. If omitted, Smarter generates one when the LLMHost is launched, and stores it in the Secret llmhost_<name>_api_key.",
          },
          hostname: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.network.hostname[str]: the Ingress hostname. Defaults to <name>.llmhost.<account number>.<environment API domain>.",
          },
          ingress: {
            default: false,
            description: "LLMHost.spec.network.ingress[bool]: create an Ingress.",
            type: "boolean",
          },
        },
        title: "SAMLLMHostNetwork",
        type: "object",
      },
      SAMLLMHostResources: {
        description:
          "Spec.resources: the compute that each replica, one pod, requests.\n\nThese are the pod's resource requests, not a node's capacity. They must fit a node of the\nLLMHost's compute, which also determines the GPU model.",
        properties: {
          cpu: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.resources.cpu[str]: the pod's CPU request, e.g. 4 or 3500m.",
          },
          gpuCount: {
            default: 0,
            description: "LLMHost.spec.resources.gpuCount[int]: the GPUs per replica. 0 runs on CPU.",
            maximum: 16,
            minimum: 0,
            type: "integer",
          },
          gpuResource: {
            default: "nvidia.com/gpu",
            description:
              "LLMHost.spec.resources.gpuResource[str]: the Kubernetes extended resource, e.g. nvidia.com/gpu.",
            type: "string",
          },
          memory: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.resources.memory[str]: the pod's memory request and limit, e.g. 24Gi.",
          },
          nodeSelector: {
            additionalProperties: { type: "string" },
            description: "LLMHost.spec.resources.nodeSelector[dict]: additional node labels.",
            type: "object",
          },
          serviceAccountName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.resources.serviceAccountName[str]: e.g. for IRSA access to an S3 model source.",
          },
          shmSize: {
            default: "8Gi",
            description: "LLMHost.spec.resources.shmSize[str]: the size of /dev/shm.",
            type: "string",
          },
          tolerations: {
            description:
              "LLMHost.spec.resources.tolerations[list]: Kubernetes tolerations. When gpuCount > 0, a toleration of the gpuResource taint is added.",
            items: { additionalProperties: true, type: "object" },
            type: "array",
          },
          vramRequiredGb: {
            anyOf: [{ minimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.resources.vramRequiredGb[int]: the GPU memory the model requires. Informational.",
          },
        },
        title: "SAMLLMHostResources",
        type: "object",
      },
      SAMLLMHostScaling: {
        description: "Spec.scaling: the replicas.",
        properties: {
          replicas: {
            default: 1,
            description:
              "LLMHost.spec.scaling.replicas[int]: the replicas. More than one requires storage.accessMode ReadWriteMany or ReadOnlyMany.",
            maximum: 16,
            minimum: 1,
            type: "integer",
          },
        },
        title: "SAMLLMHostScaling",
        type: "object",
      },
      SAMLLMHostSpec: {
        description: "Smarter API LLMHost Manifest LLMHost.spec.",
        properties: {
          compute: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.compute[str]: the LLMHostCompute that the LLMHost runs on, e.g. gpu_l4_1x. Defaults to the cheapest one that its resources fit.",
          },
          engine: {
            $ref: "#/$defs/SAMLLMHostEngineConfig",
            description: "LLMHost.spec.engine[object]: the inference server.",
          },
          healthCheck: {
            $ref: "#/$defs/SAMLLMHostHealthCheck",
            description: "LLMHost.spec.healthCheck[object]: probes.",
          },
          model: { $ref: "#/$defs/SAMLLMHostModel", description: "LLMHost.spec.model[object]: what is served." },
          network: { $ref: "#/$defs/SAMLLMHostNetwork", description: "LLMHost.spec.network[object]: reachability." },
          resources: { $ref: "#/$defs/SAMLLMHostResources", description: "LLMHost.spec.resources[object]: compute." },
          scaling: { $ref: "#/$defs/SAMLLMHostScaling", description: "LLMHost.spec.scaling[object]: replicas." },
          storage: {
            $ref: "#/$defs/SAMLLMHostStorage",
            description: "LLMHost.spec.storage[object]: the model volume.",
          },
        },
        required: ["model", "engine"],
        title: "SAMLLMHostSpec",
        type: "object",
      },
      SAMLLMHostStatus: {
        description:
          "Smarter API LLMHost Manifest - Status class.\n\nRead only. Besides ownership, it reports the LLMHost's lifecycle state, where it can be\nreached, and its accumulated cost, as of its most recent status check.",
        properties: {
          accountNumber: {
            description: "LLMHost.status.account_number: The account owner of this LLMHost. Read only.",
            type: "string",
          },
          apiKeySecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.status.apiKeySecret: the Smarter Secret with the API key, if any. Read only.",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          deployedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.status.deployedAt: when it was last launched. Read only.",
          },
          endpoint: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.status.endpoint: the base URL inside the cluster, e.g. for LLMClients. Read only.",
          },
          estimatedCost: {
            anyOf: [{ type: "number" }, { type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.status.estimatedCost: uptimeHours times replicas times each replica's share of its compute's node price. Read only.",
          },
          healthy: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: null,
            description: "LLMHost.status.healthy: the result of the last health check. Read only.",
          },
          hostStatus: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.status.hostStatus: the lifecycle state, e.g. pending, active or error. Read only.",
          },
          lastCheckedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.status.lastCheckedAt: when its status was last checked. Read only.",
          },
          message: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.status.message: why the LLMHost is in its state, e.g. a container error. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          publicUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.status.publicUrl: the base URL of the Ingress, if any. Read only.",
          },
          readyReplicas: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "LLMHost.status.readyReplicas: ready. Read only.",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          replicas: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "LLMHost.status.replicas: desired. Read only.",
          },
          uptimeHours: {
            anyOf: [{ type: "number" }, { type: "null" }],
            default: null,
            description: "LLMHost.status.uptimeHours: hours since deployedAt. Read only.",
          },
          username: {
            description: "LLMHost.status.username: The Smarter user who created this LLMHost. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMLLMHostStatus",
        type: "object",
      },
      SAMLLMHostStorage: {
        description:
          "Spec.storage: the model volume, a PersistentVolumeClaim mounted at /models.\n\nIt caches the weights, so that a restarted server does not download them again. The\ncluster's storage class provisions its PersistentVolume.",
        properties: {
          accessMode: {
            default: "ReadWriteOnce",
            description:
              "LLMHost.spec.storage.accessMode[str]: One of: ['ReadWriteOnce', 'ReadWriteMany', 'ReadOnlyMany'].",
            enum: ["ReadWriteOnce", "ReadWriteMany", "ReadOnlyMany"],
            type: "string",
          },
          existingClaim: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHost.spec.storage.existingClaim[str]: an existing PersistentVolumeClaim to mount, instead of creating one. Required when model.source is pvc.",
          },
          retain: {
            default: true,
            description:
              "LLMHost.spec.storage.retain[bool]: keep the volume, and its downloaded weights, on undeploy. It is always deleted when the LLMHost is deleted.",
            type: "boolean",
          },
          size: { default: "50Gi", description: "LLMHost.spec.storage.size[str]: e.g. 50Gi.", type: "string" },
          storageClass: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHost.spec.storage.storageClass[str]: defaults to the cluster's default class.",
          },
        },
        title: "SAMLLMHostStorage",
        type: "object",
      },
    },
    description: "Smarter API Manifest - LLMHost.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMLLMHostMetadata",
        description: "LLMHost.metadata[obj]: Required, the LLMHost metadata.",
      },
      spec: { $ref: "#/$defs/SAMLLMHostSpec", description: "LLMHost.spec[obj]: Required, the LLMHost specification." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMLLMHostStatus" }, { type: "null" }],
        default: null,
        description: "LLMHost.status[obj]: Optional, Read-only. Stateful status information about the LLMHost.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMLLMHost",
    type: "object",
  },
  LLMHostCompute: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMLLMHostComputeCost: {
        description: "Spec.cost: the price of one node, from which LLMHosts' costs are reported.",
        properties: {
          currency: {
            default: "USD",
            description: "LLMHostCompute.spec.cost.currency[str]: e.g. USD.",
            type: "string",
          },
          perHour: {
            anyOf: [{ minimum: 0, type: "number" }, { type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHostCompute.spec.cost.perHour[decimal]: the cost per hour of one node, e.g. its on-demand price.",
          },
        },
        title: "SAMLLMHostComputeCost",
        type: "object",
      },
      SAMLLMHostComputeGpu: {
        description: "Spec.node.gpu: the node's GPUs.",
        properties: {
          count: {
            description: "LLMHostCompute.spec.node.gpu.count[int]: the node's GPUs.",
            maximum: 16,
            minimum: 1,
            type: "integer",
          },
          memoryGb: {
            description: "LLMHostCompute.spec.node.gpu.memoryGb[int]: the memory of one GPU, in GB.",
            minimum: 1,
            type: "integer",
          },
          resource: {
            default: "nvidia.com/gpu",
            description:
              "LLMHostCompute.spec.node.gpu.resource[str]: the Kubernetes extended resource that advertises the GPUs.",
            type: "string",
          },
          type: {
            description: "LLMHostCompute.spec.node.gpu.type[str]: the GPU model, e.g. L4, A10G, H100-80GB.",
            type: "string",
          },
        },
        required: ["type", "count", "memoryGb"],
        title: "SAMLLMHostComputeGpu",
        type: "object",
      },
      SAMLLMHostComputeMetadata: {
        description: "Smarter API LLMHostCompute Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMLLMHostComputeMetadata",
        type: "object",
      },
      SAMLLMHostComputeNode: {
        description: "Spec.node: the kind of node.",
        properties: {
          amiType: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "LLMHostCompute.spec.node.amiType[str]: e.g. AL2023_x86_64_NVIDIA. Defaults to the NVIDIA AMI for a GPU node, else the standard AMI.",
          },
          capacityType: {
            default: "ON_DEMAND",
            description: "LLMHostCompute.spec.node.capacityType[str]: ON_DEMAND or SPOT.",
            pattern: "^(ON_DEMAND|SPOT)$",
            type: "string",
          },
          cpu: { description: "LLMHostCompute.spec.node.cpu[int]: the node's vCPUs.", minimum: 1, type: "integer" },
          diskSizeGb: {
            default: 100,
            description:
              "LLMHostCompute.spec.node.diskSizeGb[int]: the node's root volume, for container images. Model weights are on the LLMHosts' own volumes.",
            minimum: 20,
            type: "integer",
          },
          gpu: {
            anyOf: [{ $ref: "#/$defs/SAMLLMHostComputeGpu" }, { type: "null" }],
            default: null,
            description: "LLMHostCompute.spec.node.gpu[object]: the node's GPUs. None for a CPU node.",
          },
          instanceType: { description: "LLMHostCompute.spec.node.instanceType[str]: e.g. g6.2xlarge.", type: "string" },
          memoryGb: {
            description: "LLMHostCompute.spec.node.memoryGb[int]: the node's memory, in GiB.",
            minimum: 1,
            type: "integer",
          },
        },
        required: ["instanceType", "cpu", "memoryGb"],
        title: "SAMLLMHostComputeNode",
        type: "object",
      },
      SAMLLMHostComputeNodeGroup: {
        description: "Spec.nodeGroup: the node group of the nodes.",
        properties: {
          maxNodes: {
            default: 4,
            description:
              "LLMHostCompute.spec.nodeGroup.maxNodes[int]: the most nodes that Smarter adds to the node group.",
            maximum: 100,
            minimum: 1,
            type: "integer",
          },
          subnetIds: {
            description:
              "LLMHostCompute.spec.nodeGroup.subnetIds[list]: the node group's subnets. Defaults to the platform's. One subnet keeps the nodes in one availability zone, with the LLMHosts' model volumes.",
            items: { type: "string" },
            type: "array",
          },
        },
        title: "SAMLLMHostComputeNodeGroup",
        type: "object",
      },
      SAMLLMHostComputeSpec: {
        description: "Smarter API LLMHostCompute Manifest LLMHostCompute.spec.",
        properties: {
          cost: {
            $ref: "#/$defs/SAMLLMHostComputeCost",
            description: "LLMHostCompute.spec.cost[object]: for reporting.",
          },
          node: {
            $ref: "#/$defs/SAMLLMHostComputeNode",
            description: "LLMHostCompute.spec.node[object]: the kind of node.",
          },
          nodeGroup: {
            $ref: "#/$defs/SAMLLMHostComputeNodeGroup",
            description: "LLMHostCompute.spec.nodeGroup[object]: the node group of the nodes.",
          },
        },
        required: ["node"],
        title: "SAMLLMHostComputeSpec",
        type: "object",
      },
      SAMLLMHostComputeStatus: {
        description:
          "Smarter API LLMHostCompute Manifest - Status class.\n\nRead only. Besides ownership, it reports the node group, as of its most recent reconcile.",
        properties: {
          accountNumber: {
            description: "LLMHostCompute.status.account_number: The account owner of this LLMHostCompute. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          desiredNodes: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "LLMHostCompute.status.desiredNodes: the node group's desired size. Read only.",
          },
          lastReconciledAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHostCompute.status.lastReconciledAt: when it was last reconciled. Read only.",
          },
          llmhosts: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "LLMHostCompute.status.llmhosts: the LLMHosts that run on it. Read only.",
          },
          message: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHostCompute.status.message: the result of the last reconcile. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          nodeGroupName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHostCompute.status.nodeGroupName: the cloud's name of the node group. Read only.",
          },
          nodeGroupStatus: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "LLMHostCompute.status.nodeGroupStatus: e.g. absent, CREATING or ACTIVE. Read only.",
          },
          readyNodes: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "LLMHostCompute.status.readyNodes: the nodes that have joined the cluster. Read only.",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "LLMHostCompute.status.username: The Smarter user who created this LLMHostCompute. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMLLMHostComputeStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - LLMHostCompute.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMLLMHostComputeMetadata",
        description: "LLMHostCompute.metadata[obj]: Required, the LLMHostCompute metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMLLMHostComputeSpec",
        description: "LLMHostCompute.spec[obj]: Required, the LLMHostCompute specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMLLMHostComputeStatus" }, { type: "null" }],
        default: null,
        description:
          "LLMHostCompute.status[obj]: Optional, Read-only. Stateful status information about the LLMHostCompute.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMLLMHostCompute",
    type: "object",
  },
  MCPClient: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMMCPClientMetadata: {
        description: "Smarter API MCPClient Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMMCPClientMetadata",
        type: "object",
      },
      SAMMCPClientOAuthConfig: {
        description:
          "Smarter API MCPClient Manifest MCPClient.spec.config.oauth: how Smarter authorizes an oauth2 MCPClient.\n\nThe console's Authorize action runs the MCP authorization specification's flow: OAuth 2.1 with PKCE, the\nserver's protected resource metadata (RFC 9728) and its authorization server's metadata (RFC 8414), and tokens\nbound to the server (RFC 8707). Smarter registers itself as a client (RFC 7591) unless ``clientId`` is set. See\n:mod:`smarter.apps.mcpclient.oauth`.",
        properties: {
          clientId: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "MCPClient.spec.config.oauth.clientId[str]: the client id that the authorization server issued to Smarter, for a server without Dynamic Client Registration. By default, Smarter registers itself.",
          },
          clientSecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "MCPClient.spec.config.oauth.clientSecret[str]: the name of the Smarter Secret that holds clientId's client secret, if it has one.",
          },
          scope: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "MCPClient.spec.config.oauth.scope[str]: the scopes to request, separated by spaces. By default, those that the MCP server asks for.",
          },
        },
        title: "SAMMCPClientOAuthConfig",
        type: "object",
      },
      SAMMCPClientSpec: {
        description: "Smarter API MCPClient Manifest MCPClient.spec.",
        properties: {
          config: {
            $ref: "#/$defs/SAMMCPClientSpecConfig",
            description: "MCPClient.spec.config[object]. The configuration for the MCPClient.",
          },
        },
        required: ["config"],
        title: "SAMMCPClientSpec",
        type: "object",
      },
      SAMMCPClientSpecConfig: {
        description: "Smarter API MCPClient Manifest MCPClient.spec.config.",
        properties: {
          allowedResources: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "MCPClient.spec.config.allowedResources[list]: glob patterns of the resource URIs that the LLM may read, e.g. docs://example.com/* . Empty means none.",
          },
          allowedTools: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "MCPClient.spec.config.allowedTools[list]: glob patterns of the tool names to offer the LLM, e.g. search_* . Empty means all of the tools that the server advertises.",
          },
          apiKeyHeader: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: "X-API-Key",
            description: "MCPClient.spec.config.apiKeyHeader[str]: the HTTP header that carries an api_key credential.",
          },
          authType: {
            default: "none",
            description:
              "MCPClient.spec.config.authType[str]: how to authenticate with the MCP server. One of: ['none', 'api_key', 'bearer_token', 'oauth2']. oauth2 sends an OAuth access token as a bearer token: one that Smarter obtains and refreshes when the owner authorizes the MCPClient in the console, or one that the credentials Secret holds.",
            enum: ["none", "api_key", "bearer_token", "oauth2"],
            type: "string",
          },
          cacheTtl: {
            default: 3600,
            description:
              "MCPClient.spec.config.cacheTtl[int]: seconds to cache the MCP server's tools, instructions and capabilities, and the results of its read-only tools and resource reads. 0 disables caching.",
            maximum: 86400,
            minimum: 0,
            type: "integer",
          },
          confirmDestructive: {
            default: true,
            description:
              "MCPClient.spec.config.confirmDestructive[bool]: also ask the user before each call of a tool that the server doesn't mark read-only (readOnlyHint), or marks destructive (destructiveHint). The hints come from the server, so they can only add tools to requireConfirmation, never remove one.",
            type: "boolean",
          },
          credentials: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "MCPClient.spec.config.credentials[str]: the name of the Smarter Secret containing the credential. Required unless authType is none.",
          },
          endpointUrl: {
            description: "MCPClient.spec.config.endpointUrl[str]: the https URL of the MCP server's endpoint.",
            type: "string",
          },
          headers: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "MCPClient.spec.config.headers[dict]: optional, non-secret HTTP headers to send to the MCP server. Credentials belong in a Smarter Secret, via credentials.",
          },
          includeInstructions: {
            default: true,
            description:
              "MCPClient.spec.config.includeInstructions[bool]: add the MCP server's instructions to the system prompt.",
            type: "boolean",
          },
          isActive: {
            default: true,
            description: "MCPClient.spec.config.isActive[bool]: whether LLMClients use this MCPClient.",
            type: "boolean",
          },
          oauth: {
            anyOf: [{ $ref: "#/$defs/SAMMCPClientOAuthConfig" }, { type: "null" }],
            default: null,
            description:
              "MCPClient.spec.config.oauth[object]: for authType oauth2, how Smarter authorizes the MCPClient when its owner chooses Authorize in the console. Optional: without it, Smarter registers itself and requests the scopes that the server asks for.",
          },
          pinTools: {
            default: true,
            description:
              "MCPClient.spec.config.pinTools[bool]: offer the LLM a tool, and the server's instructions, only in a definition that was approved. The first definitions that Smarter reads are approved on sight; a tool whose description, schema or hints change later, or a new tool, waits for the owner's approval.",
            type: "boolean",
          },
          priority: {
            default: 100,
            description:
              "MCPClient.spec.config.priority[int]: the order in which an LLMClient's MCPClients are offered to the LLM. Lower runs first.",
            minimum: 0,
            type: "integer",
          },
          requireConfirmation: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "MCPClient.spec.config.requireConfirmation[list]: glob patterns of the tool names that run only after the user allows each call, e.g. create_* . Smarter pauses the prompt and asks; a denied call never runs.",
          },
          timeout: {
            default: 30,
            description:
              "MCPClient.spec.config.timeout[int]: seconds to wait for the MCP server to connect and respond.",
            maximum: 120,
            minimum: 1,
            type: "integer",
          },
          transport: {
            default: "http",
            description:
              "MCPClient.spec.config.transport[str]: the MCP transport. One of: ['http', 'sse']. http is Streamable HTTP, and sse is the legacy HTTP+SSE transport.",
            enum: ["http", "sse"],
            type: "string",
          },
        },
        required: ["endpointUrl"],
        title: "SAMMCPClientSpecConfig",
        type: "object",
      },
      SAMMCPClientStatus: {
        description:
          "Smarter API MCPClient Manifest - Status class.\n\nRead only. Besides ownership, it reports the result of the last connection to the MCP server.",
        properties: {
          accountNumber: {
            description: "MCPClient.status.account_number: The account owner of this MCPClient. Read only.",
            type: "string",
          },
          connectionStatus: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "MCPClient.status.connectionStatus: the result of the last connection to the MCP server: unconfigured, connected, disconnected or error. Read only.",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          lastConnected: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "MCPClient.status.lastConnected: when Smarter last connected to the MCP server. Read only.",
          },
          lastError: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "MCPClient.status.lastError: the error of the last failed connection, if any. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          protocolVersion: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "MCPClient.status.protocolVersion: the MCP protocol version negotiated with the server. Read only.",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          serverName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "MCPClient.status.serverName: the name that the MCP server reported. Read only.",
          },
          serverVersion: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "MCPClient.status.serverVersion: the version that the MCP server reported. Read only.",
          },
          tools: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "MCPClient.status.tools: the names of the MCP server's tools that this MCPClient offers the LLM, as of the last connection. Read only.",
          },
          username: {
            description: "MCPClient.status.username: The Smarter user who created this MCPClient. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMMCPClientStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - MCPClient.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMMCPClientMetadata",
        description: "MCPClient.metadata[obj]: Required, the MCPClient metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMMCPClientSpec",
        description: "MCPClient.spec[obj]: Required, the MCPClient specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMMCPClientStatus" }, { type: "null" }],
        default: null,
        description: "MCPClient.status[obj]: Optional, Read-only. Stateful status information about the MCPClient.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMMCPClient",
    type: "object",
  },
  Orchestrator: {
    $defs: {
      HarnessRole: {
        description:
          "Role an LLMClient (Harness) plays within an Orchestrator.\n\nValues must stay aligned with\nsmarter.apps.orchestrator.models.OrchestratorHarness.Role.",
        enum: ["planner", "executor", "critic", "router", "summarizer", "tool_caller"],
        title: "HarnessRole",
        type: "string",
      },
      OrchestrationStrategy: {
        description:
          "Coordination pattern the Orchestrator applies across its member LLMClients.\n\nValues must stay aligned with\nsmarter.apps.orchestrator.models.OrchestrationStrategy.",
        enum: ["sequential", "parallel", "supervisor", "router", "semantic_router", "voting", "debate"],
        title: "OrchestrationStrategy",
        type: "string",
      },
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMOrchestratorHarnessConfig: {
        description:
          "A single LLMClient (Harness) membership within the Orchestrator.\n\nMirrors smarter.apps.orchestrator.models.OrchestratorHarness. The\nllmClientName is a reference by name, not by primary key, resolved at\napply time: in accountNumber's account if given, which may be another\naccount, e.g. a department's, otherwise the nearest of the owner's account\ntree (ADR-036, ADR-037).",
        properties: {
          accountNumber: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The account that the LLMClient belongs to, e.g. a department's, which the Orchestrator's owner must be able to read. Defaults to the nearest LLMClient of that name in the owner's account tree (ADR-036).",
          },
          config: {
            additionalProperties: true,
            description:
              "Per-membership overrides (e.g. temperature, system prompt fragment, tool allowlist). In the semantic_router strategy, it is also the LLMClient's route: utterances, a list of example prompts that it answers; threshold, the similarity to one of them that an objective must reach, from 0 to 1, 0.3 by default; and fallback, true for the one LLMClient that answers the objectives that match no route.",
            type: "object",
          },
          executionOrder: {
            default: 0,
            description: "Relative ordering for sequential/supervisor strategies.",
            minimum: 0,
            type: "integer",
          },
          isActive: {
            default: true,
            description: "Whether this LLMClient's membership in the Orchestrator is active.",
            type: "boolean",
          },
          llmClientName: { description: "Name of an existing LLMClient to attach as a Harness.", type: "string" },
          role: {
            $ref: "#/$defs/HarnessRole",
            default: "executor",
            description:
              "The part this LLMClient plays in the Orchestrator: planner, executor, critic, router, summarizer or tool_caller. The supervisor strategy needs a planner, and the router strategy a router.",
          },
        },
        required: ["llmClientName"],
        title: "SAMOrchestratorHarnessConfig",
        type: "object",
      },
      SAMOrchestratorMetadata: {
        description: "Smarter API Orchestrator Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMOrchestratorMetadata",
        type: "object",
      },
      SAMOrchestratorSpec: {
        description: "Smarter API Orchestrator Manifest Orchestrator.spec.",
        properties: {
          config: {
            $ref: "#/$defs/SAMOrchestratorSpecConfig",
            description: "Orchestrator.spec.config[object]. The configuration for the Orchestrator.",
          },
        },
        required: ["config"],
        title: "SAMOrchestratorSpec",
        type: "object",
      },
      SAMOrchestratorSpecConfig: {
        description:
          "Spec block for an Orchestrator SAM manifest.\n\nMirrors smarter.apps.orchestrator.models.Orchestrator. Consumed by the\nmanifest controller to create/update the corresponding Orchestrator\nmodel instance and its OrchestratorHarness memberships.",
        properties: {
          harnesses: {
            description: "LLMClients (Harnesses) that participate in this Orchestrator.",
            items: { $ref: "#/$defs/SAMOrchestratorHarnessConfig" },
            minItems: 1,
            type: "array",
          },
          isActive: { default: true, description: "Whether the Orchestrator is active.", type: "boolean" },
          maxIterations: {
            default: 10,
            description: "Upper bound on orchestration loop iterations.",
            minimum: 1,
            type: "integer",
          },
          strategy: {
            $ref: "#/$defs/OrchestrationStrategy",
            default: "sequential",
            description:
              "How the Orchestrator coordinates its LLMClients: sequential, parallel, supervisor, router, semantic_router, voting or debate. Supervisor needs a harness with role planner, router one with role router, semantic_router example prompts in each harness's config, and voting and debate at least two harnesses.",
          },
        },
        required: ["harnesses"],
        title: "SAMOrchestratorSpecConfig",
        type: "object",
      },
      SAMOrchestratorStatus: {
        description: "Smarter API Orchestrator Manifest - Status class.",
        properties: {
          accountNumber: {
            description: "Orchestrator.status.account_number: The account owner of this Orchestrator. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "Orchestrator.status.username: The Smarter user who created this Orchestrator. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMOrchestratorStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Orchestrator.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMOrchestratorMetadata",
        description: "Orchestrator.metadata[obj]: Required, the Orchestrator metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMOrchestratorSpec",
        description: "Orchestrator.spec[obj]: Required, the Orchestrator specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMOrchestratorStatus" }, { type: "null" }],
        default: null,
        description:
          "Orchestrator.status[obj]: Optional, Read-only. Stateful status information about the Orchestrator.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMOrchestrator",
    type: "object",
  },
  Plugin: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "Smarter API Plugin Manifest - common Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          pluginClass: {
            description:
              "The class of the plugin. one of: ['api', 'imagesearch', 'skill', 'sql', 'static', 'websearch']",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "Smarter API Plugin Manifest - Spec - Prompt class.",
        properties: {
          maxTokens: {
            default: 2048,
            description:
              "Plugin.spec.prompt.maxTokens[int]. Optional. The maxTokens of the Plugin. Defaults to 2048. The maximum number of tokens the LLM should generate in the prompt response. ",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "Plugin.spec.prompt.model[str] Optional. The model of the Plugin. Defaults to gpt-6-luna. Must be one of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol']",
            type: "string",
          },
          provider: {
            default: "openai",
            description:
              "Plugin.spec.prompt.provider[str]. Optional. The provider of the LLM. Defaults to openai. The provider is the vendor name for the LLM service that will be used to generate the prompt response.",
            type: "string",
          },
          systemRole: {
            description:
              "Plugin.spec.prompt.systemRole[str]. Required. The system role that the Plugin will use for the LLM text completion prompt. Be verbose and specific. Ensure that systemRole accurately conveys to the LLM how you want it to use the Plugin data that is returned. The maximum length is 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "Plugin.spec.prompt.temperature[float] Optional. The temperature of the Plugin. Defaults to 1.0. Should be between 0 and 1.0. The higher the temperature, the more creative the response. The lower the temperature, the more predictable the response.",
            maximum: 1,
            minimum: 0,
            type: "number",
          },
        },
        required: ["systemRole"],
        title: "SAMPluginCommonSpecPrompt",
        type: "object",
      },
      SAMPluginCommonSpecSelector: {
        description: "Smarter API Plugin Manifest - Spec - Selector class.",
        properties: {
          directive: {
            description:
              "Plugin.spec.selector.directive[str]: Required. the kind of selector directive to use for the Plugin. Must be one of: ['search_terms', 'always', 'llm']",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "Plugin.spec.selector.searchTerms[list]. Optional. The keyword search terms to use when the Plugin directive is 'search_terms'. Keywords are most effective when constrained to 1 or 2 words each and lists are limited to a few dozen items.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "Smarter API Plugin Manifest - Status class.",
        properties: {
          accountNumber: {
            description: "Plugin.status.account_number: The account owner of this Plugin. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "Plugin.status.account_number: The Smarter user who created this Plugin. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
      SAMPluginStaticSpec: {
        description: "Smarter API Plugin Manifest Plugin.spec.",
        properties: {
          data: {
            $ref: "#/$defs/SAMPluginStaticSpecData",
            description:
              "Plugin.spec.data[obj]: the json data returned by the Plugin. This should be one of the following kinds: ['api', 'static', 'skill', 'static', 'sql', 'websearch', 'imagesearch']",
          },
          prompt: {
            $ref: "#/$defs/SAMPluginCommonSpecPrompt",
            description: "Plugin.spec.prompt[obj]: the LLM prompt engineering to apply to the Plugin",
          },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "Plugin.spec.selector[obj]: the selector logic to use for the Plugin",
          },
        },
        required: ["selector", "prompt", "data"],
        title: "SAMPluginStaticSpec",
        type: "object",
      },
      SAMPluginStaticSpecData: {
        description: "Smarter API Plugin Manifest Plugin.spec.data.",
        properties: {
          staticData: {
            additionalProperties: true,
            description:
              "Plugin.spec.data.staticData[obj]: Required. The static data returned by the Plugin when the class is 'static'. LLM's are adept at understanding the context of json data structures. Try to provide granular and specific data elements.",
            type: "object",
          },
        },
        required: ["staticData"],
        title: "SAMPluginStaticSpecData",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Plugin.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "Plugin.metadata[obj]: Required, the Plugin metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMPluginStaticSpec",
        description: "Plugin.spec[obj]: Required, the Plugin specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "Plugin.status[obj]: Optional, Read-only. Stateful status information about the Plugin.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMPlugin",
    type: "object",
  },
  Prompt: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPromptMetadata: {
        description: "Smarter API Prompt Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMPromptMetadata",
        type: "object",
      },
      SAMPromptSpecConfig: {
        description: "Smarter API Prompt Manifest Prompt.spec.config.",
        properties: {
          ipAddress: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Prompt.spec.configuration.ipAddress[str]. Read only. The IP address of the client that started the chat session.",
          },
          llmclient: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Prompt.spec.configuration.llmclient[str]. Read only. The name of the LLMClient of the chat session.",
          },
          sessionKey: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Prompt.spec.configuration.sessionKey[str]. Read only. The session key of the Prompt's chat session.",
          },
          url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Prompt.spec.configuration.url[str]. Read only. The url at which the chat session was started.",
          },
          userAgent: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Prompt.spec.configuration.userAgent[str]. Read only. The user agent of the client that started the chat session.",
          },
        },
        title: "SAMPromptSpecConfig",
        type: "object",
      },
      SAMPromptStatus: {
        description: "Smarter API Prompt Manifest - Status class.",
        properties: {
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified"],
        title: "SAMPromptStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Prompt.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPromptMetadata",
        description: "Prompt.metadata[obj]: Required, the Prompt metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMPromptSpecConfig",
        description: "Prompt.spec[obj]: Required, the Prompt specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPromptStatus" }, { type: "null" }],
        default: null,
        description: "Prompt.status[obj]: Optional, Read-only. Stateful status information about the Prompt.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMPrompt",
    type: "object",
  },
  Provider: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMProviderMetadata: {
        description: "Smarter API Provider Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMProviderMetadata",
        type: "object",
      },
      SAMProviderSpec: {
        description: "Smarter API Api Connection Manifest ApiConnection.spec.",
        properties: {
          provider: {
            $ref: "#/$defs/SAMProviderSpecProvider",
            description: "Provider.spec.provider[obj]: the spec for the Provider",
          },
        },
        required: ["provider"],
        title: "SAMProviderSpec",
        type: "object",
      },
      SAMProviderSpecProvider: {
        description: "Smarter API - generic API Connection class.",
        properties: {
          api_key: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Smarter Secret containing the API key to use for verification tests.",
          },
          base_url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The base URL for the Provider's API.",
          },
          connectivity_test_path: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: "",
            description: "The URL path to test connectivity with the Provider's API.",
          },
          contact_email: {
            anyOf: [{ format: "email", type: "string" }, { type: "null" }],
            default: null,
            description: "The contact email of the Provider.",
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "A brief description of the Provider.",
          },
          docs_url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The documentation URL of the Provider.",
          },
          logo: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The logo of the Provider.",
          },
          name: {
            description:
              "The name of the Provider. Case sensitive. Must be unique and not empty, with no leading or trailing whitespace and no special characters. examples: 'OpenAI', 'GoogleAI', 'MetaAI'.",
            type: "string",
          },
          privacy_policy_url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The privacy policy URL of the Provider.",
          },
          support_email: {
            anyOf: [{ format: "email", type: "string" }, { type: "null" }],
            default: null,
            description: "The support email of the Provider.",
          },
          terms_of_service_url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The terms of service URL of the Provider.",
          },
          website_url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The website_url URL of the Provider.",
          },
        },
        required: ["name"],
        title: "SAMProviderSpecProvider",
        type: "object",
      },
      SAMProviderStatus: {
        description: "Smarter API Provider Manifest - Status class.",
        properties: {
          can_activate: {
            default: true,
            description: "Provider.status.can_activate: Indicates whether this Provider can be activated. Read only.",
            type: "boolean",
          },
          contact_email_verified: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description:
              "Provider.status.contact_email_verified: The date in which the contact email for this Provider was verified. Read only.",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          is_active: {
            description: "Provider.status.is_active: Indicates whether this Provider is currently active. Read only.",
            type: "boolean",
          },
          is_deprecated: {
            description: "Provider.status.is_deprecated: Indicates whether this Provider is deprecated. Read only.",
            type: "boolean",
          },
          is_flagged: {
            description:
              "Provider.status.is_flagged: Indicates whether this Provider has been flagged for review. Read only.",
            type: "boolean",
          },
          is_suspended: {
            description:
              "Provider.status.is_suspended: Indicates whether this Provider is currently suspended. Read only.",
            type: "boolean",
          },
          is_verified: {
            description: "Provider.status.is_verified: Indicates whether this Provider has been verified. Read only.",
            type: "boolean",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          ownership_requested: {
            anyOf: [{ format: "email", type: "string" }, { type: "null" }],
            default: null,
            description:
              "Provider.status.ownership_requested: The Smarter user that has requested ownership of this Provider. Read only.",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          support_email_verified: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description:
              "Provider.status.support_email_verified: The date in which the support email for this Provider was verified. Read only.",
          },
          tos_accepted_at: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description:
              "Provider.status.tos_accepted_at: The date in which the Terms of Service for this Provider were accepted. Read only.",
          },
          tos_accepted_by: {
            anyOf: [{ format: "email", type: "string" }, { type: "null" }],
            default: null,
            description:
              "Provider.status.tos_accepted_by: The Smarter user that accepted the Terms of Service for this Provider. Read only.",
          },
        },
        required: [
          "recordLocator",
          "created",
          "modified",
          "is_active",
          "is_flagged",
          "is_deprecated",
          "is_suspended",
          "is_verified",
        ],
        title: "SAMProviderStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Account",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMProviderMetadata",
        description: "Provider.metadata[obj]: Required, the Provider metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMProviderSpec",
        description: "Provider.spec[obj]: Required, the Provider specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMProviderStatus" }, { type: "null" }],
        default: null,
        description: "Provider.status[obj]: Optional, Read-only. Stateful status information about the Provider.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMProvider",
    type: "object",
  },
  Proxy: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMProxyMetadata: {
        description: "Smarter API Proxy Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMProxyMetadata",
        type: "object",
      },
      SAMProxySpec: {
        description: "Smarter API Proxy Manifest Proxy.spec.",
        properties: {
          allowedPaths: {
            description:
              "Proxy.spec.allowedPaths[list]: glob patterns of the paths, relative to baseUrl, that callers may use, e.g. chat/completions or models/*. Empty allows every path.",
            items: { type: "string" },
            type: "array",
          },
          apiKey: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Proxy.spec.apiKey[str]: the name of the Secret that contains the provider's API key. It must belong to, or be shared with, the manifest's owner. Defaults to the Provider's API key.",
          },
          auth: {
            $ref: "#/$defs/SAMProxySpecAuth",
            description:
              "Proxy.spec.auth[object]: how the provider expects its API key. Defaults to Authorization: Bearer.",
          },
          baseUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Proxy.spec.baseUrl[str]: the base URL of the provider's API, e.g. https://api.openai.com/v1/. Defaults to the Provider's base URL.",
          },
          customDomain: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Proxy.spec.customDomain[str]: the name of a CustomDomain of the owner's account, e.g. llm_example_com, on which the Proxy is also served once the domain is verified, at https://<name>.<domain>/, e.g. https://openai.llm.example.com/, whose root is the provider's base URL. Several Proxies may share a domain. Leave it out to serve the Proxy only at /api/v1/proxy/<name>/.",
          },
          guardrails: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "Proxy.spec.guardrails[list]. Optional. The names of the Guardrails that screen the requests that the Proxy relays, and the provider's answers. Example: ['pii_redaction_input']. Each must be a Guardrail that you own, or that is shared with you, such as Smarter's built-in guardrails. Input guardrails run on the caller's latest message before it is sent to the provider: a block is refused, in the provider API's own error format, and never reaches the provider. Output guardrails run on the answer before it is returned, streamed or not: a streamed answer is then read whole before any of it is returned. Only the conversation APIs are screened: chat/completions, completions, responses, messages and Gemini's generateContent.",
          },
          headers: {
            additionalProperties: { type: "string" },
            description:
              "Proxy.spec.headers[dict]: other HTTP headers that are added to every request, e.g. anthropic-version. They replace the caller's headers of the same name.",
            type: "object",
          },
          isActive: {
            default: true,
            description: "Proxy.spec.isActive[bool]: inactive Proxy refuse every request.",
            type: "boolean",
          },
          journalBodies: {
            default: true,
            description:
              "Proxy.spec.journalBodies[bool]: whether the journal entry of each forwarded request keeps the request's and the response's bodies, i.e. the prompts and the completions, with their credentials redacted. Set it to false to keep only the method, path, status and token usage.",
            type: "boolean",
          },
          provider: {
            description:
              "Proxy.spec.provider[str]: the name of the Provider whose API the Proxy forwards to, e.g. openai. It must belong to, or be shared with, the manifest's owner.",
            type: "string",
          },
          timeout: {
            default: 120,
            description: "Proxy.spec.timeout[int]: the most seconds to wait for the provider's response.",
            maximum: 600,
            minimum: 1,
            type: "integer",
          },
        },
        required: ["provider"],
        title: "SAMProxySpec",
        type: "object",
      },
      SAMProxySpecAuth: {
        description: "Spec.auth: how the provider expects its API key.",
        properties: {
          header: {
            default: "Authorization",
            description:
              "Proxy.spec.auth.header[str]: the HTTP header in which the provider expects its API key, e.g. Authorization (OpenAI), x-api-key (Anthropic) or x-goog-api-key (Google Gemini).",
            type: "string",
          },
          scheme: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: "Bearer",
            description:
              "Proxy.spec.auth.scheme[str]: the prefix of the API key in the header, e.g. Bearer. Empty or null for none, e.g. for x-api-key.",
          },
        },
        title: "SAMProxySpecAuth",
        type: "object",
      },
      SAMProxyStatus: {
        description:
          "Smarter API Proxy Manifest - Status class.\n\nRead only. Besides ownership, it reports where the Proxy is, and where it forwards to.",
        properties: {
          accountNumber: {
            description: "Proxy.status.accountNumber: The account owner of this Proxy. Read only.",
            type: "string",
          },
          apiKeySecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Proxy.status.apiKeySecret: The name of the Secret whose API key is added to requests: spec.apiKey, else the Provider's. None if there is none. Read only.",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          upstreamUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Proxy.status.upstreamUrl: The base URL of the provider's API, to which requests are forwarded: spec.baseUrl, else the Provider's. Read only.",
          },
          url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Proxy.status.url: The URL of the Proxy's passthrough endpoint, to use as the base URL of the provider's SDK: https://<name>.<domain>/ once spec.customDomain is verified, else /api/v1/proxy/<name>/ on the platform. Read only.",
          },
          username: {
            description: "Proxy.status.username: The Smarter user who created this Proxy. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMProxyStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Proxy.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: { $ref: "#/$defs/SAMProxyMetadata", description: "Proxy.metadata[obj]: Required, the Proxy metadata." },
      spec: { $ref: "#/$defs/SAMProxySpec", description: "Proxy.spec[obj]: Required, the Proxy specification." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMProxyStatus" }, { type: "null" }],
        default: null,
        description: "Proxy.status[obj]: Optional, Read-only. Stateful status information about the Proxy.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMProxy",
    type: "object",
  },
  Secret: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMSecretMetadata: {
        description: "Smarter API Secret Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: {
            description:
              "Secret.metadata.name[str]. Required. The name of the secret. camelCase, no spaces, no special characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMSecretMetadata",
        type: "object",
      },
      SAMSecretSpec: {
        description: "Smarter API Secret Manifest Secret.spec.",
        properties: {
          config: {
            $ref: "#/$defs/SAMSecretSpecConfig",
            description: "Secret.spec.config[object]. The configuration for the Secret.",
          },
        },
        required: ["config"],
        title: "SAMSecretSpec",
        type: "object",
      },
      SAMSecretSpecConfig: {
        description: "Smarter API Secret Manifest Secret.spec.config.",
        properties: {
          expiration_date: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "Secret.spec.configuration.expiration_date[str]. Optional. The expiration date of the Secret.",
          },
          value: {
            description: "Secret.spec.configuration.value[str]. Required. The unencrypted value of the Secret.",
            type: "string",
          },
        },
        required: ["value"],
        title: "SAMSecretSpecConfig",
        type: "object",
      },
      SAMSecretStatus: {
        description: "Smarter API Secret Manifest - Status class (read-only, like Kubernetes status attributes).",
        properties: {
          accountNumber: {
            description: "Secret.status.account_number: The account owner of this Secret. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          last_accessed: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description:
              "Secret.status.last_accessed: The date in which this Secret was most recently accessed. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "Secret.status.account_number: The Smarter user who created this Secret. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMSecretStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Secret",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMSecretMetadata",
        description: "Secret.metadata[obj]: Required, the Secret metadata.",
      },
      spec: { $ref: "#/$defs/SAMSecretSpec", description: "Secret.spec[obj]: Required, the Secret specification." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMSecretStatus" }, { type: "null" }],
        default: null,
        description: "Secret.status[obj]: Optional, Read-only. Stateful status information about the Secret.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMSecret",
    type: "object",
  },
  SkillPlugin: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "Smarter API Plugin Manifest - common Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          pluginClass: {
            description:
              "The class of the plugin. one of: ['api', 'imagesearch', 'skill', 'sql', 'static', 'websearch']",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "Smarter API Plugin Manifest - Spec - Prompt class.",
        properties: {
          maxTokens: {
            default: 2048,
            description:
              "Plugin.spec.prompt.maxTokens[int]. Optional. The maxTokens of the Plugin. Defaults to 2048. The maximum number of tokens the LLM should generate in the prompt response. ",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "Plugin.spec.prompt.model[str] Optional. The model of the Plugin. Defaults to gpt-6-luna. Must be one of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol']",
            type: "string",
          },
          provider: {
            default: "openai",
            description:
              "Plugin.spec.prompt.provider[str]. Optional. The provider of the LLM. Defaults to openai. The provider is the vendor name for the LLM service that will be used to generate the prompt response.",
            type: "string",
          },
          systemRole: {
            description:
              "Plugin.spec.prompt.systemRole[str]. Required. The system role that the Plugin will use for the LLM text completion prompt. Be verbose and specific. Ensure that systemRole accurately conveys to the LLM how you want it to use the Plugin data that is returned. The maximum length is 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "Plugin.spec.prompt.temperature[float] Optional. The temperature of the Plugin. Defaults to 1.0. Should be between 0 and 1.0. The higher the temperature, the more creative the response. The lower the temperature, the more predictable the response.",
            maximum: 1,
            minimum: 0,
            type: "number",
          },
        },
        required: ["systemRole"],
        title: "SAMPluginCommonSpecPrompt",
        type: "object",
      },
      SAMPluginCommonSpecSelector: {
        description: "Smarter API Plugin Manifest - Spec - Selector class.",
        properties: {
          directive: {
            description:
              "Plugin.spec.selector.directive[str]: Required. the kind of selector directive to use for the Plugin. Must be one of: ['search_terms', 'always', 'llm']",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "Plugin.spec.selector.searchTerms[list]. Optional. The keyword search terms to use when the Plugin directive is 'search_terms'. Keywords are most effective when constrained to 1 or 2 words each and lists are limited to a few dozen items.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "Smarter API Plugin Manifest - Status class.",
        properties: {
          accountNumber: {
            description: "Plugin.status.account_number: The account owner of this Plugin. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "Plugin.status.account_number: The Smarter user who created this Plugin. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
      SAMSkillPluginSpec: {
        description: "Smarter API Manifest - SkillPlugin.spec.",
        properties: {
          prompt: {
            $ref: "#/$defs/SAMPluginCommonSpecPrompt",
            description: "Plugin.spec.prompt[obj]: the LLM prompt engineering to apply to the Plugin",
          },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "Plugin.spec.selector[obj]: the selector logic to use for the Plugin",
          },
          skillData: {
            $ref: "#/$defs/SkillData",
            description: "SkillPlugin.spec.skillData[obj]: the Agent Skill that the SkillPlugin provides to the LLM.",
          },
        },
        required: ["selector", "prompt", "skillData"],
        title: "SAMSkillPluginSpec",
        type: "object",
      },
      SkillData: {
        description:
          "Smarter API - SkillPlugin.spec.skillData: an Agent Skill.\n\nExactly one of ``skill`` or ``source`` is required.",
        properties: {
          resources: {
            anyOf: [
              { additionalProperties: { anyOf: [{ type: "string" }, { type: "null" }] }, type: "object" },
              { type: "null" },
            ],
            default: null,
            description:
              "SkillPlugin.spec.resources[obj]: the skill's bundled files, e.g. references/, scripts/ and assets/, keyed by their path relative to the skill root, as SKILL.md refers to them. Only valid with 'skill'.",
          },
          skill: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "SkillPlugin.spec.skill[str]: the verbatim contents of a SKILL.md file: YAML frontmatter, containing at least 'name' and 'description', followed by Markdown instructions. Use a YAML literal block scalar (|) to preserve the Markdown exactly. See https://agentskills.io/specification",
          },
          source: {
            anyOf: [{ $ref: "#/$defs/SkillSource" }, { type: "null" }],
            default: null,
            description: "SkillPlugin.spec.source[obj]: the remote location of the skill, in lieu of 'skill'.",
          },
        },
        title: "SkillData",
        type: "object",
      },
      SkillSource: {
        description: "Smarter API - SkillPlugin.spec.skillData.source: the remote location of a skill.",
        properties: {
          url: {
            description:
              "SkillPlugin.spec.source.url[str]: the https URL of the skill. Either a GitHub URL of a skill directory (e.g. https://github.com/anthropics/skills/tree/main/skills/pdf) or of a SKILL.md file, or any https URL of a SKILL.md file. The skill and its bundled files are retrieved when the manifest is applied.",
            type: "string",
          },
        },
        required: ["url"],
        title: "SkillSource",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Skill Connection Model.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "Plugin.metadata[obj]: Required, the Plugin metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMSkillPluginSpec",
        description: "SkillPlugin.spec[obj]: Required, the SkillPlugin specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "Plugin.status[obj]: Optional, Read-only. Stateful status information about the Plugin.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMSkillPlugin",
    type: "object",
  },
  SmarterAuthToken: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMSmarterAuthTokenMetadata: {
        description: "Smarter API SmarterAuthToken Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMSmarterAuthTokenMetadata",
        type: "object",
      },
      SAMSmarterAuthTokenSpec: {
        description: "Smarter API SmarterAuthToken Manifest SmarterAuthToken.spec.",
        properties: {
          config: {
            $ref: "#/$defs/SAMSmarterAuthTokenSpecConfig",
            description: "SmarterAuthToken.spec.config[object]. The configuration for the SmarterAuthToken.",
          },
        },
        required: ["config"],
        title: "SAMSmarterAuthTokenSpec",
        type: "object",
      },
      SAMSmarterAuthTokenSpecConfig: {
        description: "Smarter API SmarterAuthToken Manifest SmarterAuthToken.spec.config.",
        properties: {
          allowedNetworks: {
            description:
              "SmarterAuthToken.spec.configuration.allowedNetworks[list]. Optional. The networks, as CIDR ranges such as 203.0.113.0/24 or 2001:db8::/32, that the key may be used from. A request from any other address is refused with 403. Empty for anywhere.",
            examples: [["203.0.113.0/24", "2001:db8::/32"]],
            items: { type: "string" },
            type: "array",
          },
          isActive: {
            default: false,
            description:
              "SmarterAuthToken.spec.configuration.isActive[bool]. Required. Whether the SmarterAuthToken is activated.",
            type: "boolean",
          },
          username: {
            description:
              "SmarterAuthToken.spec.configuration.username[str]. The Smarter username to which this SmarterAuthToken is attached.",
            type: "string",
          },
        },
        required: ["username"],
        title: "SAMSmarterAuthTokenSpecConfig",
        type: "object",
      },
      SAMSmarterAuthTokenStatus: {
        description: "Smarter API SmarterAuthToken Manifest - Status class.",
        properties: {
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          lastUsedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description:
              "SmarterAuthToken.status.modified: The date in which this SmarterAuthToken was most recently used for authentication. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified"],
        title: "SAMSmarterAuthTokenStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - SmarterAuthToken.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMSmarterAuthTokenMetadata",
        description: "SmarterAuthToken.metadata[obj]: Required, the SmarterAuthToken metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMSmarterAuthTokenSpec",
        description: "SmarterAuthToken.spec[obj]: Required, the SmarterAuthToken specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMSmarterAuthTokenStatus" }, { type: "null" }],
        default: null,
        description:
          "SmarterAuthToken.status[obj]: Optional, Read-only. Stateful status information about the SmarterAuthToken.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMSmarterAuthToken",
    type: "object",
  },
  SqlConnection: {
    $defs: {
      Connection: {
        description: "Smarter API - generic SQL Connection class.",
        properties: {
          authenticationMethod: {
            default: "none",
            description:
              "The authentication method to use for the connection. Example: 'Standard TCP/IP', 'Standard TCP/IP over SSH', 'LDAP User/Password'.",
            type: "string",
          },
          database: {
            description: "The name of the database to connect to. Examples: 'sales' or 'mydb'.",
            type: "string",
          },
          dbEngine: {
            description:
              "A valid SQL database engine. Common db_engines: ['django.db.backends.postgresql', 'django.db.backends.mysql', 'django.db.backends.oracle', 'django.db.backends.sqlite3', 'django.db.backends.mssql', 'django.db.backends.sybase']",
            type: "string",
          },
          hostname: {
            description:
              "The remote host of the SQL connection. Should be a valid internet domain name. Example: 'localhost' or 'mysql.mycompany.com'.",
            type: "string",
          },
          maxOverflow: {
            default: 10,
            description: "The maximum number of connections to allow beyond the pool size.",
            type: "integer",
          },
          password: { anyOf: [{ type: "string" }, { type: "null" }], default: null, description: "The password." },
          poolSize: { default: 5, description: "The size of the connection pool.", type: "integer" },
          port: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The port of the SQL connection. Default values are assigned based on the dbEngine.",
          },
          proxyHost: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The remote host of the SQL proxy connection. Should be a valid internet domain name.",
          },
          proxyPassword: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The password for the proxy connection.",
          },
          proxyPort: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The port of the SQL proxy connection.",
          },
          proxyUsername: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The username for the proxy connection.",
          },
          sshKnownHosts: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The known_hosts file content for verifying SSH connections.",
          },
          sslCa: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The Certificate Authority (CA) certificate that verifies the server: PEM content, beginning with -----BEGIN, never a file path. Without it, the server is verified against the system's CAs.",
          },
          sslCert: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The client's SSL certificate, if the server requires one: PEM content, beginning with -----BEGIN, never a file path.",
          },
          sslKey: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The client certificate's key: PEM content, beginning with -----BEGIN, never a file path.",
          },
          timeout: {
            default: 30,
            description: "The timeout for the database connection in seconds. Default is 30 seconds.",
            type: "integer",
          },
          useSsl: { default: false, description: "Whether to use SSL/TLS for the connection.", type: "boolean" },
          username: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The database username.",
          },
        },
        required: ["dbEngine", "hostname", "database"],
        title: "Connection",
        type: "object",
      },
      SAMConnectionCommonMetadata: {
        description: "Smarter API Connection Manifest - common Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMConnectionCommonMetadata",
        type: "object",
      },
      SAMConnectionCommonStatus: {
        description: "Smarter API Connection Manifest - Status class.",
        properties: {
          account_number: {
            description: "Connection.status.account_number: The account owner of this Connection. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "Connection.status.username: The Smarter user who created this Connection. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "account_number", "username"],
        title: "SAMConnectionCommonStatus",
        type: "object",
      },
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMSqlConnectionSpec: {
        description: "Smarter API Sql Connection Manifest Connection.spec.",
        properties: {
          connection: {
            $ref: "#/$defs/Connection",
            description: "SqlConnection.spec.connection[obj]: the connection settings of the SqlConnection",
          },
        },
        required: ["connection"],
        title: "SAMSqlConnectionSpec",
        type: "object",
      },
    },
    description: "Smarter API Manifest - SqlConnection Model.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMConnectionCommonMetadata",
        description: "SqlConnection.metadata[obj]: Required, the SqlConnection metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMSqlConnectionSpec",
        description: "SqlConnection.spec[obj]: Required, the SqlConnection specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMConnectionCommonStatus" }, { type: "null" }],
        default: null,
        description:
          "SqlConnection.status[obj]: Optional, Read-only. Stateful status information about the SqlConnection.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMSqlConnection",
    type: "object",
  },
  SqlPlugin: {
    $defs: {
      Parameter: {
        description:
          "Parameter class for parameterized Plugins.\n\nThis structure is\nintended to match that which is used in the OpenAPI\nfunction calling specification.\nIt is used to define the parameters that a plugin can accept,\nand also for creating the function calling prompt api.",
        properties: {
          default: { default: null, description: "The default value of the parameter, if any." },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "A description of the parameter.",
          },
          enum: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description: "A list of allowed values for the parameter. Example: ['Celsius', 'Fahrenheit']",
          },
          name: { description: "The name of the parameter.", type: "string" },
          required: { default: false, description: "Whether the parameter is required.", type: "boolean" },
          type: {
            $ref: "#/$defs/ParameterType",
            description:
              "The data type of the parameter (one of: string, number, integer, boolean, object, array, null).",
          },
        },
        required: ["name", "type"],
        title: "Parameter",
        type: "object",
      },
      ParameterType: {
        description: "Enum for parameter types.",
        enum: ["string", "number", "integer", "boolean", "object", "array", "null"],
        title: "ParameterType",
        type: "string",
      },
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "Smarter API Plugin Manifest - common Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          pluginClass: {
            description:
              "The class of the plugin. one of: ['api', 'imagesearch', 'skill', 'sql', 'static', 'websearch']",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "Smarter API Plugin Manifest - Spec - Prompt class.",
        properties: {
          maxTokens: {
            default: 2048,
            description:
              "Plugin.spec.prompt.maxTokens[int]. Optional. The maxTokens of the Plugin. Defaults to 2048. The maximum number of tokens the LLM should generate in the prompt response. ",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "Plugin.spec.prompt.model[str] Optional. The model of the Plugin. Defaults to gpt-6-luna. Must be one of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol']",
            type: "string",
          },
          provider: {
            default: "openai",
            description:
              "Plugin.spec.prompt.provider[str]. Optional. The provider of the LLM. Defaults to openai. The provider is the vendor name for the LLM service that will be used to generate the prompt response.",
            type: "string",
          },
          systemRole: {
            description:
              "Plugin.spec.prompt.systemRole[str]. Required. The system role that the Plugin will use for the LLM text completion prompt. Be verbose and specific. Ensure that systemRole accurately conveys to the LLM how you want it to use the Plugin data that is returned. The maximum length is 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "Plugin.spec.prompt.temperature[float] Optional. The temperature of the Plugin. Defaults to 1.0. Should be between 0 and 1.0. The higher the temperature, the more creative the response. The lower the temperature, the more predictable the response.",
            maximum: 1,
            minimum: 0,
            type: "number",
          },
        },
        required: ["systemRole"],
        title: "SAMPluginCommonSpecPrompt",
        type: "object",
      },
      SAMPluginCommonSpecSelector: {
        description: "Smarter API Plugin Manifest - Spec - Selector class.",
        properties: {
          directive: {
            description:
              "Plugin.spec.selector.directive[str]: Required. the kind of selector directive to use for the Plugin. Must be one of: ['search_terms', 'always', 'llm']",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "Plugin.spec.selector.searchTerms[list]. Optional. The keyword search terms to use when the Plugin directive is 'search_terms'. Keywords are most effective when constrained to 1 or 2 words each and lists are limited to a few dozen items.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "Smarter API Plugin Manifest - Status class.",
        properties: {
          accountNumber: {
            description: "Plugin.status.account_number: The account owner of this Plugin. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "Plugin.status.account_number: The Smarter user who created this Plugin. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
      SAMSqlPluginSpec: {
        description: "Smarter API SqlData Connection Manifest SqlConnection.spec.",
        properties: {
          connection: {
            description:
              "SqlPlugin.spec.connection[str]: the name of an existing SqlConnection to use for the SqlPlugin",
            type: "string",
          },
          prompt: {
            $ref: "#/$defs/SAMPluginCommonSpecPrompt",
            description: "Plugin.spec.prompt[obj]: the LLM prompt engineering to apply to the Plugin",
          },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "Plugin.spec.selector[obj]: the selector logic to use for the Plugin",
          },
          sqlData: {
            $ref: "#/$defs/SqlData",
            description: "SqlPlugin.spec.sqlData[obj]: the SqlData to use for the SqlPlugin",
          },
        },
        required: ["selector", "prompt", "connection", "sqlData"],
        title: "SAMSqlPluginSpec",
        type: "object",
      },
      SqlData: {
        description: "Smarter API - generic API Connection class.",
        properties: {
          limit: {
            anyOf: [{ exclusiveMinimum: 0, type: "integer" }, { type: "null" }],
            default: 100,
            description: "The maximum number of rows to return from the query. Must be a non-negative integer.",
          },
          parameters: {
            anyOf: [{ items: { $ref: "#/$defs/Parameter" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "A JSON dict containing parameter names and data types. Example: {'unit': {'type': 'string', 'enum': ['Celsius', 'Fahrenheit'], 'description': 'The temperature unit to use.'}}",
          },
          sqlQuery: {
            description: "The SQL query that this plugin will execute when invoked by the user prompt.",
            type: "string",
          },
          testValues: {
            anyOf: [{ items: { $ref: "#/$defs/TestValue" }, type: "array" }, { type: "null" }],
            default: null,
            description: "A JSON dict containing test values for each parameter. Example: {'product_id': 1234}.",
          },
        },
        required: ["sqlQuery"],
        title: "SqlData",
        type: "object",
      },
      TestValue: {
        description: "TestValue class for SqlPlugin and ApiPlugin test values.",
        properties: {
          name: { description: "The name of the parameter being tested.", type: "string" },
          value: { description: "The test value for the parameter." },
        },
        required: ["name", "value"],
        title: "TestValue",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Sql Connection Model.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "Plugin.metadata[obj]: Required, the Plugin metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMSqlPluginSpec",
        description: "SqlPlugin.spec[obj]: Required, the SqlPlugin specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "Plugin.status[obj]: Optional, Read-only. Stateful status information about the Plugin.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMSqlPlugin",
    type: "object",
  },
  User: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMUserAccountMembership: {
        description: "Smarter API User Manifest User.spec.accounts[]: the user's membership of one account.",
        properties: {
          accountNumber: {
            description: "User.spec.accounts.accountNumber[str]. The number of an account that the User belongs to.",
            type: "string",
          },
          isAccountAdmin: {
            default: false,
            description:
              "User.spec.accounts.isAccountAdmin[bool]. Optional. Whether the User administers this account, and only this one: manages every resource in it. Default: false.",
            type: "boolean",
          },
        },
        required: ["accountNumber"],
        title: "SAMUserAccountMembership",
        type: "object",
      },
      SAMUserMetadata: {
        description: "Smarter API User Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          username: {
            description: "User.metadata.username[str]. Required. The Django username of the user.",
            type: "string",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version", "username"],
        title: "SAMUserMetadata",
        type: "object",
      },
      SAMUserSpec: {
        description: "Smarter API User Manifest User.spec.",
        properties: {
          accounts: {
            anyOf: [{ items: { $ref: "#/$defs/SAMUserAccountMembership" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "User.spec.accounts[list]. Optional. The accounts that the User belongs to, e.g. the departments of an organization, each with whether the user administers it. Omitted, the user belongs to the account of whoever applies the manifest. Apply adds each membership that is missing and updates the others, but never removes one, which would delete every resource that the user owns in that account. A superuser may list any account; anyone else only accounts that they administer.",
          },
          config: {
            $ref: "#/$defs/SAMUserSpecConfig",
            description: "User.spec.config[object]. The configuration for the User.",
          },
        },
        required: ["config"],
        title: "SAMUserSpec",
        type: "object",
      },
      SAMUserSpecConfig: {
        description: "Smarter API User Manifest User.spec.config.",
        properties: {
          email: { description: "User.spec.configuration.email[str]. The email address of the User.", type: "string" },
          firstName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "User.spec.configuration.firstName[str]. Optional. The first name of the User.",
          },
          isActive: {
            description:
              "User.spec.configuration.isActive[bool]. Designates whether this User should be treated as active.",
            type: "boolean",
          },
          isStaff: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: false,
            description:
              "User.spec.configuration.isStaff[bool]. Optional. Designates whether the User has admin permissions.",
          },
          lastName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "User.spec.configuration.lastName[str]. Optional. The last name of the User.",
          },
          passwordSecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "User.spec.configuration.passwordSecret[str]. Optional. The name of a Secret whose value becomes the User's password, each time the manifest is applied, e.g. the published password of a demonstration user. A manifest never holds a password itself. Only a superuser may set it.",
          },
        },
        required: ["email", "isActive"],
        title: "SAMUserSpecConfig",
        type: "object",
      },
      SAMUserStatus: {
        description: "Smarter API User Manifest - Status class.",
        properties: {
          account_number: {
            description: "User.status.account_number: The account owner of this User. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "User.status.account_number: The Smarter user who created this User. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "account_number", "username"],
        title: "SAMUserStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - User",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: { $ref: "#/$defs/SAMUserMetadata", description: "User.metadata[obj]: Required, the User metadata." },
      spec: { $ref: "#/$defs/SAMUserSpec", description: "User.spec[obj]: Required, the User specification." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMUserStatus" }, { type: "null" }],
        default: null,
        description: "User.status[obj]: Optional, Read-only. Stateful status information about the User.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMUser",
    type: "object",
  },
  Vectorsearch: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMVectorsearchMetadata: {
        description: "Smarter API Vectorsearch Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMVectorsearchMetadata",
        type: "object",
      },
      SAMVectorsearchSpec: {
        description: "Smarter API Vectorsearch Manifest Vectorsearch.spec.",
        properties: {
          config: {
            $ref: "#/$defs/SAMVectorsearchSpecConfig",
            description: "Vectorsearch.spec.config[object]. The configuration for the Vectorsearch.",
          },
        },
        required: ["config"],
        title: "SAMVectorsearchSpec",
        type: "object",
      },
      SAMVectorsearchSpecConfig: {
        description: "Smarter API Vectorsearch Manifest Vectorsearch.spec.config.",
        properties: {
          auth_secret_name: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Optional name of the Secret used to authenticate against the Vectorstore, if required.",
          },
          fetch_k: {
            anyOf: [{ exclusiveMinimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "Number of candidate documents to fetch before MMR re-ranking. Only valid when search_type='mmr'.",
          },
          is_enabled: {
            default: true,
            description: "Whether this Vectorsearch is active and eligible to be queried.",
            type: "boolean",
          },
          k: {
            default: 4,
            description: "Number of top results to return from the search.",
            exclusiveMinimum: 0,
            type: "integer",
          },
          lambda_mult: {
            anyOf: [{ maximum: 1, minimum: 0, type: "number" }, { type: "null" }],
            default: null,
            description:
              "Diversity vs. relevance trade-off for MMR (0.0=max diversity, 1.0=max relevance). Only valid when search_type='mmr'.",
          },
          metadata_filter: {
            anyOf: [{ additionalProperties: true, type: "object" }, { type: "null" }],
            default: null,
            description: "Optional metadata filter applied to the Vectorstore query, e.g. {'source': 'faq'}.",
          },
          score_threshold: {
            anyOf: [{ maximum: 1, minimum: 0, type: "number" }, { type: "null" }],
            default: null,
            description:
              "Minimum relevance score a result must meet to be included. Only valid when search_type='similarity_score_threshold'.",
          },
          search_type: {
            $ref: "#/$defs/VectorsearchSearchType",
            default: "similarity",
            description: "The retrieval strategy to use when querying the Vectorstore.",
          },
          vectorstore_name: {
            description: "The name of the locally-hosted Vectorstore this search queries against.",
            type: "string",
          },
        },
        required: ["vectorstore_name"],
        title: "SAMVectorsearchSpecConfig",
        type: "object",
      },
      SAMVectorsearchStatus: {
        description: "Smarter API Vectorsearch Manifest - Status class.",
        properties: {
          accountNumber: {
            description: "Vectorsearch.status.account_number: The account owner of this Vectorsearch. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "Vectorsearch.status.username: The Smarter user who created this Vectorsearch. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMVectorsearchStatus",
        type: "object",
      },
      VectorsearchSearchType: {
        description: "Supported retrieval strategies for a Vectorsearch query.",
        enum: ["similarity", "similarity_score_threshold", "mmr"],
        title: "VectorsearchSearchType",
        type: "string",
      },
    },
    description: "Smarter API Manifest - Vectorsearch.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMVectorsearchMetadata",
        description: "Vectorsearch.metadata[obj]: Required, the Vectorsearch metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMVectorsearchSpec",
        description: "Vectorsearch.spec[obj]: Required, the Vectorsearch specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMVectorsearchStatus" }, { type: "null" }],
        default: null,
        description:
          "Vectorsearch.status[obj]: Optional, Read-only. Stateful status information about the Vectorsearch.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMVectorsearch",
    type: "object",
  },
  Vectorstore: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMVectorstoreCondition: {
        description:
          "One of the things that a Vectorstore's database needs before it is ready, and whether it has it.\n\nA deploy has several independent points of failure, e.g. a refused api key, a volume that isn't\nbound, or a server whose image can't be pulled. Each is a condition, as in Kubernetes: its\n``status`` is ``True`` when it is met, ``False`` when it isn't, and ``Unknown`` before it is\nchecked. A Pinecone or Qdrant Cloud Vectorstore has the conditions ``Credentials`` and ``Index``,\nand a self-hosted one also ``Volume`` and ``Server``.\n\nRead only.",
        properties: {
          lastTransitionTime: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "Vectorstore.status.condition.lastTransitionTime: when its status last changed.",
          },
          message: {
            default: "",
            description: "Vectorstore.status.condition.message: what was found, for a person.",
            type: "string",
          },
          reason: {
            default: "",
            description: "Vectorstore.status.condition.reason: one word, e.g. Bound or ImagePullBackOff.",
            type: "string",
          },
          status: {
            description:
              "Vectorstore.status.condition.status: True if it is met, False if it isn't, Unknown before it is checked.",
            enum: ["True", "False", "Unknown"],
            type: "string",
          },
          type: {
            description: "Vectorstore.status.condition.type: Credentials, Volume, Server or Index.",
            enum: ["Credentials", "Volume", "Server", "Index"],
            type: "string",
          },
        },
        required: ["type", "status"],
        title: "SAMVectorstoreCondition",
        type: "object",
      },
      SAMVectorstoreEmbeddings: {
        description: "Vectorstore.spec.embeddings: how documents and queries are turned into vectors.",
        properties: {
          batchSize: {
            default: 64,
            description: "Vectorstore.__init__.embeddings.batchSize: chunks per embeddings request and upsert.",
            maximum: 1000,
            minimum: 1,
            type: "integer",
          },
          chunkOverlap: {
            default: 200,
            description: "Vectorstore.__init__.embeddings.chunkOverlap: characters shared by consecutive chunks.",
            maximum: 2000,
            minimum: 0,
            type: "integer",
          },
          chunkSize: {
            default: 1000,
            description: "Vectorstore.__init__.embeddings.chunkSize: characters per chunk.",
            maximum: 8000,
            minimum: 100,
            type: "integer",
          },
          dimensions: {
            anyOf: [{ maximum: 20000, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "Vectorstore.__init__.embeddings.dimensions: ask the model for vectors of this size, if it supports it, e.g. text-embedding-3. It must equal index.dimension.",
          },
          model: {
            description: "Vectorstore.__init__.embeddings.model: the embeddings model, e.g. text-embedding-3-small.",
            minLength: 1,
            type: "string",
          },
          provider: {
            description:
              "Vectorstore.__init__.embeddings.provider: a Provider with an OpenAI-compatible embeddings API, e.g. openai.",
            minLength: 1,
            type: "string",
          },
        },
        required: ["provider", "model"],
        title: "SAMVectorstoreEmbeddings",
        type: "object",
      },
      SAMVectorstoreIndex: {
        description: "Vectorstore.spec.index: the index (Pinecone), or collection (Qdrant), of the database.",
        properties: {
          deletionProtection: {
            default: false,
            description: "Vectorstore.__init__.index.deletionProtection: refuse to destroy the database.",
            type: "boolean",
          },
          dimension: {
            description: "Vectorstore.__init__.index.dimension: of the embeddings model's vectors.",
            maximum: 20000,
            minimum: 1,
            type: "integer",
          },
          metric: {
            default: "cosine",
            description: "Vectorstore.__init__.index.metric: the distance metric.",
            enum: ["cosine", "euclidean", "dotproduct"],
            type: "string",
          },
          name: {
            anyOf: [{ maxLength: 45, type: "string" }, { type: "null" }],
            default: null,
            description:
              "Vectorstore.__init__.index.name: the index or collection's name, in lowercase letters, digits and hyphens. Defaults to the manifest's name, with the account number for a managed service.",
          },
        },
        required: ["dimension"],
        title: "SAMVectorstoreIndex",
        type: "object",
      },
      SAMVectorstoreMaintenance: {
        description: "Vectorstore.spec.maintenance: what Celery Beat does, besides checking its status.",
        properties: {
          snapshotIntervalHours: {
            default: 24,
            description: "Vectorstore.__init__.maintenance.snapshotIntervalHours: how often.",
            maximum: 720,
            minimum: 1,
            type: "integer",
          },
          snapshotRetention: {
            default: 7,
            description:
              "Vectorstore.__init__.maintenance.snapshotRetention: how many are kept. Older ones are deleted.",
            maximum: 100,
            minimum: 1,
            type: "integer",
          },
          snapshots: {
            default: true,
            description: "Vectorstore.__init__.maintenance.snapshots: take Qdrant snapshots, or Pinecone backups.",
            type: "boolean",
          },
        },
        title: "SAMVectorstoreMaintenance",
        type: "object",
      },
      SAMVectorstoreMetadata: {
        description: "Smarter API Vectorstore Manifest - Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMVectorstoreMetadata",
        type: "object",
      },
      SAMVectorstorePinecone: {
        description: "Vectorstore.spec.pinecone: where Pinecone runs a serverless index.",
        properties: {
          cloud: {
            default: "aws",
            description: "Vectorstore.__init__.pinecone.cloud",
            enum: ["aws", "gcp", "azure"],
            type: "string",
          },
          region: {
            default: "us-east-1",
            description: "Vectorstore.__init__.pinecone.region",
            minLength: 1,
            type: "string",
          },
        },
        title: "SAMVectorstorePinecone",
        type: "object",
      },
      SAMVectorstoreSelfHosted: {
        description: "Vectorstore.spec.selfHosted: the Qdrant server that Smarter runs on Kubernetes.",
        properties: {
          cpu: {
            default: "500m",
            description: "Vectorstore.__init__.selfHosted.cpu: requested, e.g. 500m.",
            type: "string",
          },
          image: {
            default: "qdrant/qdrant:v1.19.1",
            description: "Vectorstore.__init__.selfHosted.image: the Qdrant image.",
            type: "string",
          },
          memory: {
            default: "1Gi",
            description: "Vectorstore.__init__.selfHosted.memory: requested, e.g. 1Gi.",
            type: "string",
          },
          storage: {
            default: "10Gi",
            description: "Vectorstore.__init__.selfHosted.storage: the size of its volume, e.g. 10Gi.",
            type: "string",
          },
          storageClass: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Vectorstore.__init__.selfHosted.storageClass: of its volume. Defaults to the cluster's.",
          },
        },
        title: "SAMVectorstoreSelfHosted",
        type: "object",
      },
      SAMVectorstoreSpec: {
        description: "Smarter API Vectorstore Manifest Vectorstore.spec.",
        properties: {
          backend: {
            description: "Vectorstore.__init__.backend: qdrant or pinecone.",
            enum: ["qdrant", "pinecone"],
            type: "string",
          },
          connection: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Vectorstore.__init__.connection: managed only. The name of an ApiConnection with the service's URL and API key Secret, e.g. https://api.pinecone.io, or a Qdrant Cloud cluster's URL.",
          },
          embeddings: { $ref: "#/$defs/SAMVectorstoreEmbeddings", description: "Vectorstore.__init__.embeddings" },
          hosting: {
            default: "managed",
            description:
              "Vectorstore.__init__.hosting: self_hosted, run by Smarter on Kubernetes (qdrant only), or managed, a service reached through the ApiConnection in connection.",
            enum: ["self_hosted", "managed"],
            type: "string",
          },
          index: { $ref: "#/$defs/SAMVectorstoreIndex", description: "Vectorstore.__init__.index" },
          isActive: {
            default: true,
            description: "Vectorstore.__init__.isActive: whether it may be used.",
            type: "boolean",
          },
          maintenance: { $ref: "#/$defs/SAMVectorstoreMaintenance", description: "Vectorstore.__init__.maintenance" },
          pinecone: {
            anyOf: [{ $ref: "#/$defs/SAMVectorstorePinecone" }, { type: "null" }],
            default: null,
            description: "Vectorstore.__init__.pinecone: pinecone only.",
          },
          selfHosted: {
            anyOf: [{ $ref: "#/$defs/SAMVectorstoreSelfHosted" }, { type: "null" }],
            default: null,
            description: "Vectorstore.__init__.selfHosted: self_hosted only.",
          },
        },
        required: ["backend", "index", "embeddings"],
        title: "SAMVectorstoreSpec",
        type: "object",
      },
      SAMVectorstoreStatus: {
        description: "Smarter API Vectorstore Manifest - Status class.\n\nRead only.",
        properties: {
          accountNumber: {
            description: "Vectorstore.status.accountNumber: the owner's account. Read only.",
            type: "string",
          },
          apiKeySecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Vectorstore.status.apiKeySecret: the Secret with a self-hosted database's API key.",
          },
          attempt: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "Vectorstore.status.attempt: the number of checks that its last deploy has made.",
          },
          conditions: {
            description:
              "Vectorstore.status.conditions: what its database needs to be ready, as of its last deploy or check.",
            items: { $ref: "#/$defs/SAMVectorstoreCondition" },
            type: "array",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          deployedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "Vectorstore.status.deployedAt: when it was deployed. Read only.",
          },
          documentCount: {
            default: 0,
            description: "Vectorstore.status.documentCount: its documents.",
            type: "integer",
          },
          endpoint: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Vectorstore.status.endpoint: where it is reached.",
          },
          indexName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Vectorstore.status.indexName: the Pinecone index, or Qdrant collection.",
          },
          lastCheckedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "Vectorstore.status.lastCheckedAt: when its status was last checked. Read only.",
          },
          lastError: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Vectorstore.status.lastError: the last error of its last deploy, which may have been retried since.",
          },
          lastMaintenanceAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "Vectorstore.status.lastMaintenanceAt: when its maintenance last ran. Read only.",
          },
          lastSnapshotAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "Vectorstore.status.lastSnapshotAt: when its last snapshot was taken. Read only.",
          },
          maxAttempts: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "Vectorstore.status.maxAttempts: the checks that a deploy makes before it fails.",
          },
          message: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Vectorstore.status.message: what is happening, e.g. what a deploy waits for, or why it failed.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          nextRetryAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "Vectorstore.status.nextRetryAt: when a deploy in progress checks again.",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          snapshotCount: {
            default: 0,
            description: "Vectorstore.status.snapshotCount: its snapshots, or backups.",
            type: "integer",
          },
          username: { description: "Vectorstore.status.username: the owner. Read only.", type: "string" },
          vectorCount: {
            default: 0,
            description: "Vectorstore.status.vectorCount: as of lastCheckedAt.",
            type: "integer",
          },
          vectorstoreStatus: {
            description:
              "Vectorstore.status.vectorstoreStatus: pending, provisioning, ready, stopped, failed or deleting.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username", "vectorstoreStatus"],
        title: "SAMVectorstoreStatus",
        type: "object",
      },
    },
    description: "Smarter API Manifest - Vectorstore.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMVectorstoreMetadata",
        description: "Vectorstore.metadata[obj]: Required, the Vectorstore metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMVectorstoreSpec",
        description: "Vectorstore.spec[obj]: Required, the Vectorstore specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMVectorstoreStatus" }, { type: "null" }],
        default: null,
        description: "Vectorstore.status[obj]: Optional, Read-only. Stateful status information about the Vectorstore.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMVectorstore",
    type: "object",
  },
  WebsearchPlugin: {
    $defs: {
      SAMDependency: {
        description: "A resource that depends on the resource that a manifest describes.",
        properties: {
          kind: {
            description:
              "kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.",
            type: "string",
          },
          name: {
            description: "name[String]: The name of the resource that depends on this resource. Read only.",
            type: "string",
          },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "Smarter API Plugin Manifest - common Metadata class.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The description for this resource. Be brief. Keep it under 255 characters.",
          },
          name: { description: "The camelCase name of the manifest resource", type: "string" },
          pluginClass: {
            description:
              "The class of the plugin. one of: ['api', 'imagesearch', 'skill', 'sql', 'static', 'websearch']",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The semantic version of the manifest. Example: 0.1.0",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "Smarter API Plugin Manifest - Spec - Prompt class.",
        properties: {
          maxTokens: {
            default: 2048,
            description:
              "Plugin.spec.prompt.maxTokens[int]. Optional. The maxTokens of the Plugin. Defaults to 2048. The maximum number of tokens the LLM should generate in the prompt response. ",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "Plugin.spec.prompt.model[str] Optional. The model of the Plugin. Defaults to gpt-6-luna. Must be one of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol']",
            type: "string",
          },
          provider: {
            default: "openai",
            description:
              "Plugin.spec.prompt.provider[str]. Optional. The provider of the LLM. Defaults to openai. The provider is the vendor name for the LLM service that will be used to generate the prompt response.",
            type: "string",
          },
          systemRole: {
            description:
              "Plugin.spec.prompt.systemRole[str]. Required. The system role that the Plugin will use for the LLM text completion prompt. Be verbose and specific. Ensure that systemRole accurately conveys to the LLM how you want it to use the Plugin data that is returned. The maximum length is 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "Plugin.spec.prompt.temperature[float] Optional. The temperature of the Plugin. Defaults to 1.0. Should be between 0 and 1.0. The higher the temperature, the more creative the response. The lower the temperature, the more predictable the response.",
            maximum: 1,
            minimum: 0,
            type: "number",
          },
        },
        required: ["systemRole"],
        title: "SAMPluginCommonSpecPrompt",
        type: "object",
      },
      SAMPluginCommonSpecSelector: {
        description: "Smarter API Plugin Manifest - Spec - Selector class.",
        properties: {
          directive: {
            description:
              "Plugin.spec.selector.directive[str]: Required. the kind of selector directive to use for the Plugin. Must be one of: ['search_terms', 'always', 'llm']",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "Plugin.spec.selector.searchTerms[list]. Optional. The keyword search terms to use when the Plugin directive is 'search_terms'. Keywords are most effective when constrained to 1 or 2 words each and lists are limited to a few dozen items.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "Smarter API Plugin Manifest - Status class.",
        properties: {
          accountNumber: {
            description: "Plugin.status.account_number: The account owner of this Plugin. Read only.",
            type: "string",
          },
          created: {
            description: "The date in which this resource was created. Read only.",
            format: "date-time",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "The date in which this resource was most recently changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description:
              "recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.",
            type: "string",
          },
          username: {
            description: "Plugin.status.account_number: The Smarter user who created this Plugin. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
      SAMWebsearchPluginSpec: {
        description: "Smarter API Manifest - WebsearchPlugin.spec.",
        properties: {
          prompt: {
            $ref: "#/$defs/SAMPluginCommonSpecPrompt",
            description: "Plugin.spec.prompt[obj]: the LLM prompt engineering to apply to the Plugin",
          },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "Plugin.spec.selector[obj]: the selector logic to use for the Plugin",
          },
          websearchData: {
            $ref: "#/$defs/WebsearchData",
            description:
              "WebsearchPlugin.spec.websearchData[obj]: the web search and web fetch configuration of the WebsearchPlugin.",
          },
        },
        required: ["selector", "prompt", "websearchData"],
        title: "SAMWebsearchPluginSpec",
        type: "object",
      },
      WebsearchData: {
        description: "Smarter API - WebsearchPlugin.spec.websearchData.",
        properties: {
          allowedDomains: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "WebsearchPlugin.spec.allowedDomains[list]: if not empty, only these domains, and their subdomains, may be searched and read.",
          },
          blockedDomains: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "WebsearchPlugin.spec.blockedDomains[list]: these domains, and their subdomains, are never searched nor read.",
          },
          cacheTtl: {
            default: 3600,
            description:
              "WebsearchPlugin.spec.cacheTtl[int]: seconds to cache search results and web pages. 0 disables caching.",
            maximum: 86400,
            minimum: 0,
            type: "integer",
          },
          fetch: {
            anyOf: [{ $ref: "#/$defs/WebsearchFetch" }, { type: "null" }],
            default: null,
            description: "WebsearchPlugin.spec.fetch[obj]: enables reading web pages by URL.",
          },
          search: {
            anyOf: [{ $ref: "#/$defs/WebsearchSearch" }, { type: "null" }],
            default: null,
            description: "WebsearchPlugin.spec.search[obj]: enables web search. Requires a web search API key.",
          },
          timeout: {
            default: 15,
            description: "WebsearchPlugin.spec.timeout[int]: seconds to wait for each web request, 1 to 60.",
            maximum: 60,
            minimum: 1,
            type: "integer",
          },
        },
        title: "WebsearchData",
        type: "object",
      },
      WebsearchFetch: {
        description: "Smarter API - WebsearchPlugin.spec.websearchData.fetch: reading web pages by URL.",
        properties: {
          maxCharacters: {
            default: 20000,
            description:
              "WebsearchPlugin.spec.fetch.maxCharacters[int]: the maximum number of characters of a web page to return, 1000 to 100000. Longer pages are truncated.",
            maximum: 100000,
            minimum: 1000,
            type: "integer",
          },
          respectRobotsTxt: {
            default: true,
            description:
              "WebsearchPlugin.spec.fetch.respectRobotsTxt[bool]: whether to obey websites' robots.txt files.",
            type: "boolean",
          },
        },
        title: "WebsearchFetch",
        type: "object",
      },
      WebsearchSearch: {
        description: "Smarter API - WebsearchPlugin.spec.websearchData.search: web search, via a web search API.",
        properties: {
          apiKey: {
            description:
              "WebsearchPlugin.spec.search.apiKey[str]: the name of the Smarter Secret that contains the web search API's api key. The api key itself is never included in the manifest.",
            type: "string",
          },
          country: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "WebsearchPlugin.spec.search.country[str]: an ISO 3166-1 alpha-2 country code, e.g. us, to localize results.",
          },
          freshness: {
            anyOf: [{ enum: ["day", "week", "month", "year"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "WebsearchPlugin.spec.search.freshness[str]: by default, restrict results to those published within the last ['day', 'week', 'month', 'year']. The LLM can override this per search.",
          },
          language: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "WebsearchPlugin.spec.search.language[str]: an ISO 639-1 language code, e.g. en, to localize results.",
          },
          maxResults: {
            default: 5,
            description:
              "WebsearchPlugin.spec.search.maxResults[int]: the maximum number of results per search, 1 to 20.",
            maximum: 20,
            minimum: 1,
            type: "integer",
          },
          provider: {
            description: "WebsearchPlugin.spec.search.provider[str]: the web search API. One of: ['brave', 'tavily']",
            enum: ["brave", "tavily"],
            type: "string",
          },
          safeSearch: {
            default: "moderate",
            description:
              "WebsearchPlugin.spec.search.safeSearch[str]: adult content filtering. One of: ['off', 'moderate', 'strict']",
            enum: ["off", "moderate", "strict"],
            type: "string",
          },
        },
        required: ["provider", "apiKey"],
        title: "WebsearchSearch",
        type: "object",
      },
    },
    description: "Smarter API Manifest - WebsearchPlugin Model.",
    properties: {
      apiVersion: {
        description: "apiVersion[String]: Required. The API version of the AbstractSAMBase.",
        type: "string",
      },
      kind: { description: "kind[String]: Required. The kind of resource described by the manifest.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "Plugin.metadata[obj]: Required, the Plugin metadata.",
      },
      spec: {
        $ref: "#/$defs/SAMWebsearchPluginSpec",
        description: "WebsearchPlugin.spec[obj]: Required, the WebsearchPlugin specification.",
      },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "Plugin.status[obj]: Optional, Read-only. Stateful status information about the Plugin.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMWebsearchPlugin",
    type: "object",
  },
};
