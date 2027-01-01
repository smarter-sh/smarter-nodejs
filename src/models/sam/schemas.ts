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
        description:
          "The `metadata` of an Account manifest: the account's name and, optionally, its number.\n\n`name` identifies the account to every command, such as `smarter describe account acme`. Other manifests refer\nto the account by its number instead, for example in a User's `spec.accounts`.\n\nSet `accountNumber` when an organization applies the same manifests to several platforms, so that its accounts\nhave the same numbers on each of them. The number takes effect only when the manifest creates the account. If it\ndiffers from the number of the existing account, or belongs to another account, the manifest is refused.",
        properties: {
          accountNumber: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The 12-digit number of the Smarter Account, in the format '####-####-####'. Applying a manifest that creates the account gives it this number, so that an organization's accounts have the same numbers on every platform; omitted, a new account gets a random one. It never changes: a manifest whose number differs from its existing account's is refused.",
          },
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMAccountMetadata",
        type: "object",
      },
      SAMAccountSpec: {
        description:
          "The `spec` of an Account manifest, which contains only `config`, the account's settings.\n\nAn account's users are not part of its manifest. Each user has a User manifest, whose `spec.accounts` lists the\naccounts to which the user belongs.",
        properties: {
          config: {
            $ref: "#/$defs/SAMAccountSpecConfig",
            description: "The account's contact details, its place in the tree of accounts, and what it shares.",
          },
        },
        required: ["config"],
        title: "SAMAccountSpec",
        type: "object",
      },
      SAMAccountSpecConfig: {
        description:
          "The settings of an account: its contact details, its place in the tree of accounts, and what it shares.\n\nOnly `companyName` is required, which is the name of whatever the account stands for, such as `Acme Corp` or\n`Biology 101, Section 2`. `apply` copies every setting onto the account, so a value that the manifest omits is\nreplaced by its default.\n\n**Contact details**: the name, address and telephone number, and the `country`, `language`, `timezone` and\n`currency` that the account uses. The last four must be valid ISO 3166, BCP 47, IANA and ISO 4217 values.\n\n**The tree of accounts**\n\n- `parent`: the number of the account above this one, such as a department's company. Without it, the account is\n  directly under the Smarter account, which is the root of the tree.\n- `shareScope`: the number of this account, or of one above it. Every account from there down may read this\n  account's resources. Without it, the account shares nothing.\n- `useSharedResources`: whether this account, and every account under it, may use what accounts elsewhere in the\n  tree share. The Smarter account's resources are always available.\n\n**Courses**: `hasStudents` marks the account of a course, whose users are students. A student has at most one\nactive API key in the account, and receives it by email when an administrator adds them with `manage.py\ncreate_user`.",
        properties: {
          address1: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The street address of the organization.",
          },
          address2: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The second line of the street address, e.g. a suite or floor.",
          },
          city: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The city of the organization's address.",
          },
          companyName: {
            description: "The legal name of the organization, for invoices and correspondence.",
            type: "string",
          },
          country: {
            default: "US",
            description: "The two-letter ISO 3166 code of the organization's country. Defaults to US.",
            type: "string",
          },
          currency: {
            default: "USD",
            description: "The ISO 4217 code of the organization's currency. Defaults to USD.",
            type: "string",
          },
          hasStudents: {
            default: false,
            description:
              "Whether this Account is a course's, whose users are students. Each of them is emailed an API key when they are added, and has at most one active key. Omitted means no.",
            type: "boolean",
          },
          language: {
            default: "en-US",
            description: "The BCP 47 tag of the organization's language. Defaults to en-US.",
            type: "string",
          },
          parent: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The account number of the Account above this one in its organization, e.g. a department's company. Omitted means directly under the Smarter account, the root of the account tree.",
          },
          phoneNumber: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The organization's main telephone number.",
          },
          postalCode: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The postal code of the organization's address.",
          },
          shareScope: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The account number of this Account or one of its ancestors, whose whole subtree may read this account's resources, e.g. an IT department that shares its Secrets and Connections with its company. Omitted means that the account shares nothing.",
          },
          state: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The state or province of the organization's address.",
          },
          timezone: {
            default: "America/New_York",
            description: "The IANA name of the organization's time zone. Defaults to America/New_York.",
            type: "string",
          },
          useSharedResources: {
            default: true,
            description:
              "Whether this Account, and every one under it, may use what accounts outside its own subtree share. The Smarter account's resources, e.g. its Providers, are always shared. Omitted means yes.",
            type: "boolean",
          },
        },
        required: ["companyName"],
        title: "SAMAccountSpecConfig",
        type: "object",
      },
      SAMAccountStatus: {
        description:
          "What Smarter reports about an account: when it was created and changed, and who belongs to it.\n\n`smarter describe` returns it in the manifest of the account. It is read-only: a status in a manifest that is\napplied is ignored.\n\n**Fields**\n\n- `adminAccount`: the username of the account's administrator, the one with the lowest id if it has several. It is\n  null if the account has no administrator.\n- `recordLocator`: identifies the account in Smarter's reports and budgets.\n- `created` and `modified`: when the account was created, and when it last changed.\n- `dependencies`: the users who belong to the account.",
        properties: {
          adminAccount: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The username of the account's administrator. Read only.",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified"],
        title: "SAMAccountStatus",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
    },
    description:
      "The manifest of an account: a group of users who belong together, whatever the group is in the real world.\n\nAn account can stand for a company, a department, a class section, a research lab, or a client of a consultancy.\nUsers belong to it, own resources in it, and share budgets and reports within it. Accounts form a tree, for example\nwith a university above its departments, so a manifest for each of them describes the whole organization.\n\n`smarter apply` creates or changes the account that a manifest describes, and `smarter describe` returns the\nmanifest of an existing one. Only a superuser may do either. For example:\n\n```yaml\napiVersion: smarter.sh/v1\nkind: Account\nmetadata:\n  name: biology_101\n  description: Biology 101, Section 2\n  version: 1.0.0\nspec:\n  config:\n    companyName: Biology 101, Section 2\n    parent: \"1234-5678-9012\"\n    hasStudents: true\n```\n\n**Fields**\n\n- `metadata`: the account's name and, optionally, its number.\n- `spec`: its contact details, its place in the tree, and what it shares.\n- `status`: what Smarter reports about it, such as when it was created. It is read-only, and ignored in a manifest\n  that is applied.\n\nThe users of the account are not in its manifest: each has a User manifest, which lists the accounts to which the\nperson belongs. A manifest can't delete an account, because the kind has no `delete` command.",
    externalDocs: {
      description: "The documentation of Account.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-account.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMAccountMetadata",
        description: "The name, description, version, tags and annotations of the Account.",
      },
      spec: { $ref: "#/$defs/SAMAccountSpec", description: "The settings of the Account." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMAccountStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Account. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMAccount",
    type: "object",
  },
  ApiConnection: {
    $defs: {
      ApiConnection: {
        description: "The address of a web API, and the credential, timeout and proxy with which Smarter calls it.",
        properties: {
          apiKey: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Secret that holds the API key, if the API requires one.",
          },
          authMethod: {
            default: "none",
            description: "How Smarter authenticates to the API. One of: ['none', 'basic', 'token', 'oauth'].",
            type: "string",
          },
          baseUrl: { description: "The root domain of the API. Example: 'https://api.example.com'.", type: "string" },
          proxyHost: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The hostname of the network proxy through which requests are sent.",
          },
          proxyPassword: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Secret that holds the password for the network proxy.",
          },
          proxyPort: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The port of the network proxy.",
          },
          proxyProtocol: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The protocol of the network proxy: http or https.",
          },
          proxyUsername: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The username for the network proxy.",
          },
          timeout: {
            default: 30,
            description: "The number of seconds to wait for a response. Defaults to 30.",
            minimum: 1,
            type: "integer",
          },
        },
        required: ["baseUrl"],
        title: "ApiConnection",
        type: "object",
      },
      SAMApiConnectionSpec: {
        description: "The `spec` of an ApiConnection manifest, which holds the `connection` settings.",
        properties: {
          connection: {
            $ref: "#/$defs/ApiConnection",
            description: "The address of the API, and the credential, timeout and proxy with which to call it.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["connection"],
        title: "SAMApiConnectionSpec",
        type: "object",
      },
      SAMConnectionCommonMetadata: {
        description:
          "The `metadata` of a connection.\n\nAn ApiPlugin or SqlPlugin names the connection in its `spec.connection`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMConnectionCommonMetadata",
        type: "object",
      },
      SAMConnectionCommonStatus: {
        description: "The owner of a connection, as `smarter describe` reports it.",
        properties: {
          account_number: { description: "The account number of the Connection's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Connection's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "account_number", "username"],
        title: "SAMConnectionCommonStatus",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
    },
    description:
      "The manifest of an ApiConnection: how to reach a web API, with which credential, and through which proxy.",
    externalDocs: {
      description: "The documentation of ApiConnection.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-connection.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMConnectionCommonMetadata",
        description: "The name, description, version, tags and annotations of the Connection.",
      },
      spec: { $ref: "#/$defs/SAMApiConnectionSpec", description: "The settings of the ApiConnection." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMConnectionCommonStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Connection. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMApiConnection",
    type: "object",
  },
  ApiPlugin: {
    $defs: {
      ApiData: {
        description: "The HTTP request that an ApiPlugin sends, and the parameters that the LLM supplies for it.",
        properties: {
          body: {
            anyOf: [{ additionalProperties: true, type: "object" }, { items: {}, type: "array" }, { type: "null" }],
            default: null,
            description: "The JSON body of the request, if it has one.",
          },
          endpoint: {
            description:
              "The endpoint path for the API. Example: '/v1/weather'. {name} stands for the value of a parameter. Here, and in the values of urlParams, headers and body, {smarter_user_id} stands for the id of the chat's signed-in user, which Smarter supplies. A plugin that uses it is offered to the LLM only in authenticated sessions.",
            maxLength: 255,
            type: "string",
          },
          headers: {
            anyOf: [{ items: { $ref: "#/$defs/RequestHeader" }, type: "array" }, { type: "null" }],
            default: null,
            description: "The HTTP headers of the request. Example: [{'name': 'Accept', 'value': 'application/json'}].",
          },
          limit: {
            anyOf: [{ exclusiveMinimum: 1, type: "integer" }, { type: "null" }],
            default: 100,
            description: "The largest number of records to return to the LLM. Defaults to 100.",
          },
          method: {
            default: "GET",
            description: "The HTTP method of the request. Defaults to GET.",
            maxLength: 10,
            type: "string",
          },
          parameters: {
            description:
              "The values that the LLM passes to the API, at least one: each one's name, data type and description. Example: [{'name': 'city', 'type': 'string', 'description': 'City name', 'required': true}]",
            items: { $ref: "#/$defs/Parameter" },
            minItems: 1,
            type: "array",
          },
          testValues: {
            anyOf: [{ items: { $ref: "#/$defs/TestValue" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The value that each parameter takes in a test. Example: [{'name': 'city', 'value': 'San Francisco'}].",
          },
          urlParams: {
            anyOf: [{ items: { $ref: "#/$defs/UrlParam" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The parameters of the request's query string. Example: [{'key': 'units', 'value': 'metric'}].",
          },
        },
        required: ["endpoint", "parameters"],
        title: "ApiData",
        type: "object",
      },
      Parameter: {
        description:
          "A parameter of a tool, which the LLM supplies when it calls the tool.\n\nThis structure is\nintended to match that which is used in the OpenAPI\nfunction calling specification.\nIt is used to define the parameters that a plugin can accept,\nand also for creating the function calling prompt api.",
        properties: {
          default: { default: null, description: "The value that is used when the LLM supplies none." },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "What the parameter means. The LLM reads it to decide which value to pass.",
          },
          enum: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description: "The only values that the parameter accepts. Example: ['Celsius', 'Fahrenheit'].",
          },
          name: { description: "The name of the parameter, e.g. city.", type: "string" },
          required: {
            default: false,
            description: "Whether the LLM must supply a value. Defaults to false.",
            type: "boolean",
          },
          type: {
            $ref: "#/$defs/ParameterType",
            description:
              "The JSON Schema data type of the parameter: string, number, integer, boolean, object, array or null.",
          },
        },
        required: ["name", "type"],
        title: "Parameter",
        type: "object",
      },
      ParameterType: {
        description: "The JSON Schema data types that a parameter can have.",
        enum: ["string", "number", "integer", "boolean", "object", "array", "null"],
        title: "ParameterType",
        type: "string",
      },
      RequestHeader: {
        description: "One HTTP header of a request, such as `Accept: application/json`.",
        properties: {
          name: { description: "The name of the header, e.g. Accept.", type: "string" },
          value: {
            anyOf: [{ type: "string" }, { type: "integer" }, { type: "number" }, { type: "boolean" }],
            description: "The value of the header, e.g. application/json.",
          },
        },
        required: ["name", "value"],
        title: "RequestHeader",
        type: "object",
      },
      SAMApiPluginSpec: {
        description: "The `spec` of an ApiPlugin manifest: the ApiConnection to use, and the request to send.",
        properties: {
          apiData: {
            $ref: "#/$defs/ApiData",
            description: "The request to send, and the parameters that the LLM supplies for it.",
          },
          connection: {
            description: "The name of the ApiConnection through which the request is sent.",
            type: "string",
          },
          prompt: { $ref: "#/$defs/SAMPluginCommonSpecPrompt" },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "When the plugin's tool is offered to the LLM.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["selector", "prompt", "connection", "apiData"],
        title: "SAMApiPluginSpec",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "The `metadata` of a plugin.\n\nAn LLMClient lists the plugin by `name` in its `spec.plugins`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          pluginClass: {
            description:
              "The class of the plugin. One of: ['static', 'api', 'skill', 'sql', 'websearch', 'imagesearch', 'filelibrary'].",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "The LLM, and the settings, with which a prompt that uses the plugin is answered.",
        properties: {
          maxTokens: {
            default: 2048,
            description: "The largest number of tokens in the LLM's answer. Defaults to 2048.",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "The model that answers the prompt. Defaults to gpt-6-luna. One of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol'].",
            type: "string",
          },
          provider: {
            default: "openai",
            description: "The name of the Provider whose LLM answers the prompt, e.g. openai. Defaults to openai.",
            type: "string",
          },
          systemRole: {
            description:
              "The instructions that tell the LLM how to use the data that the plugin returns. Specific instructions give better answers. At most 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "How much the LLM's answers vary, from 0, the most predictable, to 1, the most creative. Defaults to 1.0.",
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
        description:
          "When a plugin's tool is offered to the LLM: always, or only for prompts that contain a search term.",
        properties: {
          directive: {
            description: "When the plugin's tool is offered to the LLM. One of: ['search_terms', 'always'].",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The words that offer the tool to the LLM when one of them is in the prompt. Only with the directive search_terms. Terms of one or two words work best, in a list of a few dozen at most.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "The owner of a plugin, as `smarter describe` reports it.",
        properties: {
          accountNumber: { description: "The account number of the Plugin's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Plugin's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
      TestValue: {
        description: "The value that a parameter takes when the query or request is tested.",
        properties: {
          name: { description: "The name of the parameter.", type: "string" },
          value: { description: "The value that the parameter takes in a test." },
        },
        required: ["name", "value"],
        title: "TestValue",
        type: "object",
      },
      UrlParam: {
        description: "One parameter of a request's query string, such as `units=metric`.",
        properties: {
          key: { description: "The name of the parameter, e.g. units.", type: "string" },
          value: {
            anyOf: [{ type: "string" }, { type: "integer" }, { type: "number" }, { type: "boolean" }],
            description: "The value of the parameter, e.g. metric.",
          },
        },
        required: ["key", "value"],
        title: "UrlParam",
        type: "object",
      },
    },
    description: "The manifest of an ApiPlugin: a tool with which an LLM calls a web API.",
    externalDocs: {
      description: "The documentation of ApiPlugin.",
      url: "https://docs.smarter.sh/smarter-resources/llmtool/plugin/api.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "The name, description, version, tags and annotations of the Plugin.",
      },
      spec: { $ref: "#/$defs/SAMApiPluginSpec", description: "The settings of the ApiPlugin." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Plugin. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMApiPlugin",
    type: "object",
  },
  AuthToken: {
    $defs: {
      SAMAuthTokenMetadata: {
        description:
          "The `metadata` of an API key's manifest: its name, and what the key is for.\n\nA good name says which program has the key, such as `website_chat` or `nightly_backup`, because the token itself\ncan't be shown again. Together with the owner's username, the name identifies the key: applying a manifest with a\nname that the owner already uses changes that key, and applying one with a new name creates another.\n\n**Fields**\n\n- `name`: in snake case.\n- `description`: what the key is for.\n- `version`: the author's own version of the manifest, e.g. `1.0.0`.\n- `tags` and `annotations`: for organizing keys, for example by team or client.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMAuthTokenMetadata",
        type: "object",
      },
      SAMAuthTokenSpec: {
        description:
          "The `spec` of an API key's manifest: how the author wants the key to be set up.\n\nIt has one section, `config`, with the key's owner, whether the key is active, and the networks from which it may\nbe used. `smarter apply` changes the key to match it, and `smarter describe` returns the key's current settings\nin the same form.\n\nA key can't be shared, so its spec has no `sharing` field. Everyone who needs access to Smarter has a key of their\nown.",
        properties: {
          config: {
            $ref: "#/$defs/SAMAuthTokenSpecConfig",
            description: "The owner of the API key, whether it works, and the networks from which it can be used.",
          },
        },
        required: ["config"],
        title: "SAMAuthTokenSpec",
        type: "object",
      },
      SAMAuthTokenSpecConfig: {
        description:
          "The settings of an API key: who owns it, whether it works, and from which networks.\n\nThe key acts as its owner, with the owner's permissions. Users can manage their own keys, and an account's\nadministrator can also manage those of the account's other users.\n\n**Fields**\n\n- `username`: the owner's Smarter username.\n- `isActive`: whether requests with the key are accepted. The default is false, so a manifest that omits it\n  creates a key that doesn't work yet, or turns an existing one off. In an account for students, activating a key\n  deletes the student's other keys in that account.\n- `allowedNetworks`: the networks from which the key may be used, such as `203.0.113.0/24`. A single address is\n  accepted, and becomes a network of one address. If the list is empty or omitted, the key may be used from\n  anywhere.",
        properties: {
          allowedNetworks: {
            description:
              "The networks, as CIDR ranges such as 203.0.113.0/24 or 2001:db8::/32, that the key may be used from. A request from any other address is refused with 403. Empty for anywhere.",
            examples: [["203.0.113.0/24", "2001:db8::/32"]],
            items: { type: "string" },
            type: "array",
          },
          isActive: {
            default: false,
            description: "Whether the API key works. A request with an inactive key is refused.",
            type: "boolean",
          },
          username: {
            description: "The username of the key's owner. The key acts with the owner's permissions.",
            type: "string",
          },
        },
        required: ["username"],
        title: "SAMAuthTokenSpecConfig",
        type: "object",
      },
      SAMAuthTokenStatus: {
        description:
          "What Smarter reports about an API key: when it was created, changed and last used.\n\n`smarter describe` returns it in the manifest of the key. It is read-only: a status in a manifest that is applied\nis ignored.\n\n**Fields**\n\n- `lastUsedAt`: when the key last authenticated a request, to within a minute, or null if it never did. A key that\n  wasn't used for months can probably be deleted.\n- `recordLocator`: identifies the key in Smarter's reports, budgets and journal. It contains the key's public id,\n  not its token.\n- `created` and `modified`: when the key was created, and when it last changed.\n- `dependencies`: the LLMClients that list the key, which must be changed or deleted before the key can be.",
        properties: {
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          lastUsedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the API key was last used. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified"],
        title: "SAMAuthTokenStatus",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
    },
    description:
      "The manifest of an API key, with which a program calls Smarter as the user who owns the key.\n\n`smarter apply` creates or changes the key that a manifest describes, and `smarter describe` returns the\nmanifest of an existing key. For example, the following key works only from the network of a company's web servers:\n\n```yaml\napiVersion: smarter.sh/v1\nkind: AuthToken\nmetadata:\n  name: website_chat\n  description: The chat window of www.example.com\n  version: 1.0.0\nspec:\n  config:\n    username: jdoe\n    isActive: true\n    allowedNetworks:\n      - 203.0.113.0/24\n```\n\n**The token is not in the manifest**\n\nThe token is the secret that the program sends. Neither `smarter apply` nor `smarter describe` returns it, and\nSmarter can't show it later. To get a key whose token you can use, issue it in the web console, which displays the\ntoken once. You can then manage the key with a manifest of the same name.\n\n**Fields**\n\n- `metadata`: the key's name, and what it is for.\n- `spec`: the key's owner, whether it is active, and from where it may be used.\n- `status`: when the key was created, changed and last used. It is read-only, and absent from a manifest that is\n  applied.",
    externalDocs: {
      description: "The documentation of AuthToken.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-authtoken.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMAuthTokenMetadata",
        description: "The name, description, version, tags and annotations of the AuthToken.",
      },
      spec: { $ref: "#/$defs/SAMAuthTokenSpec", description: "The settings of the AuthToken." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMAuthTokenStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the AuthToken. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMAuthToken",
    type: "object",
  },
  Budget: {
    $defs: {
      SAMBudgetMetadata: {
        description:
          "The `metadata` of a Budget manifest: the budget's name, description, version, tags and annotations.\n\nA budget has no owner, so its `name` is unique on the whole platform, not only within an account. Applying a\nmanifest with the name of an existing budget changes that budget. Annotations appear in `get` and `describe`,\nand `get` can filter by them.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMBudgetMetadata",
        type: "object",
      },
      SAMBudgetSpec: {
        description:
          "The `spec` of a Budget manifest: the limits in `config`, and the resources to which they apply.\n\n`resources` is the complete list. `apply` attaches the budget to each resource in it, and detaches the budget\nfrom every other, which also unblocks those resources. A budget without resources is valid, and limits nothing until\nsome are added.",
        properties: {
          config: {
            $ref: "#/$defs/SAMBudgetSpecConfig",
            description: "How much may be spent, in what time, and what happens when a limit is reached.",
          },
          resources: {
            description:
              "The resources that the Budget is enforced on. Resources that are removed from the list are detached.",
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
        description:
          "The terms of a budget: how much may be spent, in what time, and what happens when a limit is reached.\n\nAn allowance of $10 a month has a limit per billing period (`periodicLimit`). A project with a fixed price has a\nlimit in total (`absoluteLimit`). A budget can have both, for example $10 a month and no more than $100\naltogether. The limits apply separately to each resource in `spec.resources`, and a limit of 0 means that there is\nnone.\n\n**Fields**\n\n- `unit`: `cost` for limits in USD, or `tokens` for limits in LLM tokens.\n- `period`: the billing period, `hour`, `day`, `week` or `month`. Weeks begin on Monday.\n- `duration`: the number of billing periods, counted from when the budget is attached, after which it no longer\n  applies.\n- `action`: `block` refuses further charges to the resource at a limit, and `warn` only reports it.\n- `warningThreshold`: the percentage of a limit at which Smarter sends a warning, once per billing period.\n- `message`: the text that a person reads when the budget blocks their request. Without one, they read a\n  description of the limit that was reached.",
        properties: {
          absoluteLimit: {
            anyOf: [{ minimum: 0, type: "number" }, { type: "string" }],
            default: "0",
            description:
              "The most that may be spent in total, from when the budget is attached, in USD to the cent, or in tokens. 0 means no limit.",
          },
          action: {
            default: "block",
            description:
              "What happens when a limit is reached: block refuses further charges, and warn only sends a warning.",
            enum: ["block", "warn"],
            type: "string",
          },
          duration: {
            default: 0,
            description:
              "The billing periods, from when the budget is attached, after which it no longer applies. 0 means never.",
            minimum: 0,
            type: "integer",
          },
          message: {
            anyOf: [{ maxLength: 1000, type: "string" }, { type: "null" }],
            default: null,
            description:
              "What people are told when the budget blocks their request. Defaults to a description of the limit that was reached.",
          },
          period: {
            default: "month",
            description: "The length of a billing period, in which periodicLimit applies and duration is counted.",
            enum: ["hour", "day", "week", "month"],
            type: "string",
          },
          periodicLimit: {
            anyOf: [{ minimum: 0, type: "number" }, { type: "string" }],
            default: "0",
            description:
              "The most that may be spent in a billing period, in USD to the cent, or in tokens. 0 means no limit.",
          },
          unit: {
            default: "cost",
            description: "The unit of the limits: US dollars, or tokens.",
            enum: ["cost", "tokens"],
            type: "string",
          },
          warningThreshold: {
            default: 80,
            description: "The percentage of a limit at which a warning is sent. 0 means never.",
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
          "One entry of a Budget manifest's `spec.resources`: a resource on which the budget is enforced.\n\nAn entry identifies the resource in one of two ways, never both:\n\n- **By kind and name**, with an optional `accountNumber`, which defaults to the account of whoever applies the\n  manifest. The `name` of an Account is its account number, and that of a User is the username.\n- **By** `recordLocator`, such as `llmclient-rc2x`, which identifies any resource.\n\nA User entry limits what the person spends in that one account. `apply` fails if the resource does not exist.",
        properties: {
          accountNumber: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The account that the resource belongs to. Defaults to your own.",
          },
          kind: {
            anyOf: [
              {
                enum: [
                  "Account",
                  "User",
                  "AuthToken",
                  "SmarterAuthToken",
                  "ApiConnection",
                  "SqlConnection",
                  "StaticPlugin",
                  "ApiPlugin",
                  "SkillPlugin",
                  "SqlPlugin",
                  "WebsearchPlugin",
                  "ImageSearchPlugin",
                  "FileLibraryPlugin",
                  "Plugin",
                  "LLMClient",
                  "LLMHost",
                  "LLMHostCompute",
                  "MCPClient",
                  "Orchestrator",
                  "Provider",
                  "Proxy",
                  "Vectorsearch",
                ],
                type: "string",
              },
              { type: "null" },
            ],
            default: null,
            description: "The kind of the resource, e.g. LLMClient.",
          },
          name: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The resource's name. For an Account, its account number; for a User, the username.",
          },
          recordLocator: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Any resource's record locator, e.g. llmclient-rc2x, in place of kind and name.",
          },
        },
        title: "SAMBudgetSpecResource",
        type: "object",
      },
      SAMBudgetStatus: {
        description:
          "The `status` of a Budget manifest: the budget compared with the actual spending of each of its resources.\n\n`describe` returns it for an existing budget, and `apply` ignores it. `resources` contains only the resources\nwhose budgets the user may see, so two users can receive different lists for the same budget. A superuser receives\nall of them.",
        properties: {
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          resources: {
            description: "The budget versus the actual spending of each resource. Read only.",
            items: { $ref: "#/$defs/SAMBudgetStatusResource" },
            type: "array",
          },
        },
        required: ["recordLocator", "created", "modified"],
        title: "SAMBudgetStatus",
        type: "object",
      },
      SAMBudgetStatusResource: {
        description:
          "What one resource has spent against a budget, and whether the budget blocks it now.\n\n`describe` returns one for each resource to which the budget is attached and that the user may see. The amounts\nare in the budget's `unit`, USD or tokens, and are measured when the command runs.\n\n**Fields**\n\n- `startDate`: when the budget was attached. Earlier spending does not count.\n- `periodicActual` and `periodicPercent`: the spending in the current billing period, and its percentage of\n  `periodicLimit`. The percentage is null if there is no such limit.\n- `absoluteActual` and `absolutePercent`: the same for all spending since `startDate`, against\n  `absoluteLimit`.\n- `expiresAt`: when the budget ceases to apply, or null if it has no `duration`.\n- `isLocked` and `lockReason`: whether the budget refuses further charges to the resource, and which limit was\n  reached.",
        properties: {
          absoluteActual: {
            anyOf: [{ type: "number" }, { type: "string" }],
            description: "What the resource has spent since startDate.",
          },
          absolutePercent: {
            anyOf: [{ type: "number" }, { type: "null" }],
            default: null,
            description: "absoluteActual as a percentage of absoluteLimit.",
          },
          expiresAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the budget stops applying to the resource.",
          },
          isActive: { description: "Whether the budget is enforced on the resource.", type: "boolean" },
          isLocked: { description: "Whether the budget blocks further charges by the resource.", type: "boolean" },
          lockReason: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The limit that was reached, if the resource is blocked.",
          },
          periodicActual: {
            anyOf: [{ type: "number" }, { type: "string" }],
            description: "What the resource has spent in the current billing period.",
          },
          periodicPercent: {
            anyOf: [{ type: "number" }, { type: "null" }],
            default: null,
            description: "periodicActual as a percentage of periodicLimit.",
          },
          recordLocator: { description: "The record locator of the resource, e.g. llmclient-rc2x.", type: "string" },
          startDate: {
            description: "When the budget was attached to the resource.",
            format: "date-time",
            type: "string",
          },
        },
        required: ["recordLocator", "isActive", "startDate", "periodicActual", "absoluteActual", "isLocked"],
        title: "SAMBudgetStatusResource",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
    },
    description:
      "The manifest of a budget: how much may be spent, over what time, and by whom.\n\nA budget might be an allowance of $10 a month for each student of a course, a limit of $10,000 for a client's\nproject, or a rate limit of 50,000 tokens an hour for an application. It is a policy, not a pot of money: each\nperson or resource to which it applies has the whole limit to itself.\n\n`smarter apply` creates or changes the budget that a manifest describes, which only a superuser may do. `smarter\ndescribe` returns its manifest, with what has been spent so far. For example:\n\n```yaml\napiVersion: smarter.sh/v1\nkind: Budget\nmetadata:\n  name: biology_101_allowance\n  description: Each student may spend $10 a month.\n  version: 1.0.0\nspec:\n  config:\n    unit: cost\n    period: month\n    periodicLimit: 10.00\n    action: block\n  resources:\n    - kind: User\n      name: student1\n```\n\n**Fields**\n\n- `metadata`: the budget's name, which is unique on the platform, and what the budget is for.\n- `spec`: the limits, in `config`, and the people and resources to which they apply, in `resources`.\n- `status`: what each of the resources has spent, and whether the budget blocks it now. It is read-only, and\n  ignored in a manifest that is applied.\n\nA user who isn't a superuser can describe only a budget that applies to them, or to something whose budgets they may\nsee.",
    externalDocs: {
      description: "The documentation of Budget.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-budget.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMBudgetMetadata",
        description: "The name, description, version, tags and annotations of the Budget.",
      },
      spec: { $ref: "#/$defs/SAMBudgetSpec", description: "The settings of the Budget." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMBudgetStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Budget. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMBudget",
    type: "object",
  },
  Catalog: {
    $defs: {
      JsonValue: {},
      SAMCatalogMetadata: {
        description: "The `metadata` of a Catalog.\n\nAn Interview names the catalog in its `spec.order.catalog`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMCatalogMetadata",
        type: "object",
      },
      SAMCatalogSpec: {
        description:
          "The `spec` of a Catalog manifest: the currency, and the menu, or the source from which it is loaded.",
        properties: {
          categories: {
            description: "The sections of the menu, in the order in which they are shown.",
            items: { $ref: "#/$defs/SAMCatalogSpecCategory" },
            maxItems: 100,
            type: "array",
          },
          currency: {
            default: "USD",
            description: "The ISO 4217 code of the prices' currency, e.g. EUR. Defaults to USD.",
            pattern: "^[A-Z]{3}$",
            type: "string",
          },
          items: {
            description: "What can be ordered, 1 to 1000 items. Required, unless the Catalog has a source.",
            items: { $ref: "#/$defs/SAMCatalogSpecItem" },
            maxItems: 1000,
            type: "array",
          },
          modifierGroups: {
            description: "The choices that change an item, such as Size or Toppings.",
            items: { $ref: "#/$defs/SAMCatalogSpecModifierGroup" },
            maxItems: 200,
            type: "array",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
          source: {
            anyOf: [{ $ref: "#/$defs/SAMCatalogSpecSource" }, { type: "null" }],
            default: null,
            description:
              "Where Smarter loads the categories, modifier groups and items from, instead of the manifest. Optional.",
          },
        },
        title: "SAMCatalogSpec",
        type: "object",
      },
      SAMCatalogSpecCategory: {
        description: "A section of the menu, such as Pizzas.",
        properties: {
          description: {
            anyOf: [{ maxLength: 1000, type: "string" }, { type: "null" }],
            default: null,
            description: "A short description of the category.",
          },
          id: {
            description: "The id of the category, to which items refer.",
            pattern: "^[a-z0-9][-_a-z0-9]{0,49}$",
            type: "string",
          },
          name: { description: "The name of the category, e.g. Pizzas.", maxLength: 100, minLength: 1, type: "string" },
        },
        required: ["id", "name"],
        title: "SAMCatalogSpecCategory",
        type: "object",
      },
      SAMCatalogSpecItem: {
        description: "An item that a customer can order, such as a Margherita.",
        properties: {
          available: {
            default: true,
            description: "Whether a customer can order the item today. Defaults to true.",
            type: "boolean",
          },
          category: {
            anyOf: [{ pattern: "^[a-z0-9][-_a-z0-9]{0,49}$", type: "string" }, { type: "null" }],
            default: null,
            description: "The id of the category that contains the item.",
          },
          description: {
            anyOf: [{ maxLength: 1000, type: "string" }, { type: "null" }],
            default: null,
            description: "A description of the item, which the LLM can read to the customer.",
          },
          id: {
            description: "The id of the item, to which the lines of an order refer.",
            pattern: "^[a-z0-9][-_a-z0-9]{0,49}$",
            type: "string",
          },
          maxQuantity: {
            default: 20,
            description:
              "The largest quantity of the item, with the same choices, in one line of an order. Defaults to 20.",
            maximum: 99,
            minimum: 1,
            type: "integer",
          },
          modifierGroups: {
            description: "The ids of the modifier groups that apply to the item.",
            items: { pattern: "^[a-z0-9][-_a-z0-9]{0,49}$", type: "string" },
            maxItems: 200,
            type: "array",
          },
          name: { description: "The name of the item, e.g. Margherita.", maxLength: 100, minLength: 1, type: "string" },
          price: {
            anyOf: [{ minimum: 0, type: "number" }, { type: "string" }],
            description:
              "The price of one item, before its modifiers. A modifier group whose pricing is replace sets the price instead.",
          },
          removable: {
            description: "The ingredients that a customer can have left out.",
            items: { maxLength: 100, minLength: 1, type: "string" },
            maxItems: 30,
            type: "array",
          },
          tags: {
            description: "Words that describe the item, e.g. vegetarian or spicy.",
            items: { maxLength: 100, minLength: 1, type: "string" },
            maxItems: 20,
            type: "array",
          },
        },
        required: ["id", "name", "price"],
        title: "SAMCatalogSpecItem",
        type: "object",
      },
      SAMCatalogSpecModifierGroup: {
        description:
          "A choice that changes an item, such as Size or Toppings.\n\nItems name the groups that apply to them, so that one group serves many items.",
        properties: {
          description: {
            anyOf: [{ maxLength: 1000, type: "string" }, { type: "null" }],
            default: null,
            description: "The question that the group asks the customer.",
          },
          id: {
            description: "The id of the group, to which items refer.",
            pattern: "^[a-z0-9][-_a-z0-9]{0,49}$",
            type: "string",
          },
          max: {
            default: 1,
            description: "The largest number of options that a customer can choose. Defaults to 1.",
            maximum: 50,
            minimum: 1,
            type: "integer",
          },
          min: {
            default: 0,
            description: "The smallest number of options that a customer must choose. Defaults to 0.",
            maximum: 50,
            minimum: 0,
            type: "integer",
          },
          name: { description: "The name of the group, e.g. Size.", maxLength: 100, minLength: 1, type: "string" },
          options: {
            description: "The options of the group, from 1 to 50.",
            items: { $ref: "#/$defs/SAMCatalogSpecModifierOption" },
            maxItems: 50,
            minItems: 1,
            type: "array",
          },
          pricing: {
            default: "add",
            description:
              "How an option's price changes the item's: add adds it, and replace makes it the item's price, e.g. a size. One of: ['add', 'replace']. Defaults to add.",
            enum: ["add", "replace"],
            type: "string",
          },
        },
        required: ["id", "name", "options"],
        title: "SAMCatalogSpecModifierGroup",
        type: "object",
      },
      SAMCatalogSpecModifierOption: {
        description: "One option of a modifier group, such as Large or Mushrooms.",
        properties: {
          available: {
            default: true,
            description: "Whether a customer can choose the option today. Defaults to true.",
            type: "boolean",
          },
          id: {
            description: "The id of the option, unique in its group.",
            pattern: "^[a-z0-9][-_a-z0-9]{0,49}$",
            type: "string",
          },
          name: { description: "The name of the option, e.g. Large.", maxLength: 100, minLength: 1, type: "string" },
          price: {
            anyOf: [{ minimum: 0, type: "number" }, { type: "string" }],
            default: "0",
            description:
              "What it adds to the item's price, or, in a group whose pricing is replace, the item's price. Defaults to 0.",
          },
        },
        required: ["id", "name"],
        title: "SAMCatalogSpecModifierOption",
        type: "object",
      },
      SAMCatalogSpecSource: {
        description:
          "Where Smarter loads a Catalog's contents from, and how often: a url, a Plugin, or a tool of an MCPClient.\n\nExactly one of `url`, `plugin` and `mcpClient` is set. A Plugin and an MCPClient are found by name, as an\nLLMClient finds them ([ADR-043](https://docs.smarter.sh/adr/043-name-resolution.html)), in the scopes of the Catalog's owner.",
        properties: {
          arguments: {
            additionalProperties: { $ref: "#/$defs/JsonValue" },
            description: "The arguments of the Plugin's or the tool's call. Not with url. Optional.",
            type: "object",
          },
          mcpClient: {
            anyOf: [{ maxLength: 100, minLength: 1, type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of an MCPClient, one of whose tools returns the Catalog's contents. Requires tool. Optional.",
          },
          plugin: {
            anyOf: [{ maxLength: 100, minLength: 1, type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of a Plugin, e.g. a SqlPlugin or an ApiPlugin, whose result is the Catalog's contents. Optional.",
          },
          refreshMinutes: {
            default: 60,
            description: "How often the Catalog is loaded again, 5 to 10080 minutes. Defaults to 60.",
            maximum: 10080,
            minimum: 5,
            type: "integer",
          },
          tool: {
            anyOf: [{ maxLength: 100, minLength: 1, type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the MCPClient's tool. Only with mcpClient.",
          },
          url: {
            anyOf: [{ maxLength: 2000, pattern: "^https://", type: "string" }, { type: "null" }],
            default: null,
            description:
              "An https url that returns the Catalog's contents, as JSON or YAML, in the manifest's own schema. Optional.",
          },
        },
        title: "SAMCatalogSpecSource",
        type: "object",
      },
      SAMCatalogStatus: {
        description:
          "The owner of a Catalog, and the result of the last load of its contents.\n\nRead only. The Interviews that take their orders from the Catalog are reported in `dependencies`.",
        properties: {
          accountNumber: { description: "The account number of the Catalog's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          load: {
            anyOf: [{ $ref: "#/$defs/SAMCatalogStatusLoad" }, { type: "null" }],
            default: null,
            description:
              "What the loads of the contents from the Catalog's source did, or empty for a Catalog without a source. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Catalog's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMCatalogStatus",
        type: "object",
      },
      SAMCatalogStatusLoad: {
        description: "What the loads of a Catalog's contents from its source did.\n\nRead only.",
        properties: {
          error: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Why the last load failed, or empty if it succeeded. The Catalog keeps its last good contents. Read only.",
          },
          items: {
            default: 0,
            description: "The number of items in the last successful load. Read only.",
            type: "integer",
          },
          loadedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the contents were last loaded, or empty if never. Read only.",
          },
          nextLoadAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When Smarter next loads the contents. Read only.",
          },
        },
        title: "SAMCatalogStatusLoad",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
    },
    description: "The manifest of a Catalog: the items that a business sells, with their options and exact prices.",
    externalDocs: {
      description: "The documentation of Catalog.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-catalog.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMCatalogMetadata",
        description: "The name, description, version, tags and annotations of the Catalog.",
      },
      spec: { $ref: "#/$defs/SAMCatalogSpec", description: "The settings of the Catalog." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMCatalogStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Catalog. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMCatalog",
    type: "object",
  },
  CustomDomain: {
    $defs: {
      SAMCustomDomainMetadata: {
        description:
          "The metadata of a CustomDomain manifest: how people and other manifests refer to the custom domain.\n\nA custom domain has two names. The domain name, such as `example.com`, is part of the addresses that visitors\nuse, and belongs to `spec.config.domainName`. The resource name in the metadata, such as `example_com`, is\nwhat the owner uses within Smarter: in `smarter describe`, in the web console's list, and in the\n`spec.customDomain` of a Proxy that is served on the domain.\n\nIt is the `metadata` section of the manifest that `smarter apply` sends, and that `smarter describe`\nreturns.\n\n**Fields**\n\n- `name`: the name of the resource, in snake_case, which is unique among the owner's custom domains.\n- `description`, `version`, `tags` and `annotations`: descriptive information, which has no effect on how\n  the domain is served.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMCustomDomainMetadata",
        type: "object",
      },
      SAMCustomDomainSpec: {
        description:
          "The specification of a custom domain: which domain it is, and who in the account may see it.\n\nIt is the part of a CustomDomain manifest that the owner writes, whereas Smarter writes the `status`. The\nspecification doesn't list the applications on the domain. Each LLMClient or Proxy refers to the custom domain,\nand `status.dependencies` lists the ones that do.\n\n**Fields**\n\n- `config`: the domain name.\n- `sharing`: `private`, the default, or `shared`. Only the owner sees a private custom domain. The members\n  of the owner's account also see a shared one, and can use it for their own Proxies, for example when an\n  administrator registers one domain for a whole department.",
        properties: {
          config: {
            $ref: "#/$defs/SAMCustomDomainSpecConfig",
            description: "The domain name that the organization delegates to Smarter.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["config"],
        title: "SAMCustomDomainSpec",
        type: "object",
      },
      SAMCustomDomainSpecConfig: {
        description:
          "The configuration of a custom domain: the domain that the organization delegates to Smarter.\n\nIt can be a root domain, or a subdomain that is set aside for Smarter. If the organization delegates a subdomain,\nsuch as `ai.example.edu`, its website and email on `example.edu` are not affected. If it delegates the root\ndomain, Smarter's zone answers for all of the domain's DNS, including the records of any website and email that\nalready use it.\n\nIt is the `spec.config` section of a CustomDomain manifest.\n\n**Fields**\n\n- `domainName`: the domain, e.g. `llmclients.example.com`. It is converted to lower case, and a trailing dot\n  is removed. It must be a valid host name. Once `smarter deploy` has registered the domain, it cannot be\n  changed: create another CustomDomain instead.",
        properties: {
          domainName: {
            description:
              "The domain name, e.g. 'llmclients.example.com'. It cannot be changed once the domain has been registered.",
            type: "string",
          },
        },
        required: ["domainName"],
        title: "SAMCustomDomainSpecConfig",
        type: "object",
      },
      SAMCustomDomainStatus: {
        description:
          "The current state of a custom domain: whether applications can be served on it, and what is missing if not.\n\nAn organization that registers a domain must wait for a change to DNS, which can take a day to take effect. The\nstatus answers the questions that arise in the meantime: which NS records to add, whether Smarter has seen them,\nand which applications use the domain.\n\n`smarter describe` returns it as the `status` of the manifest. It is read-only: a `status` in a manifest\nthat a client applies is ignored.\n\n**Fields**\n\n- `verificationStatus`: `Not Verified` until `smarter deploy` registers the domain, `Verifying` while\n  Smarter waits for the delegation, then `Verified` or `Failed`. LLMClients and Proxies are served on the\n  domain only while it is `Verified`.\n- `verificationMessage`: the step that is incomplete, e.g. the NS records that the owner must add to the DNS\n  settings of the root domain. It is empty once the domain is verified.\n- `verifiedAt`: the time of the last successful verification. It is empty unless the domain is verified.\n- `awsHostedZoneId`: the id of the domain's DNS zone, an AWS Route53 hosted zone. It is empty until `smarter\n  deploy` registers the domain.\n- `dnsRecords`: the DNS records that Smarter created in the zone, each as `<name> <ttl> <type> <value>`.\n- `dependencies`: the LLMClient and the Proxies that use the domain. The domain cannot be deleted while there\n  are any.\n- `accountNumber` and `username`: the account and the user name of the user who requested the description.\n- `recordLocator`, `created` and `modified`: the identifier of the resource, and the times at which it was\n  created and last changed.",
        properties: {
          accountNumber: { description: "The account number of the CustomDomain's owner. Read only.", type: "string" },
          awsHostedZoneId: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The AWS Route53 hosted zone of this CustomDomain, once it is registered with smarter deploy. Read only.",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          dnsRecords: {
            description: "The DNS records of the domain's hosted zone. Read only.",
            items: { type: "string" },
            type: "array",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the CustomDomain's owner. Read only.", type: "string" },
          verificationMessage: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Why the domain is not verified yet, or why its verification failed. Read only.",
          },
          verificationStatus: {
            default: "Not Verified",
            description:
              "Not Verified, Verifying, Verified or Failed. The domain is Verified when its NS records are delegated to its hosted zone, and its certificate issuer is ready. Read only.",
            type: "string",
          },
          verifiedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the domain was verified. Read only.",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMCustomDomainStatus",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
    },
    description:
      "A CustomDomain manifest: an internet domain of an organization's own, on which Smarter serves its applications.\n\nAn LLMClient that is deployed on Smarter has an address on the platform's domain by default. With a custom domain,\nthe people who use the application see the organization's own name instead. For example, a company registers\n`example.com`, and its customers chat with the LLMClient `support` at `support.example.com`. A university\nregisters `ai.example.edu`, and its developers call an LLM provider through the Proxy `openai` at\n`openai.ai.example.edu`.\n\nThe organization already owns the domain, and keeps it at its registrar. The manifest only tells Smarter which\ndomain it is. The applications on it are resources of their own: one LLMClient, and any number of Proxies. An\nLLMClient is attached to the domain with the REST API, `POST /api/v1/llm-clients/<id>/customdomains/<id>`, and a\nProxy names it in the `spec.customDomain` of its own manifest.\n\n**From manifest to use**\n\n1. `smarter apply` creates or updates the custom domain. Nothing changes in DNS yet.\n2. `smarter deploy` registers the domain, which creates its DNS zone.\n3. The organization delegates the domain to Smarter, by adding the NS records in `status.verificationMessage` to\n   the domain's DNS settings. This also proves that it controls the domain.\n4. Smarter detects the delegation, and `status.verificationStatus` becomes `Verified`. The LLMClient, if it is\n   deployed, and the Proxies that use the domain are then served on it.\n\n`smarter describe` returns the manifest with its current `status` at every step.\n\n```yaml\napiVersion: smarter.sh/v1\nkind: CustomDomain\nmetadata:\n  name: example_com\n  description: The domain of our support assistant.\n  version: 1.0.0\nspec:\n  config:\n    domainName: example.com\n```\n\n**Fields**\n\n- `metadata`: the name and description of the resource.\n- `spec`: the domain name, and who may see the resource.\n- `status`: the state of the domain, such as whether it is verified. Smarter sets it, and `smarter apply`\n  ignores it.",
    externalDocs: {
      description: "The documentation of CustomDomain.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-custom-domain.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMCustomDomainMetadata",
        description: "The name, description, version, tags and annotations of the CustomDomain.",
      },
      spec: { $ref: "#/$defs/SAMCustomDomainSpec", description: "The settings of the CustomDomain." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMCustomDomainStatus" }, { type: "null" }],
        default: null,
        description:
          "What Smarter reports about the CustomDomain. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMCustomDomain",
    type: "object",
  },
  Database: {
    $defs: {
      SAMDatabaseMetadata: {
        description: "The `metadata` of a Database: the name and description of an application's database.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMDatabaseMetadata",
        type: "object",
      },
      SAMDatabaseSpec: {
        description: "The `spec` of a Database manifest, whose `config` sets the size limit and the lifecycle.",
        properties: {
          config: {
            $ref: "#/$defs/SAMDatabaseSpecConfig",
            description: "The size limit and the lifecycle of the Database.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["config"],
        title: "SAMDatabaseSpec",
        type: "object",
      },
      SAMDatabaseSpecConfig: {
        description: "The configuration of a Database: its size limit and its lifecycle.",
        properties: {
          lifecycle: { $ref: "#/$defs/SAMStorageLifecycle", description: "When Smarter deletes the data." },
          limitMb: {
            anyOf: [{ minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "The largest size that the database may reach, in megabytes. The platform sets the default and the upper limit. Example: 500.",
          },
        },
        required: ["lifecycle"],
        title: "SAMDatabaseSpecConfig",
        type: "object",
      },
      SAMDatabaseStatus: {
        description:
          "The state, size and address of a Database.\n\nRead only. It includes the name of the Secret that holds the owner's password, but never a password itself.",
        properties: {
          accountNumber: { description: "The account number of the resource's owner. Read only.", type: "string" },
          connection: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the SqlConnection through which SqlPlugins use the database. Read only.",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          databaseName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the database on its server. Read only.",
          },
          deletesOn: {
            anyOf: [{ format: "date", type: "string" }, { type: "null" }],
            default: null,
            description: "The date on which the lifecycle deletes the data, or empty if it never does. Read only.",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          hostname: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The hostname of the database server. Read only.",
          },
          isFull: {
            default: false,
            description: "Whether the limit is reached, so that no data can be added until some is deleted. Read only.",
            type: "boolean",
          },
          lastUsedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the data was last used. Read only.",
          },
          limitBytes: {
            description: "The largest size that the data may reach, in bytes. Read only.",
            type: "integer",
          },
          measuredAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the size of the data was last measured. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          ownerPasswordSecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Secret that holds the password of the owner's login. Read only.",
          },
          ownerUsername: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The username of the owner's own login, which has every privilege on this database. Read only.",
          },
          percentUsed: {
            default: 0,
            description: "sizeBytes as a percentage of limitBytes. Read only.",
            type: "integer",
          },
          port: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The port of the database server. Read only.",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          scripts: {
            description: "The SQL scripts that changed the database, in order. Read only.",
            items: { $ref: "#/$defs/SAMDatabaseStatusScript" },
            type: "array",
          },
          sizeBytes: {
            default: 0,
            description: "The size of the data when it was last measured, in bytes. Read only.",
            type: "integer",
          },
          state: {
            description:
              "The state of the resource: pending, ready, failed, or deleted once its lifecycle has ended. Read only.",
            type: "string",
          },
          stateReason: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Why the resource can't be used, or empty if it can. Read only.",
          },
          username: { description: "The username of the resource's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username", "state", "limitBytes"],
        title: "SAMDatabaseStatus",
        type: "object",
      },
      SAMDatabaseStatusScript: {
        description: "A numbered SQL script that defines or changes the structure of the database.\n\nRead only.",
        properties: {
          error: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The error with which the script failed, if it did. Read only.",
          },
          finishedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the script finished. Read only.",
          },
          name: { description: "The name of the script, which says what it changes. Read only.", type: "string" },
          number: {
            description: "The position of the script in the order in which the scripts run. Read only.",
            type: "integer",
          },
          status: {
            description: "The state of the script: proposed, approved, running, done or failed. Read only.",
            type: "string",
          },
        },
        required: ["number", "name", "status"],
        title: "SAMDatabaseStatusScript",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMStorageLifecycle: {
        description:
          "The lifecycle of the stored data, which determines when Smarter deletes it.\n\nThere is no default, so that the retention of data is always a deliberate decision by the app's author. The owner is\nnotified by email 30 days and 7 days before a deletion, and a final backup is retained for 30 days after it.",
        properties: {
          deleteAfterDaysUnused: {
            anyOf: [{ minimum: 60, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "Delete the data after this many days in which nobody used it, at least 60. Each use starts the count again. Example: 180.",
          },
          deleteOn: {
            anyOf: [{ format: "date", type: "string" }, { type: "null" }],
            default: null,
            description: "Delete the data on this date, e.g. when a course ends. Example: 2027-06-30.",
          },
          keepForever: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: null,
            description: "Set to true to keep the data until someone deletes the resource.",
          },
        },
        title: "SAMStorageLifecycle",
        type: "object",
      },
    },
    description:
      "The manifest of a Database: a MariaDB database that Smarter creates and backs up for one application.",
    externalDocs: {
      description: "The documentation of Database.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-database.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMDatabaseMetadata",
        description: "The name, description, version, tags and annotations of the Database.",
      },
      spec: { $ref: "#/$defs/SAMDatabaseSpec", description: "The settings of the Database." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMDatabaseStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Database. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMDatabase",
    type: "object",
  },
  FileLibraryPlugin: {
    $defs: {
      FileLibraryCloudFront: {
        description:
          "The CloudFront distribution that serves the files of an S3 bucket, and the key that signs their URLs.",
        properties: {
          domain: { description: "The domain name of the distribution, e.g. files.example.com.", type: "string" },
          keyPairId: {
            description:
              "The id of the public key, in the distribution's key group, that verifies the urls that Smarter signs, e.g. K2JCJMDEHXQW5F.",
            type: "string",
          },
          privateKey: {
            description:
              "The name of the Smarter Secret that holds the matching RSA private key, in PEM format. The key itself is never included in the manifest.",
            type: "string",
          },
        },
        required: ["domain", "keyPairId", "privateKey"],
        title: "FileLibraryCloudFront",
        type: "object",
      },
      FileLibraryData: {
        description: "The files of a FileLibraryPlugin, and how the plugin searches and shows them.",
        properties: {
          cacheTtl: {
            default: 3600,
            description:
              "The number of seconds for which the list of files is cached, at most 86400. With 0, the files are listed on every call.",
            maximum: 86400,
            minimum: 0,
            type: "integer",
          },
          filters: {
            $ref: "#/$defs/FileLibraryFilters",
            description: "The rules that decide which files of the source the plugin may show.",
          },
          limit: {
            default: 5,
            description: "The most files that one tool call returns, 1 to 20.",
            maximum: 20,
            minimum: 1,
            type: "integer",
          },
          selection: {
            default: "random",
            description:
              "How to choose among the files that match. One of: ['random', 'newest', 'oldest', 'mostShown', 'leastShown', 'recentlyOpened', 'mostOpened']",
            enum: ["random", "newest", "oldest", "mostShown", "leastShown", "recentlyOpened", "mostOpened"],
            type: "string",
          },
          source: { $ref: "#/$defs/FileLibrarySource", description: "The location of the files." },
        },
        required: ["source"],
        title: "FileLibraryData",
        type: "object",
      },
      FileLibraryDropboxSource: {
        description: "A folder of a Dropbox, which Smarter reads through the operator's Dropbox app.",
        properties: {
          clientId: { description: "The client id of your OAuth app at the provider.", type: "string" },
          clientSecret: {
            description:
              "The name of the Smarter Secret that holds your OAuth app's client secret. The secret itself is never included in the manifest.",
            type: "string",
          },
          folder: {
            default: "",
            description:
              "The folder, with its subfolders, e.g. /Course/Slides, or empty for the whole Dropbox, or the whole app folder of an app with App folder access.",
            type: "string",
          },
        },
        required: ["clientId", "clientSecret"],
        title: "FileLibraryDropboxSource",
        type: "object",
      },
      FileLibraryFileStoreSource: {
        description: "A FileStore, which holds the files that an application makes.",
        properties: {
          access: {
            default: "read",
            description:
              "What the plugin does: read finds files and links to them, write saves a file or replaces it, and delete deletes one. Use a plugin for each that the app needs.",
            enum: ["read", "write", "delete"],
            type: "string",
          },
          name: {
            description: "The name of your FileStore, which holds the app's own files.",
            maxLength: 255,
            minLength: 1,
            type: "string",
          },
        },
        required: ["name"],
        title: "FileLibraryFileStoreSource",
        type: "object",
      },
      FileLibraryFilters: {
        description: "The files of the source that the plugin may show, by extension and content type.",
        properties: {
          contentTypes: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "Only files of these content types, which their extensions decide, e.g. [application/pdf, image/*].",
          },
          extensions: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description: "The extensions of the files that the plugin may show, e.g. [pdf, png].",
          },
        },
        title: "FileLibraryFilters",
        type: "object",
      },
      FileLibraryGoogleDriveSource: {
        description:
          "A folder of a Google Drive.\n\nSmarter reads the folder as a Google Cloud service account, which the operator shares the folder with.",
        properties: {
          folderId: {
            description: "The id of the folder, with its subfolders: the last part of its url, after folders/.",
            type: "string",
          },
          serviceAccountKey: {
            description:
              "The name of the Smarter Secret that holds the service account's JSON key. The key itself is never included in the manifest.",
            type: "string",
          },
        },
        required: ["folderId", "serviceAccountKey"],
        title: "FileLibraryGoogleDriveSource",
        type: "object",
      },
      FileLibraryOneDriveSource: {
        description:
          "A folder of a OneDrive or SharePoint drive, which Smarter reads through the operator's Microsoft app.\n\nThe folder is a path, `folder`, or a drive item's id, `itemId`, in the authorizing person's own OneDrive, or in\nthe drive `driveId`, e.g. a SharePoint document library.",
        properties: {
          clientId: { description: "The client id of your OAuth app at the provider.", type: "string" },
          clientSecret: {
            description:
              "The name of the Smarter Secret that holds your OAuth app's client secret. The secret itself is never included in the manifest.",
            type: "string",
          },
          driveId: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Optional, the id of the drive, e.g. a SharePoint document library. By default, the OneDrive of the person who authorizes the plugin.",
          },
          folder: {
            default: "",
            description:
              "The folder's path in the drive, with its subfolders, e.g. /Course/Slides, or empty for the whole drive.",
            type: "string",
          },
          itemId: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The drive item id of the folder, which can be given in place of its path.",
          },
          tenant: {
            default: "common",
            description:
              "The Microsoft Entra tenant that signs people in: common (the default), organizations, consumers, or your directory's id or domain for an app of one organization.",
            type: "string",
          },
        },
        required: ["clientId", "clientSecret"],
        title: "FileLibraryOneDriveSource",
        type: "object",
      },
      FileLibraryPlatformSource: {
        description: "A folder of the S3 bucket that belongs to the Smarter platform.",
        properties: {
          prefix: {
            description:
              "The folder of the platform's own bucket. It must be under stackademy/, e.g. stackademy/syllabi/.",
            type: "string",
          },
        },
        required: ["prefix"],
        title: "FileLibraryPlatformSource",
        type: "object",
      },
      FileLibraryS3Source: {
        description: "An S3 bucket in the operator's own AWS account, which Smarter reads through an IAM role.",
        properties: {
          bucket: { description: "The name of the bucket.", type: "string" },
          cloudfront: {
            anyOf: [{ $ref: "#/$defs/FileLibraryCloudFront" }, { type: "null" }],
            default: null,
            description: "Optional, a CloudFront distribution in front of the bucket, which serves the files instead.",
          },
          prefix: {
            default: "",
            description: "Only files under this folder, e.g. slides/, or empty for the whole bucket.",
            type: "string",
          },
          region: { description: "The AWS region of the bucket, e.g. us-east-1.", type: "string" },
          roleArn: {
            description:
              "The ARN of the IAM role in your account that Smarter assumes to read the bucket. Its trust policy requires the externalId in the plugin's status.",
            type: "string",
          },
        },
        required: ["bucket", "region", "roleArn"],
        title: "FileLibraryS3Source",
        type: "object",
      },
      FileLibrarySource: {
        description:
          "The location of a FileLibraryPlugin's files.\n\nWhere the files are: an S3 bucket of the operator's, a folder of the platform's own bucket, a folder of a cloud\ndrive, or an app's own FileStore. Exactly one.",
        properties: {
          dropbox: {
            anyOf: [{ $ref: "#/$defs/FileLibraryDropboxSource" }, { type: "null" }],
            default: null,
            description: "A folder of a Dropbox, read through your Dropbox app.",
          },
          fileStore: {
            anyOf: [{ $ref: "#/$defs/FileLibraryFileStoreSource" }, { type: "null" }],
            default: null,
            description: "A FileStore, which holds the files that an application makes.",
          },
          googleDrive: {
            anyOf: [{ $ref: "#/$defs/FileLibraryGoogleDriveSource" }, { type: "null" }],
            default: null,
            description: "A folder of a Google Drive, shared with a Google Cloud service account.",
          },
          oneDrive: {
            anyOf: [{ $ref: "#/$defs/FileLibraryOneDriveSource" }, { type: "null" }],
            default: null,
            description: "A folder of a OneDrive or SharePoint drive, read through your app in Microsoft Entra ID.",
          },
          platform: {
            anyOf: [{ $ref: "#/$defs/FileLibraryPlatformSource" }, { type: "null" }],
            default: null,
            description:
              "A folder under stackademy/ of the platform's own bucket, read with the platform's own credentials.",
          },
          s3: {
            anyOf: [{ $ref: "#/$defs/FileLibraryS3Source" }, { type: "null" }],
            default: null,
            description: "An S3 bucket in your AWS account, read through an IAM role.",
          },
        },
        title: "FileLibrarySource",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMFileLibraryPluginSpec: {
        description:
          "The `spec` of a FileLibraryPlugin manifest: the plugin fields, and the files that the tool can find.",
        properties: {
          fileLibraryData: {
            $ref: "#/$defs/FileLibraryData",
            description: "The location of the files, and how the plugin searches and shows them.",
          },
          prompt: { $ref: "#/$defs/SAMPluginCommonSpecPrompt" },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "When the plugin's tool is offered to the LLM.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["selector", "prompt", "fileLibraryData"],
        title: "SAMFileLibraryPluginSpec",
        type: "object",
      },
      SAMFileLibraryPluginStatus: {
        description:
          "The owner of a FileLibraryPlugin, and what its source needs in order to grant Smarter access.\n\nAdds what the operator needs to give Smarter access to the files (ADR-040). For a bucket, what the operator's IAM\nrole needs to trust Smarter: the platform's AWS account, and the external id that Smarter must present. For a cloud\ndrive that signs in with OAuth, e.g. Dropbox or OneDrive, whether the plugin is authorized, the url that authorizes\nit, and the redirect url to register with the OAuth app. For Google Drive, the service account's email address,\nwith which to share the folder.",
        properties: {
          accountNumber: { description: "The account number of the Plugin's owner. Read only.", type: "string" },
          authorizeUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "For a cloud drive that signs in with OAuth, the url that authorizes this plugin: open it while signed in to Smarter, and sign in to the drive. Read only.",
          },
          authorized: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: null,
            description:
              "For a cloud drive that signs in with OAuth, whether a person authorized this plugin to read the drive, and Smarter holds its refresh token. Read only.",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          externalId: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The external id that Smarter generated for this FileLibraryPlugin. Your IAM role's trust policy requires it, as the condition sts:ExternalId, so that no other Smarter user can read your bucket through the role. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          platformAccountId: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The AWS account of this Smarter platform, which your IAM role's trust policy names as the account that may assume it. Read only.",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          redirectUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "For a cloud drive that signs in with OAuth, this platform's redirect url, which the OAuth app must list. Read only.",
          },
          serviceAccountEmail: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "For Google Drive, the email address of the service account whose key the manifest names. Share the folder with it, as a Viewer. Read only.",
          },
          username: { description: "The username of the Plugin's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMFileLibraryPluginStatus",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "The `metadata` of a plugin.\n\nAn LLMClient lists the plugin by `name` in its `spec.plugins`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          pluginClass: {
            description:
              "The class of the plugin. One of: ['static', 'api', 'skill', 'sql', 'websearch', 'imagesearch', 'filelibrary'].",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "The LLM, and the settings, with which a prompt that uses the plugin is answered.",
        properties: {
          maxTokens: {
            default: 2048,
            description: "The largest number of tokens in the LLM's answer. Defaults to 2048.",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "The model that answers the prompt. Defaults to gpt-6-luna. One of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol'].",
            type: "string",
          },
          provider: {
            default: "openai",
            description: "The name of the Provider whose LLM answers the prompt, e.g. openai. Defaults to openai.",
            type: "string",
          },
          systemRole: {
            description:
              "The instructions that tell the LLM how to use the data that the plugin returns. Specific instructions give better answers. At most 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "How much the LLM's answers vary, from 0, the most predictable, to 1, the most creative. Defaults to 1.0.",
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
        description:
          "When a plugin's tool is offered to the LLM: always, or only for prompts that contain a search term.",
        properties: {
          directive: {
            description: "When the plugin's tool is offered to the LLM. One of: ['search_terms', 'always'].",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The words that offer the tool to the LLM when one of them is in the prompt. Only with the directive search_terms. Terms of one or two words work best, in a list of a few dozen at most.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
    },
    description: "The manifest of a FileLibraryPlugin: a tool that finds files and shows or links them in the chat.",
    externalDocs: {
      description: "The documentation of FileLibraryPlugin.",
      url: "https://docs.smarter.sh/smarter-resources/llmtool/plugin/file-library.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "The name, description, version, tags and annotations of the Plugin.",
      },
      spec: { $ref: "#/$defs/SAMFileLibraryPluginSpec", description: "The settings of the FileLibraryPlugin." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMFileLibraryPluginStatus" }, { type: "null" }],
        default: null,
        description:
          "Read-only. Stateful status information about the FileLibraryPlugin, including the external id that its IAM role requires.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMFileLibraryPlugin",
    type: "object",
  },
  FileStore: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMFileStoreMetadata: {
        description: "The `metadata` of a FileStore.\n\nA FileLibraryPlugin names the store in its `source.fileStore`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMFileStoreMetadata",
        type: "object",
      },
      SAMFileStoreSpec: {
        description: "The `spec` of a FileStore manifest, whose `config` sets the size limit and the lifecycle.",
        properties: {
          config: {
            $ref: "#/$defs/SAMFileStoreSpecConfig",
            description: "The size limit and the lifecycle of the FileStore.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["config"],
        title: "SAMFileStoreSpec",
        type: "object",
      },
      SAMFileStoreSpecConfig: {
        description: "The configuration of a FileStore: its size limit and its lifecycle.",
        properties: {
          lifecycle: { $ref: "#/$defs/SAMStorageLifecycle", description: "When Smarter deletes the files." },
          limitMb: {
            anyOf: [{ minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "How many megabytes it may hold. Optional. The platform sets the default and the largest limit. Example: 500.",
          },
        },
        required: ["lifecycle"],
        title: "SAMFileStoreSpecConfig",
        type: "object",
      },
      SAMFileStoreStatus: {
        description: "The state and size of a FileStore, and when its files will be deleted.\n\nRead only.",
        properties: {
          accountNumber: { description: "The account number of the resource's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          deletesOn: {
            anyOf: [{ format: "date", type: "string" }, { type: "null" }],
            default: null,
            description: "The date on which the lifecycle deletes the data, or empty if it never does. Read only.",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          isFull: {
            default: false,
            description: "Whether the limit is reached, so that no data can be added until some is deleted. Read only.",
            type: "boolean",
          },
          lastUsedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the data was last used. Read only.",
          },
          limitBytes: {
            description: "The largest size that the data may reach, in bytes. Read only.",
            type: "integer",
          },
          measuredAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the size of the data was last measured. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          percentUsed: {
            default: 0,
            description: "sizeBytes as a percentage of limitBytes. Read only.",
            type: "integer",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          sizeBytes: {
            default: 0,
            description: "The size of the data when it was last measured, in bytes. Read only.",
            type: "integer",
          },
          state: {
            description:
              "The state of the resource: pending, ready, failed, or deleted once its lifecycle has ended. Read only.",
            type: "string",
          },
          stateReason: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Why the resource can't be used, or empty if it can. Read only.",
          },
          username: { description: "The username of the resource's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username", "state", "limitBytes"],
        title: "SAMFileStoreStatus",
        type: "object",
      },
      SAMStorageLifecycle: {
        description:
          "The lifecycle of the stored data, which determines when Smarter deletes it.\n\nThere is no default, so that the retention of data is always a deliberate decision by the app's author. The owner is\nnotified by email 30 days and 7 days before a deletion, and a final backup is retained for 30 days after it.",
        properties: {
          deleteAfterDaysUnused: {
            anyOf: [{ minimum: 60, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "Delete the data after this many days in which nobody used it, at least 60. Each use starts the count again. Example: 180.",
          },
          deleteOn: {
            anyOf: [{ format: "date", type: "string" }, { type: "null" }],
            default: null,
            description: "Delete the data on this date, e.g. when a course ends. Example: 2027-06-30.",
          },
          keepForever: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: null,
            description: "Set to true to keep the data until someone deletes the resource.",
          },
        },
        title: "SAMStorageLifecycle",
        type: "object",
      },
    },
    description: "The manifest of a FileStore: a private folder in which an application keeps its files.",
    externalDocs: {
      description: "The documentation of FileStore.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-file-store.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMFileStoreMetadata",
        description: "The name, description, version, tags and annotations of the FileStore.",
      },
      spec: { $ref: "#/$defs/SAMFileStoreSpec", description: "The settings of the FileStore." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMFileStoreStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the FileStore. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMFileStore",
    type: "object",
  },
  Guardrail: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMGuardrailMetadata: {
        description:
          "The `metadata` of a Guardrail.\n\nAn LLMClient or Proxy lists the guardrail by `name` in its\n`spec.guardrails`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMGuardrailMetadata",
        type: "object",
      },
      SAMGuardrailSpec: {
        description: "The `spec` of a Guardrail manifest, whose `config` defines the rule.",
        properties: {
          config: {
            $ref: "#/$defs/SAMGuardrailSpecConfig",
            description: "When the guardrail runs, what it detects, and what it does then.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["config"],
        title: "SAMGuardrailSpec",
        type: "object",
      },
      SAMGuardrailSpecConfig: {
        description:
          "When a guardrail runs, how it detects a problem, and what it does with the text when it finds one.",
        properties: {
          action: {
            description:
              "What the guardrail does when it triggers. One of: ['log', 'flag', 'redact', 'transform', 'block', 'escalate'].",
            enum: ["log", "flag", "redact", "transform", "block", "escalate"],
            type: "string",
          },
          caseSensitive: {
            default: false,
            description: "Whether upper and lower case must match. Only with the keyword strategy.",
            type: "boolean",
          },
          categories: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The moderation strategy's categories. Empty means all. Any of: ['harassment', 'harassment/threatening', 'hate', 'hate/threatening', 'illicit', 'illicit/violent', 'self-harm', 'self-harm/intent', 'self-harm/instructions', 'sexual', 'sexual/minors', 'violence', 'violence/graphic'].",
          },
          category: {
            default: "custom",
            description:
              "The risk the guardrail addresses. One of: ['pii', 'secrets', 'prompt_injection', 'jailbreak', 'toxicity', 'self_harm', 'hallucination', 'off_topic', 'compliance', 'formatting', 'custom'].",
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
              "The built-in detectors to run. Any of: ['credit_card', 'us_ssn', 'email', 'phone_number', 'ip_address', 'iban', 'aws_access_key', 'private_key', 'api_key', 'jwt', 'password_assignment', 'nested_encoding']. Only with the detector strategy.",
          },
          failClosed: {
            default: false,
            description:
              "Whether to block the prompt when the check itself fails, e.g. because the LLM provider is unavailable. Otherwise the failure is recorded, and the prompt continues.",
            type: "boolean",
          },
          flags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The flags of the regular expression. Any of: ['IGNORECASE', 'MULTILINE', 'DOTALL']. Only with the regex strategy.",
          },
          isActive: {
            default: true,
            description: "Whether the guardrail runs. An inactive guardrail is skipped.",
            type: "boolean",
          },
          judgePrompt: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The llm_judge strategy's prompt, with a {text} placeholder for the text to judge. Any other braces must be doubled, e.g. {{ and }}.",
          },
          keywords: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "The words and phrases to search for. Only with the keyword strategy.",
          },
          message: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The message that the user sees in place of the LLM's reply when the guardrail blocks a prompt.",
          },
          mode: {
            default: "enforce",
            description:
              "Whether the guardrail takes its action (enforce), or only records what the action would have been (monitor).",
            enum: ["enforce", "monitor"],
            type: "string",
          },
          model: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The model of the semantic, moderation and llm_judge strategies.",
          },
          normalize: {
            default: true,
            description:
              "Whether the regex, keyword and detector strategies also match the text as it reads with invisible characters removed, look-alike letters folded, and HTML entities, percent-encoding and base64 decoded. Defaults to true.",
            type: "boolean",
          },
          pattern: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The regular expression to search for. Only with the regex strategy.",
          },
          priority: {
            default: 100,
            description: "The position of the guardrail in the order in which guardrails run. Lower numbers run first.",
            minimum: 0,
            type: "integer",
          },
          provider: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of the Smarter LLM Provider that the semantic, moderation and llm_judge strategies call. Defaults to openai.",
          },
          referenceTexts: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "Examples of the text to detect, with which the text is compared by meaning. Only with the semantic strategy.",
          },
          replacement: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "What redact and transform replace each match with. Defaults to [REDACTED], which an empty replacement also means. {label} is replaced with what matched, e.g. credit_card. For the regex strategy, transform may refer to groups, e.g. \\1.",
          },
          severity: {
            default: 3,
            description: "The severity of a violation, from 1 (low) to 5 (critical), for reports and reviews.",
            maximum: 5,
            minimum: 1,
            type: "integer",
          },
          stage: {
            description:
              "When the guardrail runs. One of: ['input', 'output', 'tool', 'both', 'all', 'definition', 'arguments'].",
            enum: ["input", "output", "tool", "both", "all", "definition", "arguments"],
            type: "string",
          },
          strategy: {
            description:
              "How the guardrail detects. One of: ['regex', 'keyword', 'detector', 'semantic', 'moderation', 'llm_judge'].",
            enum: ["regex", "keyword", "detector", "semantic", "moderation", "llm_judge"],
            type: "string",
          },
          threshold: {
            anyOf: [{ maximum: 1, minimum: 0, type: "number" }, { type: "null" }],
            default: null,
            description:
              "The minimum confidence, from 0 to 1, at which the semantic, moderation and llm_judge strategies trigger. Defaults to 0.8.",
          },
          wholeWord: {
            default: true,
            description: "Whether a keyword must match a whole word. Only with the keyword strategy.",
            type: "boolean",
          },
        },
        required: ["stage", "strategy", "action"],
        title: "SAMGuardrailSpecConfig",
        type: "object",
      },
      SAMGuardrailStatus: {
        description:
          "The owner of a guardrail, and how often it has triggered.\n\nRead only. Besides ownership, it reports the guardrail's events of the last 30 days. The\nLLMClients that use it are reported in `dependencies`.",
        properties: {
          accountNumber: { description: "The account number of the Guardrail's owner. Read only.", type: "string" },
          blocked: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "How many prompts this Guardrail blocked in the last 30 days. Read only.",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          errors: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "How many times this Guardrail failed to run in the last 30 days. Read only.",
          },
          lastTriggered: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the guardrail last detected something. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          triggered: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "How many times this Guardrail triggered in the last 30 days. Read only.",
          },
          username: { description: "The username of the Guardrail's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMGuardrailStatus",
        type: "object",
      },
    },
    description: "The manifest of a Guardrail: a rule that inspects the text between people, an LLM and its tools.",
    externalDocs: {
      description: "The documentation of Guardrail.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-guardrail.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMGuardrailMetadata",
        description: "The name, description, version, tags and annotations of the Guardrail.",
      },
      spec: { $ref: "#/$defs/SAMGuardrailSpec", description: "The settings of the Guardrail." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMGuardrailStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Guardrail. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMGuardrail",
    type: "object",
  },
  ImageSearchPlugin: {
    $defs: {
      ImageSearchData: {
        description: "The API key, parameters, filters and cache lifetime of an ImageSearchPlugin's searches.",
        properties: {
          apiKey: {
            default: "brave_search_api_key",
            description:
              "The name of the Smarter Secret that contains a Brave Search API key. The api key itself is never included in the manifest.",
            type: "string",
          },
          cacheTtl: {
            default: 604800,
            description: "The number of seconds for which search results are cached. 0 disables the cache.",
            maximum: 604800,
            minimum: 0,
            type: "integer",
          },
          filters: {
            $ref: "#/$defs/ImageSearchFilters",
            description: "The rules by which Smarter discards images from the search results.",
          },
          llmSearchParams: {
            default: false,
            description:
              "Whether the LLM may set every Brave Image Search API parameter in each tool call: count (up to 20), country, search_lang, safesearch and spellcheck. searchParams are then the defaults. If false, the LLM may only lower the count.",
            type: "boolean",
          },
          queryTerms: {
            anyOf: [{ maxLength: 400, type: "string" }, { type: "null" }],
            default: null,
            description:
              "Optional search terms appended to every query that the LLM sends, e.g. 'black and white photograph'. The LLM always supplies the query itself, e.g. 'formula 1 race cars', so that Brave searches for 'formula 1 race cars black and white photograph'.",
          },
          searchParams: {
            $ref: "#/$defs/ImageSearchParams",
            description: "The parameters of each request to the Brave Image Search API.",
          },
          timeout: {
            default: 10,
            description: "The number of seconds to wait for each web request, from 1 to 60.",
            maximum: 60,
            minimum: 1,
            type: "integer",
          },
          validateUrls: {
            default: true,
            description:
              "Only return image urls that respond to a request with HTTP 200, and not with a web page. Urls are always https.",
            type: "boolean",
          },
        },
        title: "ImageSearchData",
        type: "object",
      },
      ImageSearchFilters: {
        description:
          "The rules by which Smarter discards images from the search results.\n\nSmarter applies these to the Brave Image Search API's results.",
        properties: {
          allowedDomains: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description: "If not empty, only images from web pages on these domains, and their subdomains.",
          },
          blockedDomains: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description: "Never images on these domains, nor from web pages on them, including their subdomains.",
          },
          fileType: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "Only images of these file types, separated by '|', e.g. jpg|png. Any of: ['jpg', 'png', 'gif', 'svg', 'webp', 'avif', 'bmp', 'ico']",
          },
          minHeight: {
            anyOf: [{ maximum: 10000, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "Only images at least this many pixels high. Images whose height Brave does not report are skipped.",
          },
          minWidth: {
            anyOf: [{ maximum: 10000, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "Only images at least this many pixels wide. Images whose width Brave does not report are skipped.",
          },
        },
        title: "ImageSearchFilters",
        type: "object",
      },
      ImageSearchParams: {
        description:
          "The parameters of each request to the Brave Image Search API.\n\nThese map 1:1 to the query parameters of the Brave Image Search API, except for `q`, the\nquery itself, which the LLM supplies. See `imageSearchData.queryTerms`.",
        properties: {
          count: {
            default: 10,
            description: "The largest number of images that one search returns, from 1 to 20.",
            maximum: 20,
            minimum: 1,
            type: "integer",
          },
          country: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The two-letter code of the country whose results are preferred, e.g. us, or all for worldwide results.",
          },
          safesearch: {
            default: "strict",
            description: "Adult content filtering. One of: ['off', 'strict']",
            enum: ["off", "strict"],
            type: "string",
          },
          searchLang: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Prefer images from content in this language, e.g. en or pt-br.",
          },
          spellcheck: {
            default: true,
            description: "Whether Brave may correct the spelling of the query.",
            type: "boolean",
          },
        },
        title: "ImageSearchParams",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMImageSearchPluginSpec: {
        description:
          "The `spec` of an ImageSearchPlugin manifest: the plugin fields, and the settings of the image search.",
        properties: {
          imageSearchData: {
            $ref: "#/$defs/ImageSearchData",
            description: "The API key, parameters, filters and cache lifetime of the image search.",
          },
          prompt: { $ref: "#/$defs/SAMPluginCommonSpecPrompt" },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "When the plugin's tool is offered to the LLM.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["selector", "prompt"],
        title: "SAMImageSearchPluginSpec",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "The `metadata` of a plugin.\n\nAn LLMClient lists the plugin by `name` in its `spec.plugins`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          pluginClass: {
            description:
              "The class of the plugin. One of: ['static', 'api', 'skill', 'sql', 'websearch', 'imagesearch', 'filelibrary'].",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "The LLM, and the settings, with which a prompt that uses the plugin is answered.",
        properties: {
          maxTokens: {
            default: 2048,
            description: "The largest number of tokens in the LLM's answer. Defaults to 2048.",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "The model that answers the prompt. Defaults to gpt-6-luna. One of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol'].",
            type: "string",
          },
          provider: {
            default: "openai",
            description: "The name of the Provider whose LLM answers the prompt, e.g. openai. Defaults to openai.",
            type: "string",
          },
          systemRole: {
            description:
              "The instructions that tell the LLM how to use the data that the plugin returns. Specific instructions give better answers. At most 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "How much the LLM's answers vary, from 0, the most predictable, to 1, the most creative. Defaults to 1.0.",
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
        description:
          "When a plugin's tool is offered to the LLM: always, or only for prompts that contain a search term.",
        properties: {
          directive: {
            description: "When the plugin's tool is offered to the LLM. One of: ['search_terms', 'always'].",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The words that offer the tool to the LLM when one of them is in the prompt. Only with the directive search_terms. Terms of one or two words work best, in a list of a few dozen at most.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "The owner of a plugin, as `smarter describe` reports it.",
        properties: {
          accountNumber: { description: "The account number of the Plugin's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Plugin's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
    },
    description: "The manifest of an ImageSearchPlugin: a tool that searches the web for images.",
    externalDocs: {
      description: "The documentation of ImageSearchPlugin.",
      url: "https://docs.smarter.sh/smarter-resources/llmtool/plugin/image-search.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "The name, description, version, tags and annotations of the Plugin.",
      },
      spec: { $ref: "#/$defs/SAMImageSearchPluginSpec", description: "The settings of the ImageSearchPlugin." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Plugin. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMImageSearchPlugin",
    type: "object",
  },
  Interview: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMInterviewMetadata: {
        description: "The `metadata` of an Interview.\n\nAn LLMClient refers to the interview by its `name`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMInterviewMetadata",
        type: "object",
      },
      SAMInterviewSpec: {
        description: "The `spec` of an Interview manifest: the mode, the steps, and the rules of that mode.",
        properties: {
          mode: {
            description:
              "What the Interview is for. One of: ['survey', 'quiz', 'order', 'booking', 'application', 'triage', 'attestation', 'poll', 'checklist'].",
            enum: ["survey", "quiz", "order", "booking", "application", "triage", "attestation", "poll", "checklist"],
            type: "string",
          },
          order: {
            anyOf: [{ $ref: "#/$defs/SAMInterviewSpecOrder" }, { type: "null" }],
            default: null,
            description: "The currency of an order, or the Catalog that its cart sells from. Only for mode: order.",
          },
          poll: {
            anyOf: [{ $ref: "#/$defs/SAMInterviewSpecPoll" }, { type: "null" }],
            default: null,
            description: "Who sees the totals of a poll, and whether votes are anonymous. Only with mode: poll.",
          },
          quiz: {
            anyOf: [{ $ref: "#/$defs/SAMInterviewSpecQuiz" }, { type: "null" }],
            default: null,
            description: "The passing score, attempts and time limit of a quiz. Only with mode: quiz.",
          },
          quote: {
            anyOf: [{ $ref: "#/$defs/SAMInterviewSpecQuote" }, { type: "null" }],
            default: null,
            description:
              "The tool that prices an order's fees and taxes before the person confirms it. Only for mode: order. Without it, the person confirms the order's total.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
          start: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the first step. Defaults to the first one of steps.",
          },
          steps: {
            description: "What the Interview shows and asks. At most 200.",
            items: { $ref: "#/$defs/SAMInterviewSpecStep" },
            maxItems: 200,
            minItems: 1,
            type: "array",
          },
          submit: {
            anyOf: [{ $ref: "#/$defs/SAMInterviewSpecSubmit" }, { type: "null" }],
            default: null,
            description:
              "The tool that receives the record when the person finishes. Only for modes order, booking, application, triage, checklist. Without it, the record is only saved.",
          },
        },
        required: ["mode", "steps"],
        title: "SAMInterviewSpec",
        type: "object",
      },
      SAMInterviewSpecGenerate: {
        description: "The instructions with which the LLM writes a step when the person reaches it.",
        properties: {
          instructions: {
            description:
              "How the LLM fills the step in when the person reaches it, e.g. which tool to look the options up with.",
            maxLength: 4000,
            minLength: 1,
            type: "string",
          },
        },
        required: ["instructions"],
        title: "SAMInterviewSpecGenerate",
        type: "object",
      },
      SAMInterviewSpecOption: {
        description: "One of the options of a step, written as an object because it has a price.",
        properties: {
          maxQuantity: {
            anyOf: [{ maximum: 99, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description: "How many of it the person may order. Defaults to 1. Only for mode: order.",
          },
          price: {
            anyOf: [{ maximum: 1000000, minimum: 0, type: "number" }, { type: "null" }],
            default: null,
            description: "What one of it costs, in order.currency. Only for mode: order.",
          },
          text: { description: "The text of the option, which the person sees.", type: "string" },
        },
        required: ["text"],
        title: "SAMInterviewSpecOption",
        type: "object",
      },
      SAMInterviewSpecOrder: {
        description: "The currency of an order, and the Catalog from which it is made.",
        properties: {
          catalog: {
            anyOf: [{ maxLength: 50, minLength: 1, type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of the Catalog that the order's cart step sells from: the person's own, or one that is shared with their account. Smarter checks each line of the cart against it, and computes every price from it.",
          },
          currency: {
            anyOf: [{ pattern: "^[A-Z]{3}$", type: "string" }, { type: "null" }],
            default: null,
            description:
              "The ISO 4217 code of the prices' currency, e.g. EUR. Defaults to USD. An order with a catalog takes the Catalog's currency, and sets none.",
          },
        },
        title: "SAMInterviewSpecOrder",
        type: "object",
      },
      SAMInterviewSpecPoll: {
        description: "Who sees the totals of a poll, and whether votes are anonymous.",
        properties: {
          anonymous: {
            default: false,
            description: "Whether the record of each vote leaves out who voted. Defaults to false.",
            type: "boolean",
          },
          showResults: {
            default: "afterVote",
            description:
              "When the person sees the totals. One of: ['afterVote', 'atEnd', 'never']. Defaults to afterVote.",
            enum: ["afterVote", "atEnd", "never"],
            type: "string",
          },
        },
        title: "SAMInterviewSpecPoll",
        type: "object",
      },
      SAMInterviewSpecQuiz: {
        description: "The passing score, attempts and time limit of a quiz.",
        properties: {
          maxAttempts: {
            anyOf: [{ maximum: 100, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "How often a signed-in person may take the quiz. An anonymous person's attempts are not counted: see requireSignIn. Defaults to any number.",
          },
          passingScore: {
            default: 70,
            description: "The percentage of the points that passes the quiz. Defaults to 70.",
            maximum: 100,
            minimum: 0,
            type: "integer",
          },
          requireSignIn: {
            default: false,
            description:
              "Whether only a signed-in person may take the quiz, so that maxAttempts holds for everyone who takes it. An anonymous person is asked to sign in. Defaults to False.",
            type: "boolean",
          },
          showAnswers: {
            default: "atEnd",
            description:
              "When the quiz shows the right answers. One of: ['never', 'afterEach', 'atEnd']. Defaults to atEnd.",
            enum: ["never", "afterEach", "atEnd"],
            type: "string",
          },
          timeLimitMinutes: {
            anyOf: [{ maximum: 1440, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description: "The number of minutes in which the person must finish the quiz. Defaults to no limit.",
          },
        },
        title: "SAMInterviewSpecQuiz",
        type: "object",
      },
      SAMInterviewSpecQuote: {
        description: "The tool that prices an order before the person confirms it.",
        properties: {
          tool: {
            description:
              "The name of one of the LLMClient's tools, e.g. a plugin, an MCP server's tool or an extension's tool, which Smarter calls with the order's record before the person confirms it. Its result is a JSON object whose status is quoted, with the charges to add to the order, e.g. delivery and taxes, each a label and an amount, or rejected, with a reason. Smarter adds the charges to the order's total itself.",
            maxLength: 100,
            minLength: 1,
            type: "string",
          },
        },
        required: ["tool"],
        title: "SAMInterviewSpecQuote",
        type: "object",
      },
      SAMInterviewSpecRule: {
        description: "A rule that chooses the next step from the person's answer.",
        properties: {
          goTo: { description: "The name of the step that comes next, or end to finish.", type: "string" },
          when: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The answers that the rule applies to: an option's text, a rating, or one of ['correct', 'incorrect', 'both', 'neither']. Without it, the rule applies to every answer.",
          },
        },
        required: ["goTo"],
        title: "SAMInterviewSpecRule",
        type: "object",
      },
      SAMInterviewSpecStep: {
        description: "One step of an interview: a question to answer, or content to read.",
        properties: {
          allowOther: {
            default: false,
            description: "Whether the person may write an answer of their own to a multipleChoice. Defaults to false.",
            type: "boolean",
          },
          correct: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The right options of a quiz's multipleChoice. The answer is right if it picks all of them and no other.",
          },
          format: {
            anyOf: [
              { enum: ["text", "email", "phone", "date", "number", "url", "address", "datetime"], type: "string" },
              { type: "null" },
            ],
            default: null,
            description:
              "The format of a field's answer, which Smarter checks. One of: ['text', 'email', 'phone', 'date', 'number', 'url', 'address', 'datetime']. Defaults to text.",
          },
          future: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: null,
            description:
              "Whether a field whose format is datetime refuses a time that has passed, e.g. for a delivery or a pickup. Defaults to false.",
          },
          generate: {
            anyOf: [{ $ref: "#/$defs/SAMInterviewSpecGenerate" }, { type: "null" }],
            default: null,
            description:
              "How the LLM fills in a pair's or a multipleChoice's options, or a content's text, when the person reaches the step. The step's own are shown if it fails.",
          },
          instructions: {
            anyOf: [{ maxLength: 4000, minLength: 1, type: "string" }, { type: "null" }],
            default: null,
            description:
              "What the LLM is told while it takes an order in a cart step, besides how to use the cart, e.g. to suggest a drink with every pizza.",
          },
          maxPicks: {
            anyOf: [{ minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "How many options of a multipleChoice the person may pick. Defaults to 1, or to all of them if the step has several correct options.",
          },
          maxValue: {
            anyOf: [{ type: "number" }, { type: "null" }],
            default: null,
            description: "The largest answer to a field whose format is number.",
          },
          minValue: {
            anyOf: [{ type: "number" }, { type: "null" }],
            default: null,
            description: "The smallest answer to a field whose format is number.",
          },
          name: {
            description: "The step's name, in snake_case, which goTo refers to. Unique.",
            maxLength: 50,
            type: "string",
          },
          next: {
            description:
              "The rules that choose the next step, the first that matches the answer first. Without one that matches, the following step of the list comes next.",
            items: { $ref: "#/$defs/SAMInterviewSpecRule" },
            type: "array",
          },
          options: {
            anyOf: [
              { items: { anyOf: [{ type: "string" }, { $ref: "#/$defs/SAMInterviewSpecOption" }] }, type: "array" },
              { type: "null" },
            ],
            default: null,
            description:
              "The options of a pair (exactly 2, each at most 2000 characters of Markdown) or a multipleChoice (2 to 10, each at most 200 characters). An order's option may be an object, with its text, price and maxQuantity.",
          },
          pattern: {
            anyOf: [{ maxLength: 200, type: "string" }, { type: "null" }],
            default: null,
            description: "A regular expression that the whole of a field's text answer must match.",
          },
          points: {
            anyOf: [{ maximum: 100, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description: "What the right answer earns, for a step with correct or rubric. Defaults to 1.",
          },
          prompt: {
            description: "The question, or the content to show, in Markdown.",
            maxLength: 8000,
            minLength: 1,
            type: "string",
          },
          required: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: null,
            description:
              "Whether a field must be answered. Defaults to true. The person skips a field that isn't required by sending a message that says so, e.g. skip.",
          },
          route: {
            anyOf: [{ maxLength: 50, type: "string" }, { type: "null" }],
            default: null,
            description:
              "Where a triage's outcome sends the record, e.g. billing. It is saved with the record, and submit.tool receives it.",
          },
          rubric: {
            anyOf: [{ maxLength: 4000, type: "string" }, { type: "null" }],
            default: null,
            description: "What a good answer to a quiz's text says. The LLM grades the answer by it.",
          },
          scale: {
            anyOf: [{ maximum: 10, minimum: 2, type: "integer" }, { type: "null" }],
            default: null,
            description: "The highest number of a rating. Defaults to 5.",
          },
          timezone: {
            anyOf: [{ maxLength: 64, type: "string" }, { type: "null" }],
            default: null,
            description:
              "The time zone in which a field whose format is datetime reads the person's answer, as an IANA name, e.g. America/Toronto. Defaults to UTC.",
          },
          type: {
            description:
              "What the step shows or asks. One of: ['content', 'pair', 'multipleChoice', 'rating', 'text', 'field', 'check', 'outcome', 'attest', 'cart'].",
            enum: [
              "content",
              "pair",
              "multipleChoice",
              "rating",
              "text",
              "field",
              "check",
              "outcome",
              "attest",
              "cart",
            ],
            type: "string",
          },
          validator: {
            anyOf: [{ $ref: "#/$defs/SAMInterviewSpecValidator" }, { type: "null" }],
            default: null,
            description:
              "The tool that checks a field's answer, e.g. an address against a geocoder. Smarter asks the step again when the tool refuses the answer, or can't be reached.",
          },
        },
        required: ["name", "type", "prompt"],
        title: "SAMInterviewSpecStep",
        type: "object",
      },
      SAMInterviewSpecSubmit: {
        description: "The tool that receives the answers once the person finishes.",
        properties: {
          tool: {
            description:
              "The name of one of the LLMClient's tools, e.g. a plugin, an MCP server's tool or an extension's tool, which Smarter calls with the run's record as JSON once the person finishes. If its result is a JSON object whose status is rejected, the submission failed, and its reason is shown.",
            maxLength: 100,
            minLength: 1,
            type: "string",
          },
        },
        required: ["tool"],
        title: "SAMInterviewSpecSubmit",
        type: "object",
      },
      SAMInterviewSpecValidator: {
        description: "The tool that checks a person's answer.",
        properties: {
          tool: {
            description:
              "The name of one of the LLMClient's tools, e.g. a plugin, an MCP server's tool or an extension's tool, which Smarter calls with a field's answer once it passes the format's own checks. Its result is a JSON object whose status is valid, invalid, with a reason, or suggestions, with the values to choose from. A valid result may give a value, e.g. the address that a geocoder found, which Smarter keeps in place of the answer's own.",
            maxLength: 100,
            minLength: 1,
            type: "string",
          },
        },
        required: ["tool"],
        title: "SAMInterviewSpecValidator",
        type: "object",
      },
      SAMInterviewStatus: {
        description:
          "The owner of an Interview, as `smarter describe` reports it.\n\nRead only. The LLMClients that use the Interview are reported in `dependencies`.",
        properties: {
          accountNumber: { description: "The account number of the Interview's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Interview's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMInterviewStatus",
        type: "object",
      },
    },
    description: "The manifest of an Interview: a structured conversation, such as a form, a quiz, an order or a poll.",
    externalDocs: {
      description: "The documentation of Interview.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-interview.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMInterviewMetadata",
        description: "The name, description, version, tags and annotations of the Interview.",
      },
      spec: { $ref: "#/$defs/SAMInterviewSpec", description: "The settings of the Interview." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMInterviewStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Interview. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMInterview",
    type: "object",
  },
  LLMClient: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMLLMClientCustomDomain: {
        description: "The custom domain on which an LLMClient is served.",
        properties: {
          aws_hosted_zone_id: {
            description: "The id of the domain's AWS Route53 hosted zone, e.g. Z0123456789ABCDEFGHIJ.",
            type: "string",
          },
          domain_name: { description: "The domain name, e.g. example.com.", type: "string" },
        },
        required: ["aws_hosted_zone_id", "domain_name"],
        title: "SAMLLMClientCustomDomain",
        type: "object",
      },
      SAMLLMClientMetadata: {
        description:
          "The `metadata` of an LLMClient.\n\nIts `name` is part of the URL at which the LLMClient is deployed.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMLLMClientMetadata",
        type: "object",
      },
      SAMLLMClientSpec: {
        description: "The `spec` of an LLMClient manifest: its settings, and the tools and guardrails that it uses.",
        properties: {
          apiKey: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of the API key that this llmclient uses for authentication. Example: 'my_api_key'. API keys are only necessary for llmclients that are not public facing. This is the name of the API key that is used to authenticate the llmclient with the Smarter API. API keys are issued by an administrator of the Smarter installation and are used to authenticate the llmclient with the Smarter API.",
          },
          config: {
            $ref: "#/$defs/SAMLLMClientSpecConfig",
            description: "The LLMClient's prompt, look, authentication and optional features.",
          },
          extensions: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The slugs of the Extensions whose tools the LLMClient offers the LLM. Example: ['weather', 'calculator']. Extensions are Python packages that a platform administrator installs; each must be installed, enabled and available to your account. See https://docs.smarter.sh/ for more information.",
          },
          guardrails: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The names of the Guardrails that protect the LLMClient's prompts. Example: ['pii_redaction_input', 'prompt_injection_keyword_input']. Each must be a Guardrail that you own, or that is shared with you, such as Smarter's built-in guardrails. Input guardrails run on the user's message before it is sent to the LLM, and output guardrails on the LLM's reply before it is returned to the user, in order of their priority. Experimental.",
          },
          mcpClients: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The names of the MCPClients whose MCP servers' tools the LLMClient offers the LLM. Example: ['deepwiki']. Each must be an MCPClient that you own, or that is shared with you. Experimental.",
          },
          plugins: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The names of existing plugins (Plugin, ApiPlugin, SqlPlugin, WebsearchPlugin, ImageSearchPlugin, SkillPlugin) whose tools the LLMClient offers the LLM. Example: ['image_search']. Each must be a plugin that you own, or that is shared with you. Plugins are a proprietary extensibility model for tool calling and are not the same as OpenAI plugins. See https://docs.smarter.sh/smarter-resources/smarter-llmtool.html for more information.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
          vectorsearches: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The names of the Vectorsearches that the LLMClient offers the LLM, each as a tool that searches the documents of its Vectorstore. Example: ['stackademy_handbook']. Each must be a Vectorsearch that you own, or that is shared with you. The LLM calls one with a search query of its own, and answers from the passages that it returns.",
          },
        },
        required: ["config"],
        title: "SAMLLMClientSpec",
        type: "object",
      },
      SAMLLMClientSpecConfig: {
        description:
          "The settings of an LLMClient.\n\n`prompt`, which is required, configures the LLMClient. The rest is optional: `styles` is the look of its chat,\n`authentication` how it recognizes the users of the application that embeds it, and `feedback` how people say\nwhether they like its answers, `interview` the survey or quiz that starts each chat, `experiment` an A/B\ntest of its prompt settings, and `profile` the profiles of its visitors' tastes, learned from their likes.\n\nManifests written before the split have their settings directly in `spec.config`. Apply\nrejects them, with an error that says where each setting belongs now. See\n`raise_for_unknown_keys`.",
        properties: {
          actions: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigActions" }, { type: "null" }],
            default: null,
            description:
              "Things that the LLM may do outside the chat, through the channels that the platform's operator set up, e.g. send an email to the addresses that the manifest gives. The LLM writes only what each one says. Without it, the LLM takes no actions.",
          },
          agents: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigAgents" }, { type: "null" }],
            default: null,
            description:
              "Other LLMClients that the LLM may ask a question, each as a tool, e.g. a department's assistant. Each answers as its owner, with its own tools, guardrails and budgets, and is charged for its answer. Without it, the LLM asks no other LLMClient.",
          },
          approval: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigApproval" }, { type: "null" }],
            default: null,
            description:
              "Tool calls that an approver of the account must allow before they run, and who the approvers are. The prompt waits for the decision, and finishes when it comes. Without it, the account's admins approve the calls that the tools' own resources require them to.",
          },
          authentication: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigAuthentication" }, { type: "null" }],
            default: null,
            description:
              "How the deployed LLMClient recognizes the users of the application that embeds its chat, so that each has chat sessions of their own. Without it, every chat session is anonymous.",
          },
          compaction: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigCompaction" }, { type: "null" }],
            default: null,
            description:
              "How a long conversation is kept within what the LLM may read: the results of old tool calls are cleared, then the older turns are summarized, and the requests send the summary in their place, with the latest turns word for word. Without it, compaction is on, with its defaults and the platform's budget of tokens.",
          },
          experiment: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigExperiment" }, { type: "null" }],
            default: null,
            description:
              "An A/B test of the LLMClient: its prompt settings, the control, against variants that change some of them, side by side or split between chat sessions. Smarter reports which people liked better, and never applies the winner itself.",
          },
          feedback: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigFeedback" }, { type: "null" }],
            default: null,
            description:
              "How the people who chat with the LLMClient say whether they like an answer. Without it, the chat doesn't ask.",
          },
          interview: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of an Interview, a survey or a quiz, that the chat holds with each person before it chats freely. Smarter asks its steps, and the LLM chats once it is over.",
          },
          media: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigMedia" }, { type: "null" }],
            default: null,
            description:
              "Images, speech, transcription and attachments: lets the LLM create or edit an image and read a text aloud, and adds a microphone and file attachments to the chat. The manifest chooses each one's settings. Without it, the LLM makes no media, and the chat takes no recordings or files.",
          },
          memory: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigMemory" }, { type: "null" }],
            default: null,
            description:
              "Facts that a visitor tells the LLMClient, which it remembers in their later chat sessions. Only visitors whose page says that they agreed to it are remembered. Without it, Smarter remembers nothing between chat sessions.",
          },
          profile: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigProfile" }, { type: "null" }],
            default: null,
            description:
              "A profile of each visitor's tastes, learned from their likes and dislikes, that the LLMClient uses to choose what it shows them next. Only visitors whose page says that they agreed to it are profiled. Without it, Smarter keeps no profiles.",
          },
          prompt: {
            $ref: "#/$defs/SAMLLMClientSpecConfigPrompt",
            description:
              "The LLMClient's LLM provider, model and system prompt, the text of its chat, and where it is published.",
          },
          styles: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigStyles" }, { type: "null" }],
            default: null,
            description:
              "The look of the LLMClient's chat, in the Smarter workbench and on every page that embeds it: its logo, background image, fonts and colors. See https://docs.smarter.sh/smarter-resources/llmclient/styles.html",
          },
        },
        required: ["prompt"],
        title: "SAMLLMClientSpecConfig",
        type: "object",
      },
      SAMLLMClientSpecConfigActions: {
        description:
          'The actions that the LLM may take on its own: sending an email, or posting to Slack.\n\nExample:\n\n```\nactions:\n  email:\n    to:\n      - registrar@example.com\n    subjectPrefix: "[Stackademy]"\n  slack:\n    channel: registrar\n  maxPerConversation: 3\n```',
        properties: {
          email: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigActionsEmail" }, { type: "null" }],
            default: null,
            description:
              "Lets the LLM send an email, whose subject and text it writes, to the addresses that the manifest gives, through the platform's email service.",
          },
          maxPerConversation: {
            default: 3,
            description:
              "How many actions the LLM may take in one conversation, of every kind together. A call past it is refused. 3 by default, at most 20. Example: 1.",
            maximum: 20,
            minimum: 1,
            type: "integer",
          },
          slack: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigActionsSlack" }, { type: "null" }],
            default: null,
            description:
              "Lets the LLM post a message, whose text it writes, to the Slack channel that the manifest gives, one of those that the platform's operator allows.",
          },
        },
        title: "SAMLLMClientSpecConfigActions",
        type: "object",
      },
      SAMLLMClientSpecConfigActionsEmail: {
        description:
          'The recipients of the emails that the LLM may send.\n\nExample:\n\n```\nemail:\n  to:\n    - registrar@example.com\n  subjectPrefix: "[Stackademy]"\n```',
        properties: {
          subjectPrefix: {
            default: "",
            description:
              "Text that starts the subject of every email, before the LLM's, at most 60 characters. Example: '[Stackademy]'.",
            maxLength: 60,
            type: "string",
          },
          to: {
            description:
              "The addresses that every email goes to. The LLM can't change them. Example: ['registrar@example.com'].",
            items: { format: "email", type: "string" },
            minItems: 1,
            type: "array",
          },
        },
        required: ["to"],
        title: "SAMLLMClientSpecConfigActionsEmail",
        type: "object",
      },
      SAMLLMClientSpecConfigActionsSlack: {
        description:
          "The Slack channel to which the LLM may post.\n\nThe channel must be one of the platform's `SMARTER_SUBSYSTEM_SLACK_ACTION_CHANNELS`, which the operator lists:\nthe bot token is the platform's, so a manifest can't choose where it posts.\n\nExample:\n\n```\nslack:\n  channel: registrar\n```",
        properties: {
          channel: {
            description:
              "The Slack channel, by name, with or without its #, that every message goes to. It must be one of the channels that the platform's operator allows. The LLM can't change it. Example: 'registrar'.",
            maxLength: 80,
            minLength: 1,
            type: "string",
          },
        },
        required: ["channel"],
        title: "SAMLLMClientSpecConfigActionsSlack",
        type: "object",
      },
      SAMLLMClientSpecConfigAgents: {
        description:
          "The LLMClients that this one can call as tools, and how often.\n\nExample:\n\n```\nagents:\n  llmClients:\n    - name: stackademy_registrar\n  maxPerConversation: 3\n```",
        properties: {
          llmClients: {
            description:
              "The LLMClients that the LLM may ask, each as a tool, at most 10. Each answers with its own tools, guardrails and budgets, and is charged for its answer.",
            items: { $ref: "#/$defs/SAMLLMClientSpecConfigAgentsLLMClient" },
            maxItems: 10,
            minItems: 1,
            type: "array",
          },
          maxPerConversation: {
            default: 3,
            description:
              "How many questions the LLM may ask the LLMClients in one conversation, all of them together. A question past it is refused. 3 by default, at most 20. Example: 5.",
            maximum: 20,
            minimum: 1,
            type: "integer",
          },
        },
        required: ["llmClients"],
        title: "SAMLLMClientSpecConfigAgents",
        type: "object",
      },
      SAMLLMClientSpecConfigAgentsLLMClient: {
        description:
          "Another LLMClient, which this one can call as a tool.\n\nExample:\n\n```\n- name: stackademy_registrar\n  description: Knows the course catalog, and which courses have seats left.\n```",
        properties: {
          accountNumber: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The account that the LLMClient belongs to, e.g. a department's, which this LLMClient's owner must be able to read. Example: '2718-2818-0002'.",
          },
          description: {
            anyOf: [{ maxLength: 1000, type: "string" }, { type: "null" }],
            default: null,
            description:
              "What the LLM reads about the LLMClient, to decide when to ask it. The LLMClient's own description by default. Example: 'Knows which courses have seats left.'",
          },
          name: {
            description:
              "The name of the LLMClient that the LLM may ask. Without accountNumber, the nearest LLMClient of that name in the owner's account tree. Example: 'stackademy_registrar'.",
            minLength: 1,
            type: "string",
          },
        },
        required: ["name"],
        title: "SAMLLMClientSpecConfigAgentsLLMClient",
        type: "object",
      },
      SAMLLMClientSpecConfigApproval: {
        description:
          "The tool calls that wait for a person's approval, and who can give it.\n\nExample:\n\n```\napproval:\n  tools:\n    - issue_refund\n    - send_*\n  approvers:\n    - jane_doe\n  expiresAfterHours: 24\n```",
        properties: {
          approvers: {
            description:
              "The usernames of the users of the LLMClient's account who may approve or deny its calls. Without them, the account's admins may. Nobody approves their own request. Example: ['jane_doe'].",
            items: { type: "string" },
            type: "array",
          },
          expiresAfterHours: {
            default: 24,
            description:
              "How long a request waits for an approver before it expires, and its call is denied. 24 by default, at most 720. Example: 4.",
            maximum: 720,
            minimum: 1,
            type: "integer",
          },
          tools: {
            description:
              "Glob patterns of the names of the tools whose every call waits for an approver, whatever resource offers them: a plugin's name, an Extension's or an MCP server's tool. Example: ['issue_refund', 'send_*'].",
            items: { type: "string" },
            type: "array",
          },
        },
        title: "SAMLLMClientSpecConfigApproval",
        type: "object",
      },
      SAMLLMClientSpecConfigAuthentication: {
        description:
          "How an LLMClient identifies the people who chat with it.\n\nExample:\n\n```\nauthentication:\n  mode: optional\n  secret: my_chat_signing_secret\n```\n\nor, with an identity provider:\n\n```\nauthentication:\n  mode: required\n  issuer: https://login.example.com/\n  audience: my-application\n```",
        properties: {
          audience: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The audience of your users' tokens, their aud claim, e.g. your application's client id with the identity provider. A token for anyone else is refused. Required with issuer. Example: my-application.",
          },
          issuer: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The https url of the identity provider that issues your users' tokens, exactly as it is in their iss claim. Smarter reads the provider's public keys from its OpenID Connect configuration. Requires audience. Example: https://login.example.com/.",
          },
          mode: {
            default: "anonymous",
            description:
              "How the chat treats people who are not signed in. anonymous, the default: every chat session is anonymous. optional: a session is authenticated if the page that embeds the chat says who its user is, and anonymous otherwise. required: the chat answers only users whom the page identifies. Example: optional.",
            enum: ["anonymous", "optional", "required"],
            type: "string",
          },
          secret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of the Secret that your application's backend signs its users' tokens with, with the HS256 algorithm. Its value is at least 32 characters. Set either secret or issuer, unless mode is anonymous. Example: my_chat_signing_secret.",
          },
        },
        title: "SAMLLMClientSpecConfigAuthentication",
        type: "object",
      },
      SAMLLMClientSpecConfigCompaction: {
        description:
          "When the earlier turns of a long conversation are summarized, and by which model.\n\nExample:\n\n```\ncompaction:\n  maxContextTokens: 64000\n  threshold: 0.8\n  keepRecentTurns: 2\n  model: gpt-5-mini\n  instructions: Keep every course code and price that the student asked about.\n```",
        properties: {
          clearToolResults: {
            default: true,
            description:
              "Clears the results of old tool calls before anything is summarized: the LLM reads that the result was cleared, and may call the tool again. False keeps them until their turns are summarized. True by default. Example: false.",
            type: "boolean",
          },
          enabled: {
            default: true,
            description:
              "Compacts a long conversation before it passes the budget: the results of old tool calls are cleared, then the older turns are summarized. False cuts the oldest turns instead, without a summary. True by default. Example: false.",
            type: "boolean",
          },
          instructions: {
            anyOf: [{ maxLength: 2000, minLength: 1, type: "string" }, { type: "null" }],
            default: null,
            description:
              "What the summaries must keep, in addition to what every summary keeps: the person's goals, the facts and numbers they gave, the decisions, and what is still open. Example: 'Keep every course code and price that the student asked about.'",
          },
          keepRecentTurns: {
            default: 2,
            description:
              "How many of the latest turns (a person's message, and everything that answers it) a compaction keeps word for word, with their tool results. Fewer are kept when they alone pass the budget. 2 by default, at most 20. Example: 3.",
            maximum: 20,
            minimum: 1,
            type: "integer",
          },
          maxContextTokens: {
            anyOf: [{ maximum: 10000000, minimum: 2000, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "The most tokens of the conversation that one request sends the LLM. More keeps more of a long chat word for word, and costs more per prompt. The model's context window, less its answer's tokens, is the most that it can be. The platform's SMARTER_LLM_MAX_CONTEXT_TOKENS by default. At least 2000. Example: 64000.",
          },
          model: {
            anyOf: [{ maxLength: 255, minLength: 1, type: "string" }, { type: "null" }],
            default: null,
            description:
              "The model that writes the summaries, one of the LLMClient's Provider's models, e.g. a smaller and cheaper one. The LLMClient's own model by default. Example: 'gpt-5-mini'.",
          },
          threshold: {
            default: 0.8,
            description:
              "The share of maxContextTokens at which the conversation is compacted. 0.8 by default, from 0.5 to 0.95. Example: 0.75.",
            maximum: 0.95,
            minimum: 0.5,
            type: "number",
          },
        },
        title: "SAMLLMClientSpecConfigCompaction",
        type: "object",
      },
      SAMLLMClientSpecConfigExperiment: {
        description:
          "An A/B test, which compares variants of the LLMClient's prompt settings.\n\nExample:\n\n```\nexperiment:\n  name: luna_vs_sol\n  mode: split\n  variants:\n    - name: b\n      weight: 50\n      prompt:\n        defaultModel: gpt-6-sol\n        defaultTemperature: 0.3\n```",
        properties: {
          mode: {
            description:
              "'sideBySide': a share of the person's messages get two answers, the control's and a variant's, unnamed and in random order, and the person picks the better one. 'split': each new chat session is answered by the control or one variant, chosen by the variants' weights, and keeps it.",
            enum: ["sideBySide", "split"],
            type: "string",
          },
          name: {
            description:
              "The experiment's name. A new name starts a new experiment, whose results are counted from the start, and the old experiment's results stay readable. Example: luna_vs_sol.",
            maxLength: 50,
            type: "string",
          },
          sideBySide: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigExperimentSideBySide" }, { type: "null" }],
            default: null,
            description: "How many messages are answered twice. Only with a side-by-side experiment.",
          },
          variants: {
            description:
              "The variants that the control is compared with. Side by side, each sampled message compares the control with one of them, chosen at random.",
            items: { $ref: "#/$defs/SAMLLMClientSpecConfigExperimentVariant" },
            minItems: 1,
            type: "array",
          },
        },
        required: ["name", "mode", "variants"],
        title: "SAMLLMClientSpecConfigExperiment",
        type: "object",
      },
      SAMLLMClientSpecConfigExperimentPrompt: {
        description:
          "The prompt settings that a variant of an experiment changes.\n\nThe settings of `spec.config.prompt` that a variant changes. Every setting that it leaves out is the control's.\n\nExample:\n\n```\nprompt:\n  defaultModel: gpt-6-sol\n  defaultTemperature: 0.3\n```",
        properties: {
          defaultMaxTokens: {
            anyOf: [{ minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description: "The most tokens of the variant's answers. Example: 1024.",
          },
          defaultModel: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The variant's model. Example: gpt-6-sol.",
          },
          defaultSystemRole: {
            anyOf: [{ maxLength: 32768, type: "string" }, { type: "null" }],
            default: null,
            description: "The variant's system prompt, in place of the control's whole system prompt.",
          },
          defaultTemperature: {
            anyOf: [{ maximum: 1, minimum: 0, type: "number" }, { type: "null" }],
            default: null,
            description: "The variant's temperature. Example: 0.3.",
          },
          provider: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The variant's LLM provider. Example: openai.",
          },
        },
        title: "SAMLLMClientSpecConfigExperimentPrompt",
        type: "object",
      },
      SAMLLMClientSpecConfigExperimentSideBySide: {
        description:
          "How many messages of a side-by-side experiment are answered twice.\n\nExample:\n\n```\nsideBySide:\n  percent: 10\n```",
        properties: {
          percent: {
            default: 10,
            description:
              "The share of a person's messages, in percent, that get two answers to choose from. Each of them costs about twice as much as a message with one answer. 10 by default. Example: 10.",
            maximum: 100,
            minimum: 1,
            type: "integer",
          },
        },
        title: "SAMLLMClientSpecConfigExperimentSideBySide",
        type: "object",
      },
      SAMLLMClientSpecConfigExperimentVariant: {
        description:
          "One variant of an experiment, and its share of the conversations.\n\nExample:\n\n```\n- name: b\n  weight: 50\n  prompt:\n    defaultModel: gpt-6-sol\n```",
        properties: {
          name: {
            description: "The variant's name, which the report shows. Any name but 'a', the control's. Example: b.",
            maxLength: 50,
            type: "string",
          },
          prompt: {
            $ref: "#/$defs/SAMLLMClientSpecConfigExperimentPrompt",
            description:
              "The settings of spec.config.prompt that the variant changes: provider, defaultModel, defaultSystemRole, defaultTemperature and defaultMaxTokens.",
          },
          weight: {
            anyOf: [{ maximum: 99, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "The percentage of new chat sessions that the variant answers. The control answers the rest. Only in a split experiment. Example: 50.",
          },
        },
        required: ["name", "prompt"],
        title: "SAMLLMClientSpecConfigExperimentVariant",
        type: "object",
      },
      SAMLLMClientSpecConfigFeedback: {
        description:
          "How a person rates the LLM's answers.\n\nExample:\n\n```\nfeedback:\n  buttons: true\n  swipe: true\n```",
        properties: {
          buttons: {
            default: false,
            description:
              "Shows a like and a dislike button beneath each of the LLM's answers. False by default. Example: true.",
            type: "boolean",
          },
          swipe: {
            default: false,
            description:
              "Lets people drag one of the LLM's answers to the right to like it, or to the left to dislike it, with a finger or a pen. A mouse's drag selects text, so a device whose main pointer is a mouse shows the buttons instead. Turn on buttons too, for the people who use a screen reader on a phone. False by default. Example: true.",
            type: "boolean",
          },
        },
        title: "SAMLLMClientSpecConfigFeedback",
        type: "object",
      },
      SAMLLMClientSpecConfigMedia: {
        description:
          "The images, speech, transcription and attachments of a chat.\n\nExample:\n\n```\nmedia:\n  images:\n    size: 1024x1024\n    quality: low\n  speech:\n    voice: alloy\n  transcription: {}\n  attachments: {}\n  maxPerConversation: 3\n```",
        properties: {
          attachments: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigMediaAttachments" }, { type: "null" }],
            default: null,
            description:
              "Lets the person attach files to their messages: images, which the LLM sees, and documents and recordings, whose text it reads.",
          },
          images: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigMediaImages" }, { type: "null" }],
            default: null,
            description:
              "Lets the LLM create an image, or edit an image that the person uploaded or that it created, from a description that it writes.",
          },
          maxPerConversation: {
            default: 3,
            description:
              "How many images and recordings the LLM may make in one conversation, of every kind together. A call past it is refused. Transcriptions and attachments don't count. 3 by default, at most 20. Example: 5.",
            maximum: 20,
            minimum: 1,
            type: "integer",
          },
          speech: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigMediaSpeech" }, { type: "null" }],
            default: null,
            description: "Lets the LLM read a text that it writes aloud, as a recording that the chat plays.",
          },
          transcription: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientSpecConfigMediaTranscription" }, { type: "null" }],
            default: null,
            description: "Adds a microphone to the chat, whose recording becomes the text of the person's message.",
          },
        },
        title: "SAMLLMClientSpecConfigMedia",
        type: "object",
      },
      SAMLLMClientSpecConfigMediaAttachments: {
        description:
          "The files that a person can attach to a message.\n\nIt lets the person attach files to their messages. The LLM sees an image, which takes a model that reads images, and\nreads the text of a document: a PDF, an office document, an email, or any file of text, e.g. a CSV, SQL or Python\nfile. With `transcription`, it also reads what is said in a recording.\n\nExample:\n\n```\nattachments:\n  maxPerConversation: 50\n```",
        properties: {
          maxPerConversation: {
            default: 50,
            description:
              "How many files the person may attach in one conversation. 50 by default, at most 200. Example: 50.",
            maximum: 200,
            minimum: 1,
            type: "integer",
          },
        },
        title: "SAMLLMClientSpecConfigMediaAttachments",
        type: "object",
      },
      SAMLLMClientSpecConfigMediaImages: {
        description:
          "The model, size and quality of the images that the LLM creates.\n\nExample:\n\n```\nimages:\n  model: gpt-image-2\n  size: 1024x1024\n  quality: low\n```",
        properties: {
          model: {
            default: "gpt-image-2",
            description: "The image model, one that the provider lists. Example: 'gpt-image-2'.",
            maxLength: 255,
            minLength: 1,
            type: "string",
          },
          provider: {
            anyOf: [{ maxLength: 255, minLength: 1, type: "string" }, { type: "null" }],
            default: null,
            description:
              "The Provider that creates the images, one that speaks OpenAI's api. The LLMClient's own provider by default. Example: 'openai'.",
          },
          quality: {
            default: "low",
            description:
              "The quality of every image: low, medium, high, or auto. A higher quality takes longer, and costs more. Example: 'low'.",
            enum: ["auto", "low", "medium", "high"],
            type: "string",
          },
          size: {
            default: "1024x1024",
            description:
              "The size of every image: 1024x1024, 1536x1024 (landscape), 1024x1536 (portrait), or auto, the model's choice. Example: '1024x1024'.",
            enum: ["auto", "1024x1024", "1536x1024", "1024x1536"],
            type: "string",
          },
        },
        title: "SAMLLMClientSpecConfigMediaImages",
        type: "object",
      },
      SAMLLMClientSpecConfigMediaSpeech: {
        description:
          "The model and voice that read a text aloud.\n\nExample:\n\n```\nspeech:\n  model: gpt-audio-mini\n  voice: alloy\n```",
        properties: {
          model: {
            default: "gpt-audio-mini",
            description:
              "A chat model that answers with audio, one that the provider lists. Example: 'gpt-audio-mini'.",
            maxLength: 255,
            minLength: 1,
            type: "string",
          },
          provider: {
            anyOf: [{ maxLength: 255, minLength: 1, type: "string" }, { type: "null" }],
            default: null,
            description:
              "The Provider that reads the texts aloud, one that speaks OpenAI's api. The LLMClient's own provider by default. Example: 'openai'.",
          },
          voice: {
            default: "alloy",
            description: "The voice, one of the model's. Example: 'alloy'.",
            maxLength: 255,
            minLength: 1,
            type: "string",
          },
        },
        title: "SAMLLMClientSpecConfigMediaSpeech",
        type: "object",
      },
      SAMLLMClientSpecConfigMediaTranscription: {
        description:
          "The model that converts a person's speech to text.\n\nIt adds a microphone to the chat. The person's recording is turned into text, which they can read and change\nbefore they send it.\n\nExample:\n\n```\ntranscription:\n  model: gpt-transcribe\n```",
        properties: {
          model: {
            default: "gpt-transcribe",
            description: "The transcription model, one that the provider lists. Example: 'gpt-transcribe'.",
            maxLength: 255,
            minLength: 1,
            type: "string",
          },
          provider: {
            anyOf: [{ maxLength: 255, minLength: 1, type: "string" }, { type: "null" }],
            default: null,
            description:
              "The Provider that transcribes the recordings, one that speaks OpenAI's api. The LLMClient's own provider by default. Example: 'openai'.",
          },
        },
        title: "SAMLLMClientSpecConfigMediaTranscription",
        type: "object",
      },
      SAMLLMClientSpecConfigMemory: {
        description:
          "What an LLMClient remembers about a person between conversations.\n\nExample:\n\n```\nmemory:\n  enabled: true\n  maxMemories: 50\n```",
        properties: {
          enabled: {
            default: false,
            description:
              "Lets the LLM remember facts that a visitor tells it, and read them in the visitor's later chat sessions. Smarter remembers a visitor only when the page that embeds the chat says that they agreed to it. False by default. Example: true.",
            type: "boolean",
          },
          maxMemories: {
            default: 50,
            description:
              "How many of a visitor's facts, the newest, the LLM reads in each prompt. Older facts are deleted when a new one is saved. 50 by default, at most 200. Example: 20.",
            maximum: 200,
            minimum: 1,
            type: "integer",
          },
        },
        title: "SAMLLMClientSpecConfigMemory",
        type: "object",
      },
      SAMLLMClientSpecConfigProfile: {
        description:
          "What an LLMClient learns about each person's preferences, and for how long it keeps it.\n\nExample:\n\n```\nprofile:\n  enabled: true\n  retentionDays: 90\n  rankedTools:\n    - generate_image\n```",
        properties: {
          enabled: {
            default: false,
            description:
              "Builds a profile of each visitor's tastes from their likes and dislikes, and uses it to choose what the LLMClient shows them next. Smarter profiles a visitor only when the page that embeds the chat says that they agreed to it. Needs spec.config.feedback's buttons or swipe. False by default. Example: true.",
            type: "boolean",
          },
          rankedTools: {
            description:
              "The names of tools whose parameters the profile ranks, in addition to the tools that only read, e.g. an MCP tool that creates an image. The LLM is told which values a visitor liked, and chooses for itself. Example: ['generate_image'].",
            items: { type: "string" },
            maxItems: 20,
            type: "array",
          },
          retentionDays: {
            default: 90,
            description:
              "How many days after a visitor's last visit Smarter keeps their profile. 90 by default, at most 730. Example: 30.",
            maximum: 730,
            minimum: 1,
            type: "integer",
          },
        },
        title: "SAMLLMClientSpecConfigProfile",
        type: "object",
      },
      SAMLLMClientSpecConfigPrompt: {
        description:
          "The model and system prompt of an LLMClient, the text of its chat, and where it is published.\n\nWhat the LLMClient is and does: its LLM provider, model and system prompt, the text of its chat\n(its name, welcome message, example prompts and placeholder), and where it is published.",
        properties: {
          allowedOrigins: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "The origins of the web pages that may call this llmclient from a browser, with the @smarter.sh/ui-chat React component, in addition to those that the Smarter installation allows. An origin is a scheme, a host and an optional port, without a path or a wildcard. Example: ['https://www.example.com', 'http://localhost:5173'].",
          },
          appAssistant: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the assistant, which the chat shows beside its answers. Example: 'Joe'.",
          },
          appExamplePrompts: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "A few short prompts that the chat suggests at the start of a conversation, to show what the LLMClient can do. Example: ['How do I get a refund?', 'What is the return policy?'].",
          },
          appFileAttachment: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: true,
            description:
              "Whether the LLMClient accepts file attachments, for clients that read this setting. Smarter Chat reads config.media.attachments instead. Defaults to true.",
          },
          appInfoUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The URL of a page about the LLMClient, for clients that show a link to one.",
          },
          appName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the application, which the chat shows. Example: 'Sales Support'.",
          },
          appPlaceholder: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The text that the message box shows while it is empty. Example: 'Ask me anything...'",
          },
          appWelcomeMessage: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The message with which the chat greets the person. Example: 'Hello! How can I help you with your order?'",
          },
          customDomain: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientCustomDomain" }, { type: "null" }],
            default: null,
            description: "The custom domain on which the LLMClient is published, e.g. example.com.",
          },
          defaultMaxTokens: {
            anyOf: [{ exclusiveMinimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "The largest number of tokens in each of the LLM's answers. The most that a model accepts is in its provider's documentation. Defaults to 2048.",
          },
          defaultModel: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The model that answers. Defaults to gpt-6-luna.",
          },
          defaultReasoningEffort: {
            anyOf: [{ enum: ["none", "minimal", "low", "medium", "high", "xhigh"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "How much a reasoning model reasons before it answers: none, minimal, low, medium, high or xhigh. When it is not set, the model reasons at its own default effort. Each model supports some of these values, and models that don't reason, e.g. gpt-4o, support none of them: an effort that the model doesn't support is left out, with a warning in the chat's sandbox mode. Some models use function tools only with none, e.g. gpt-6-luna, so the requests that offer the llmclient's tools use none, and the final answer uses this effort. A reasoning model ignores defaultTemperature at any effort but none. Example: high.",
          },
          defaultSystemRole: {
            anyOf: [{ maxLength: 32768, type: "string" }, { type: "null" }],
            default: null,
            description:
              "The system prompt: the instructions that tell the LLM who it is and how to answer. It is sent with every message, so its tokens count towards the cost of each one. At most 32768 characters. Defaults to:\nYou are a helpful llmclient. When given the opportunity to utilize function calling, you should always do so. This will allow you to provide the best possible responses to the user. If you are unable to provide a response, you should prompt the user for more information. If you are still unable to provide a response, you should inform the user that you are unable to help them at this time.",
          },
          defaultTemperature: {
            anyOf: [{ maximum: 1, minimum: 0, type: "number" }, { type: "null" }],
            default: null,
            description:
              "How much the LLM's answers vary, from 0 to 1. Low values suit factual answers, and high values suit creative ones. Defaults to 1.0.",
          },
          deployed: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: null,
            description:
              "Whether the llmclient is deployed. Deployed means that the llmclient is available for use outside the Smarter Prompt Engineer Workbench, at its own url. true deploys it and false undeploys it, as smarter deploy and smarter undeploy do. Leave it out to keep the llmclient's deployed state as it is, e.g. when a deployed llmclient's manifest is applied again.",
          },
          provider: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Provider whose LLM answers, e.g. openai.",
          },
          staffOnly: {
            default: false,
            description:
              "Whether only the platform's own staff may see and use the llmclient: the staff users of the Smarter account that runs the platform, not the admins of other accounts. Defaults to False. A staff-only llmclient is in no other user's lists, workbench or apis, including at its deployed url, and only the platform's staff may apply one. Use it for an llmclient whose tools read what only staff may see, e.g. one with the smarter_operations MCPClient, of the MCPServer's staff-only tools.",
            type: "boolean",
          },
          subdomain: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The first label of the hostname at which the LLMClient is published. Example: support, in https://support.3141-5926-5359.api.example.com.",
          },
        },
        title: "SAMLLMClientSpecConfigPrompt",
        type: "object",
      },
      SAMLLMClientSpecConfigStyles: {
        description:
          "The colors, fonts and spacing of an LLMClient's chat.\n\nThe look of Smarter Chat for this LLMClient. Every setting is optional. See the module's docstring.",
        properties: {
          appBackgroundImageSize: {
            anyOf: [{ enum: ["cover", "contain", "auto"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "How the background image fills the conversation: 'cover' (the default) fills it and crops the image's edges, 'contain' shows the whole image, and 'auto' shows the image at its own size, repeated like tiles.",
          },
          appBackgroundImageUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The url of an image that is displayed behind the conversation. Choose a quiet image, so that the messages stay readable, or tint it with a semi-transparent messageList.backgroundColor. Example: 'https://cdn.example.com/images/background.png'.",
          },
          appLogoUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The url of the LLMClient's logo, a square image that is displayed in a circle at the left of the chat's header, and on the LLMClient's card in the web console. chatscope's Avatar. Example: 'https://cdn.example.com/images/logo.png'.",
          },
          assistantAvatarUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The url of a small square picture, displayed in a circle beside each of the assistant's messages. chatscope's Message Avatar. Example: 'https://cdn.example.com/images/assistant.png'.",
          },
          borderRadius: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "How round the corners of the message bubbles and of the message input box are. '0' is square. chatscope's $default-border-radius. Example: '0.7em' (the default) or '18px'.",
          },
          buttons: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesButtons" }, { type: "null" }],
            default: null,
            description: "The chat's buttons.",
          },
          conversationHeader: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesConversationHeader" }, { type: "null" }],
            default: null,
            description: "The bar at the top of the chat.",
          },
          fontFamily: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The chat's fonts, the first that the visitor's browser has, in order. chatscope's $default-font-family. Example: '\"Fredoka\", system-ui, sans-serif'.",
          },
          fontSize: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The size of the chat's text, of which every other size is a proportion. chatscope's $main-container-font-size. Example: '16px' or '1.1rem'.",
          },
          googleFont: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of a font from https://fonts.google.com, which the chat downloads. When fontFamily is not set, the chat uses this font. Example: 'Fredoka'.",
          },
          incomingMessage: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesMessage" }, { type: "null" }],
            default: null,
            description: "The assistant's message bubbles, on the left.",
          },
          mainContainer: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesMainContainer" }, { type: "null" }],
            default: null,
            description: "The frame around the whole chat.",
          },
          messageInput: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesMessageInput" }, { type: "null" }],
            default: null,
            description: "The box in which the user types.",
          },
          messageList: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesMessageList" }, { type: "null" }],
            default: null,
            description: "The area that holds the conversation.",
          },
          outgoingMessage: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesMessage" }, { type: "null" }],
            default: null,
            description: "The user's message bubbles, on the right.",
          },
          typingIndicator: {
            anyOf: [{ $ref: "#/$defs/SAMLLMClientStylesTypingIndicator" }, { type: "null" }],
            default: null,
            description: "The indicator that the assistant is answering.",
          },
          userAvatarUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The url of a small square picture, displayed in a circle beside each of the user's messages. chatscope's Message Avatar. Example: 'https://cdn.example.com/images/user.png'.",
          },
        },
        title: "SAMLLMClientSpecConfigStyles",
        type: "object",
      },
      SAMLLMClientStatus: {
        description: "The owner of an LLMClient, whether it is deployed, and the URLs at which it answers.",
        properties: {
          accountNumber: { description: "The account number of the LLMClient's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          customUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description:
              "The URL at which the LLMClient answers on its custom domain, if it has a verified one. Read only.",
          },
          defaultHost: {
            description: "The hostname of the LLMClient on the platform's own domain. Read only.",
            type: "string",
          },
          defaultUrl: {
            description:
              "The URL at which the LLMClient answers on the platform's own domain once it is deployed. Read only.",
            type: "string",
          },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          deployed: { description: "Whether the LLMClient is deployed. Read only.", type: "boolean" },
          dnsVerificationStatus: {
            description: "Whether the DNS records of the LLMClient's hostname have been verified. Read only.",
            type: "string",
          },
          hostname: {
            description:
              "The hostname in use: that of the custom domain or defaultHost when the LLMClient is deployed, and otherwise sandboxHost. Read only.",
            type: "string",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          sandboxHost: {
            description:
              "The hostname of the web console, where the LLMClient can be tested before it is deployed. Read only.",
            type: "string",
          },
          sandboxUrl: {
            description: "The URL of the LLMClient's test page in the web console. Read only.",
            type: "string",
          },
          url: {
            description:
              "The URL in use: customUrl or defaultUrl when the LLMClient is deployed, and otherwise sandboxUrl. Read only.",
            type: "string",
          },
          urlChatConfig: {
            description: "The URL of the API from which the chat reads its configuration. Read only.",
            type: "string",
          },
          urlChatapp: {
            description: "Deprecated. The URL of the LLMClient's chat page in the web console. Read only.",
            type: "string",
          },
          urlLLMClient: {
            description: "The URL of the API to which the chat sends prompts. Read only.",
            type: "string",
          },
          username: { description: "The username of the LLMClient's owner. Read only.", type: "string" },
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
          "`spec.config.styles.buttons`: the send and attach buttons, on the message input.\n\nThe header's buttons take the header's text color, `conversationHeader.color`, so that\nthey contrast with the header, whose background is usually the opposite of the input's.\n\nchatscope's `Button`, class `.cs-button`.",
        properties: {
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the send and attach buttons' icons, on the message input. The header's buttons use conversationHeader.color, or this color if it is not set. chatscope's $button-color. Example: '#6ea9d7'.",
          },
        },
        title: "SAMLLMClientStylesButtons",
        type: "object",
      },
      SAMLLMClientStylesConversationHeader: {
        description:
          "`spec.config.styles.conversationHeader`: the bar at the top of the chat.\n\nIt holds the logo, the LLMClient's name, its model, and the buttons. chatscope's\n`ConversationHeader`, class `.cs-conversation-header`.",
        properties: {
          backgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The header's background color. chatscope's $conversation-header-bg-color. Example: '#1b1f3b'.",
          },
          borderColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the line under the header. chatscope's $conversation-header-border-bottom. Example: '#ff5733'.",
          },
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the LLMClient's name, and of the header's buttons: new chat, show or hide the Console, sandbox or production, and Docs. Choose a color that contrasts with backgroundColor. chatscope's $conversation-header-user-name-color. Example: '#ffffff'.",
          },
          infoColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the line under the name, which names the LLM provider and model. chatscope's $conversation-header-info-color. Example: '#c0c4e0'.",
          },
        },
        title: "SAMLLMClientStylesConversationHeader",
        type: "object",
      },
      SAMLLMClientStylesMainContainer: {
        description:
          "`spec.config.styles.mainContainer`: the frame around the whole chat.\n\nchatscope's `MainContainer`, class `.cs-main-container`.",
        properties: {
          backgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The color behind the whole chat. chatscope's $main-container-bg-color. Example: '#ffffff'.",
          },
          borderColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the line around the chat. chatscope's $main-container-border. Example: '#ff5733'.",
          },
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The default text color of the chat. chatscope's $main-container-color. Example: '#212121'.",
          },
        },
        title: "SAMLLMClientStylesMainContainer",
        type: "object",
      },
      SAMLLMClientStylesMessage: {
        description:
          "`spec.config.styles.incomingMessage` and `outgoingMessage`: the message bubbles.\n\nIncoming messages are the assistant's, on the left. Outgoing messages are the user's, on the\nright. chatscope's `Message`, classes `.cs-message--incoming` and `.cs-message--outgoing`.",
        properties: {
          backgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The bubble's color. chatscope's $message-content-incoming-bg-color and $message-content-outgoing-bg-color. Example: '#c6e3fa'.",
          },
          borderColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The color of a thin line around the bubble, which has none by default. Example: '#6ea9d7'.",
          },
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the text in the bubble. chatscope's $message-content-incoming-color and $message-content-outgoing-color. Example: '#212121'.",
          },
          linkColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The color of links in the bubble. Example: '#0b57d0'.",
          },
        },
        title: "SAMLLMClientStylesMessage",
        type: "object",
      },
      SAMLLMClientStylesMessageInput: {
        description:
          "`spec.config.styles.messageInput`: the box at the bottom, in which the user types.\n\nchatscope's `MessageInput`, class `.cs-message-input`.",
        properties: {
          backgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the strip around the box. chatscope's $message-input-bg-color. Example: '#ffffff'.",
          },
          borderColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the line above the box. chatscope's $chat-container-message-input-border-top. Example: '#d1dbe3'.",
          },
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the text that the user types. chatscope's $message-input-content-editor-color. Example: '#212121'.",
          },
          editorBackgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the box itself. chatscope's $message-input-content-editor-wrapper-bg-color. Example: '#c6e3fa'.",
          },
          placeholderColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the placeholder, the hint in the empty box (spec.config.prompt.appPlaceholder). chatscope's $message-input-placeholder-color. Example: '#9e9e9e'.",
          },
        },
        title: "SAMLLMClientStylesMessageInput",
        type: "object",
      },
      SAMLLMClientStylesMessageList: {
        description:
          "`spec.config.styles.messageList`: the scrolling area that holds the conversation.\n\nIt is painted over `appBackgroundImageUrl`, so a semi-transparent `backgroundColor` tints the\nimage. chatscope's `MessageList`, class `.cs-message-list`.",
        properties: {
          backgroundColor: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the conversation's background. Over a background image, use a semi-transparent color, such as 'rgba(255, 255, 255, 0.6)', which tints the image. chatscope's $message-list-bg-color. Example: '#f6fbff'.",
          },
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of text in the conversation outside of the messages, such as the typing indicator's. chatscope's $message-list-color. Example: '#212121'.",
          },
        },
        title: "SAMLLMClientStylesMessageList",
        type: "object",
      },
      SAMLLMClientStylesTypingIndicator: {
        description:
          '`spec.config.styles.typingIndicator`: "Assistant is typing", and its dots, while the LLM answers.\n\nchatscope\'s `TypingIndicator`, class `.cs-typing-indicator`.',
        properties: {
          color: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The color of the text and of the animated dots. chatscope's $typing-indicator-text-color and $typing-indicator-dot-bg-color. Example: '#6ea9d7'.",
          },
        },
        title: "SAMLLMClientStylesTypingIndicator",
        type: "object",
      },
    },
    description: "The manifest of an LLMClient: an AI application, made of an LLM, its instructions and its tools.",
    externalDocs: {
      description: "The documentation of LLMClient.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-llmclient.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMLLMClientMetadata",
        description: "The name, description, version, tags and annotations of the LLMClient.",
      },
      spec: { $ref: "#/$defs/SAMLLMClientSpec", description: "The settings of the LLMClient." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMLLMClientStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the LLMClient. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMLLMClient",
    type: "object",
  },
  LLMHost: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMLLMHostEngineConfig: {
        description:
          "The inference server that runs the model.\n\nThe common settings, e.g. `contextLength`, are translated into each engine's own\narguments, e.g. vLLM's `--max-model-len` and llama.cpp's `--ctx-size`. `args` and\n`env` are passed to the engine as they are, for everything else.",
        properties: {
          apiFormat: {
            default: "openai_compatible",
            description:
              "The format of the API that the server offers. One of: ['openai_compatible', 'huggingface', 'ollama_native', 'custom'].",
            enum: ["openai_compatible", "huggingface", "ollama_native", "custom"],
            type: "string",
          },
          args: {
            description: "Additional command-line arguments for the server, passed to it unchanged.",
            items: { type: "string" },
            type: "array",
          },
          command: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description: "The command that replaces the image's entrypoint. Used with custom engines.",
          },
          contextLength: {
            anyOf: [{ minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description: "The largest context for which the server allocates memory, in tokens.",
          },
          dtype: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The number format in which the weights are loaded, e.g. auto, bfloat16 or float16.",
          },
          env: {
            additionalProperties: { type: "string" },
            description: "Additional environment variables for the server.",
            type: "object",
          },
          gpuMemoryUtilization: {
            anyOf: [{ exclusiveMinimum: 0, maximum: 1, type: "number" }, { type: "null" }],
            default: null,
            description: "The fraction of the GPU's memory that the server may use, from 0 to 1.",
          },
          image: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The container image. Defaults to the engine's official image. Pin a version in production. Required for custom.",
          },
          maxConcurrentRequests: {
            anyOf: [{ minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description: "The number of requests that one replica serves at the same time.",
          },
          name: {
            description:
              "The inference server that runs the model. One of: ['vllm', 'tgi', 'sglang', 'llama_cpp', 'ollama', 'tei', 'custom'].",
            enum: ["vllm", "tgi", "sglang", "llama_cpp", "ollama", "tei", "custom"],
            type: "string",
          },
          port: {
            anyOf: [{ maximum: 65535, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description: "The container port. Defaults to the engine's port. Required for custom.",
          },
          tensorParallelSize: {
            anyOf: [{ maximum: 16, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description: "The number of GPUs across which each replica splits the model.",
          },
          trustRemoteCode: {
            default: false,
            description:
              "Whether to run Python code from the model's repository. Enable it only for repositories that you trust.",
            type: "boolean",
          },
        },
        required: ["name"],
        title: "SAMLLMHostEngineConfig",
        type: "object",
      },
      SAMLLMHostHealthCheck: {
        description: "The Kubernetes probes that decide when a replica is ready.",
        properties: {
          path: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The HTTP health path. Defaults to the engine's, e.g. /health.",
          },
          periodSeconds: {
            default: 10,
            description: "The number of seconds between probes.",
            maximum: 300,
            minimum: 1,
            type: "integer",
          },
          startupTimeoutSeconds: {
            default: 3600,
            description:
              "The time the server has to download and load the weights before it is restarted. Large models need more.",
            maximum: 21600,
            minimum: 60,
            type: "integer",
          },
        },
        title: "SAMLLMHostHealthCheck",
        type: "object",
      },
      SAMLLMHostMetadata: {
        description: "The `metadata` of an LLMHost: the name and description of a self-hosted model.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMLLMHostMetadata",
        type: "object",
      },
      SAMLLMHostModel: {
        description: "The model that an LLMHost serves, and the source of its weights.",
        properties: {
          architecture: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The architecture of the model, e.g. llama, qwen3 or gemma3.",
          },
          capabilities: {
            $ref: "#/$defs/SAMLLMHostModelCapabilities",
            description: "The features that the model supports, such as tool calls or images. Informational.",
          },
          contextWindow: {
            anyOf: [{ minimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description: "The largest context that the model supports, in tokens.",
          },
          embeddingDimensions: {
            anyOf: [{ minimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description: "The number of dimensions of the vectors that an embedding model returns.",
          },
          file: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "A single weights file within the repository, e.g. a GGUF file for llama_cpp. For ollama with a Hugging Face source, the quantization tag, e.g. Q4_K_M.",
          },
          license: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The license of the model's weights, e.g. apache-2.0.",
          },
          parameterCount: {
            anyOf: [{ minimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description: "The number of parameters of the model.",
          },
          quantization: {
            default: "none",
            description:
              "The precision of the weights. One of: ['none', 'fp32', 'fp16', 'bf16', 'fp8', 'mxfp4', 'int8', 'int4', 'gguf', 'awq', 'gptq'].",
            enum: ["none", "fp32", "fp16", "bf16", "fp8", "mxfp4", "int8", "int4", "gguf", "awq", "gptq"],
            type: "string",
          },
          repository: {
            description:
              "The model, in the source's terms: a Hugging Face repository id, e.g. Qwen/Qwen3-8B; an Ollama tag, e.g. llama3.1:8b; an S3 prefix, e.g. s3://bucket/models/qwen3; a URL; or, for pvc, a path within the volume.",
            type: "string",
          },
          revision: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "A Hugging Face branch, tag or commit SHA. Pin a commit SHA for reproducible deployments. Defaults to main.",
          },
          servedName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The model name that clients send in their requests. Defaults to the LLMHost's name. Ollama always uses repository.",
          },
          source: {
            default: "huggingface",
            description: "Where the weights come from. One of: ['huggingface', 'ollama', 's3', 'url', 'pvc'].",
            enum: ["huggingface", "ollama", "s3", "url", "pvc"],
            type: "string",
          },
          task: {
            default: "text-generation",
            description: "The task that the model performs. One of: ['text-generation', 'embedding'].",
            enum: ["text-generation", "embedding"],
            type: "string",
          },
          tokenSecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of a Smarter Secret with a Hugging Face access token, for gated models, e.g. Llama and Gemma. You must also accept the model's license on huggingface.co.",
          },
        },
        required: ["repository"],
        title: "SAMLLMHostModel",
        type: "object",
      },
      SAMLLMHostModelCapabilities: {
        description:
          "The features that a model supports, such as tool calls or images.\n\nInformational, for discovery and for the LLMClients that use it.",
        properties: {
          functionCalling: {
            default: false,
            description:
              "Whether the model supports tool calls. Some engines also require args, e.g. vLLM's --enable-auto-tool-choice and --tool-call-parser.",
            type: "boolean",
          },
          reasoning: { default: false, description: "Whether the model reasons before it answers.", type: "boolean" },
          streaming: { default: true, description: "Whether the model can stream its responses.", type: "boolean" },
          vision: { default: false, description: "Whether the model accepts images.", type: "boolean" },
        },
        title: "SAMLLMHostModelCapabilities",
        type: "object",
      },
      SAMLLMHostNetwork: {
        description:
          "How clients reach an LLMHost.\n\nIt is always reachable inside the cluster, at its Service. With `ingress`, it is also\nreachable at `https://<hostname>`, with a TLS certificate from cert-manager. A public\nendpoint requires an API key, unless `allowUnauthenticated`.",
        properties: {
          allowUnauthenticated: {
            default: false,
            description:
              "Whether to permit an Ingress for an engine that does not authenticate requests, e.g. tgi or ollama. Anyone who knows the hostname can then use the model.",
            type: "boolean",
          },
          apiKeySecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of a Smarter Secret with the API key that clients must send as a Bearer token. If omitted, Smarter generates one when the LLMHost is launched, and stores it in the Secret llmhost_<name>_api_key.",
          },
          hostname: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The Ingress hostname. Defaults to <name>.llmhost.<account number>.<environment API domain>.",
          },
          ingress: {
            default: false,
            description: "Whether to create an Ingress, which makes the LLMHost reachable from outside the cluster.",
            type: "boolean",
          },
        },
        title: "SAMLLMHostNetwork",
        type: "object",
      },
      SAMLLMHostResources: {
        description:
          "The GPUs, CPU and memory that each replica, one pod, requests.\n\nThese are the pod's resource requests, not a node's capacity. They must fit a node of the\nLLMHost's compute, which also determines the GPU model.",
        properties: {
          cpu: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The CPU request of each pod, e.g. 4 or 3500m.",
          },
          gpuCount: {
            default: 0,
            description: "The number of GPUs of each replica. With 0, the model runs on the CPU.",
            maximum: 16,
            minimum: 0,
            type: "integer",
          },
          gpuResource: {
            default: "nvidia.com/gpu",
            description: "The Kubernetes extended resource that represents a GPU, e.g. nvidia.com/gpu.",
            type: "string",
          },
          memory: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The memory request and limit of each pod, e.g. 24Gi.",
          },
          nodeSelector: {
            additionalProperties: { type: "string" },
            description: "Additional labels that a node must have for the pods to run on it.",
            type: "object",
          },
          serviceAccountName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The Kubernetes service account of the pods, e.g. one whose IAM role can read an S3 model source.",
          },
          shmSize: {
            default: "8Gi",
            description: "The size of the shared memory volume, /dev/shm, of each pod.",
            type: "string",
          },
          tolerations: {
            description:
              "The Kubernetes tolerations of the pods. If gpuCount is more than 0, a toleration of the gpuResource taint is added.",
            items: { additionalProperties: true, type: "object" },
            type: "array",
          },
          vramRequiredGb: {
            anyOf: [{ minimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description: "The GPU memory that the model requires, in GB. Informational.",
          },
        },
        title: "SAMLLMHostResources",
        type: "object",
      },
      SAMLLMHostScaling: {
        description: "The number of replicas that serve the model.",
        properties: {
          replicas: {
            default: 1,
            description:
              "The number of replicas. More than one requires the storage.accessMode ReadWriteMany or ReadOnlyMany.",
            maximum: 16,
            minimum: 1,
            type: "integer",
          },
        },
        title: "SAMLLMHostScaling",
        type: "object",
      },
      SAMLLMHostSpec: {
        description:
          "The `spec` of an LLMHost manifest: the model, the server that runs it, and the resources that it needs.",
        properties: {
          compute: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The LLMHostCompute that the LLMHost runs on, e.g. gpu_l4_1x. Defaults to the cheapest one that its resources fit.",
          },
          engine: { $ref: "#/$defs/SAMLLMHostEngineConfig", description: "The inference server that runs the model." },
          healthCheck: {
            $ref: "#/$defs/SAMLLMHostHealthCheck",
            description: "The probes that decide when a replica is ready.",
          },
          model: { $ref: "#/$defs/SAMLLMHostModel", description: "The model to serve, and the source of its weights." },
          network: { $ref: "#/$defs/SAMLLMHostNetwork", description: "How clients reach the LLMHost." },
          resources: { $ref: "#/$defs/SAMLLMHostResources", description: "The GPUs, CPU and memory of each replica." },
          scaling: { $ref: "#/$defs/SAMLLMHostScaling" },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
          storage: { $ref: "#/$defs/SAMLLMHostStorage", description: "The volume that holds the model's weights." },
        },
        required: ["model", "engine"],
        title: "SAMLLMHostSpec",
        type: "object",
      },
      SAMLLMHostStatus: {
        description:
          "The state, address and cost of an LLMHost.\n\nRead only. Besides ownership, it reports the LLMHost's lifecycle state, where it can be\nreached, and its accumulated cost, as of its most recent status check.",
        properties: {
          accountNumber: { description: "The account number of the LLMHost's owner. Read only.", type: "string" },
          apiKeySecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Secret that holds the LLMHost's API key, if it has one. Read only.",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          deployedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the LLMHost was last deployed. Read only.",
          },
          endpoint: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The base URL at which programs in the cluster, such as LLMClients, reach the LLMHost. Read only.",
          },
          estimatedCost: {
            anyOf: [{ type: "number" }, { type: "string" }, { type: "null" }],
            default: null,
            description:
              "The estimated cost since deployedAt: uptimeHours, times replicas, times each replica's share of the price of its node. Read only.",
          },
          healthy: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: null,
            description: "Whether the last health check succeeded. Read only.",
          },
          hostStatus: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The lifecycle state, e.g. pending, active or error. Read only.",
          },
          lastCheckedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When Smarter last checked the LLMHost's status. Read only.",
          },
          message: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "Why the LLMHost is in its state, e.g. a container error. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          publicUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The base URL at which programs outside the cluster reach the LLMHost, if it has an Ingress. Read only.",
          },
          readyReplicas: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The number of replicas that are ready. Read only.",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          replicas: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The number of replicas that should be running. Read only.",
          },
          uptimeHours: {
            anyOf: [{ type: "number" }, { type: "null" }],
            default: null,
            description: "The number of hours since deployedAt. Read only.",
          },
          username: { description: "The username of the LLMHost's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMLLMHostStatus",
        type: "object",
      },
      SAMLLMHostStorage: {
        description:
          "The volume that holds the model's weights: a PersistentVolumeClaim, mounted at /models.\n\nIt caches the weights, so that a restarted server does not download them again. The\ncluster's storage class provisions its PersistentVolume.",
        properties: {
          accessMode: {
            default: "ReadWriteOnce",
            description: "The access mode of the volume. One of: ['ReadWriteOnce', 'ReadWriteMany', 'ReadOnlyMany'].",
            enum: ["ReadWriteOnce", "ReadWriteMany", "ReadOnlyMany"],
            type: "string",
          },
          existingClaim: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "An existing PersistentVolumeClaim to mount, instead of creating one. Required when model.source is pvc.",
          },
          retain: {
            default: true,
            description:
              "Whether to keep the volume, and the weights on it, when the LLMHost is undeployed. The volume is always deleted with the LLMHost.",
            type: "boolean",
          },
          size: {
            default: "50Gi",
            description: "The size of the volume that holds the model's weights, e.g. 50Gi.",
            type: "string",
          },
          storageClass: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The Kubernetes storage class of the volume. Defaults to the cluster's default class.",
          },
        },
        title: "SAMLLMHostStorage",
        type: "object",
      },
    },
    description: "The manifest of an LLMHost: a model that Smarter runs on the platform's own Kubernetes cluster.",
    externalDocs: {
      description: "The documentation of LLMHost.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-llmhost.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMLLMHostMetadata",
        description: "The name, description, version, tags and annotations of the LLMHost.",
      },
      spec: { $ref: "#/$defs/SAMLLMHostSpec", description: "The settings of the LLMHost." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMLLMHostStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the LLMHost. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMLLMHost",
    type: "object",
  },
  LLMHostCompute: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMLLMHostComputeCost: {
        description: "The price of a node, from which Smarter estimates the cost of each LLMHost.",
        properties: {
          currency: {
            default: "USD",
            description: "The ISO 4217 code of the price's currency, e.g. USD.",
            type: "string",
          },
          perHour: {
            anyOf: [{ minimum: 0, type: "number" }, { type: "string" }, { type: "null" }],
            default: null,
            description: "The price of one node per hour, e.g. its on-demand price.",
          },
        },
        title: "SAMLLMHostComputeCost",
        type: "object",
      },
      SAMLLMHostComputeGpu: {
        description: "The GPUs of a node.",
        properties: {
          count: { description: "The number of GPUs of each node.", maximum: 16, minimum: 1, type: "integer" },
          memoryGb: { description: "The memory of one GPU, in GB.", minimum: 1, type: "integer" },
          resource: {
            default: "nvidia.com/gpu",
            description: "The Kubernetes extended resource that advertises the GPUs.",
            type: "string",
          },
          type: { description: "The GPU model, e.g. L4, A10G, H100-80GB.", type: "string" },
        },
        required: ["type", "count", "memoryGb"],
        title: "SAMLLMHostComputeGpu",
        type: "object",
      },
      SAMLLMHostComputeMetadata: {
        description: "The `metadata` of an LLMHostCompute.\n\nAn LLMHost names the compute in its `spec.compute`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMLLMHostComputeMetadata",
        type: "object",
      },
      SAMLLMHostComputeNode: {
        description: "The instance type of a node, and its CPUs, memory and GPUs.",
        properties: {
          amiType: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The EKS AMI type of the node, e.g. AL2023_x86_64_NVIDIA. Defaults to the NVIDIA type for a node with GPUs, and otherwise to the standard one.",
          },
          capacityType: {
            default: "ON_DEMAND",
            description: "The purchase option of the instances: ON_DEMAND or SPOT.",
            pattern: "^(ON_DEMAND|SPOT)$",
            type: "string",
          },
          cpu: { description: "The number of vCPUs of the node.", minimum: 1, type: "integer" },
          diskSizeGb: {
            default: 100,
            description:
              "The size of the node's root volume, in GiB, which holds the container images. The model weights are on the LLMHosts' own volumes.",
            minimum: 20,
            type: "integer",
          },
          gpu: {
            anyOf: [{ $ref: "#/$defs/SAMLLMHostComputeGpu" }, { type: "null" }],
            default: null,
            description: "The GPUs of the node. Omitted for a node without GPUs.",
          },
          instanceType: { description: "The cloud's instance type, e.g. g6.2xlarge.", type: "string" },
          memoryGb: { description: "The memory of the node, in GiB.", minimum: 1, type: "integer" },
        },
        required: ["instanceType", "cpu", "memoryGb"],
        title: "SAMLLMHostComputeNode",
        type: "object",
      },
      SAMLLMHostComputeNodeGroup: {
        description: "The node group that Smarter creates for the nodes, and its limits.",
        properties: {
          maxNodes: {
            default: 4,
            description: "The largest number of nodes to which Smarter scales the node group.",
            maximum: 100,
            minimum: 1,
            type: "integer",
          },
          subnetIds: {
            description:
              "The node group's subnets. Defaults to the platform's. One subnet keeps the nodes in one availability zone, with the LLMHosts' model volumes.",
            items: { type: "string" },
            type: "array",
          },
        },
        title: "SAMLLMHostComputeNodeGroup",
        type: "object",
      },
      SAMLLMHostComputeSpec: {
        description: "The `spec` of an LLMHostCompute manifest: the node, its node group and its price.",
        properties: {
          cost: { $ref: "#/$defs/SAMLLMHostComputeCost" },
          node: {
            $ref: "#/$defs/SAMLLMHostComputeNode",
            description: "The instance type of each node, and its CPUs, memory and GPUs.",
          },
          nodeGroup: { $ref: "#/$defs/SAMLLMHostComputeNodeGroup" },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["node"],
        title: "SAMLLMHostComputeSpec",
        type: "object",
      },
      SAMLLMHostComputeStatus: {
        description:
          "The state of the node group of an LLMHostCompute.\n\nRead only. Besides ownership, it reports the node group, as of its most recent reconcile.",
        properties: {
          accountNumber: {
            description: "The account number of the LLMHostCompute's owner. Read only.",
            type: "string",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          desiredNodes: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The number of nodes that the node group should have. Read only.",
          },
          lastReconciledAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When Smarter last updated the node group. Read only.",
          },
          llmhosts: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The LLMHosts that run on this compute. Read only.",
          },
          message: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The outcome of the last time that Smarter updated the node group. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          nodeGroupName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the node group in the cloud. Read only.",
          },
          nodeGroupStatus: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The state of the node group, e.g. absent, CREATING or ACTIVE. Read only.",
          },
          readyNodes: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The number of nodes that have joined the cluster. Read only.",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the LLMHostCompute's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMLLMHostComputeStatus",
        type: "object",
      },
    },
    description: "The manifest of an LLMHostCompute: a type of Kubernetes node on which LLMHosts run.",
    externalDocs: {
      description: "The documentation of LLMHostCompute.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-llmhost.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMLLMHostComputeMetadata",
        description: "The name, description, version, tags and annotations of the LLMHostCompute.",
      },
      spec: { $ref: "#/$defs/SAMLLMHostComputeSpec", description: "The settings of the LLMHostCompute." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMLLMHostComputeStatus" }, { type: "null" }],
        default: null,
        description:
          "What Smarter reports about the LLMHostCompute. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMLLMHostCompute",
    type: "object",
  },
  MCPClient: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMMCPClientMetadata: {
        description:
          "The `metadata` of an MCPClient.\n\nAn LLMClient lists the MCPClient by `name` in its `spec.mcpClients`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMMCPClientMetadata",
        type: "object",
      },
      SAMMCPClientOAuthConfig: {
        description:
          "The OAuth settings with which Smarter obtains access to an MCP server.\n\nThe console's Authorize action runs the MCP authorization specification's flow: OAuth 2.1 with PKCE, the\nserver's protected resource metadata (RFC 9728) and its authorization server's metadata (RFC 8414), and tokens\nbound to the server (RFC 8707). Smarter registers itself as a client (RFC 7591) unless `clientId` is set. See\n`oauth`.",
        properties: {
          clientId: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The client id that the authorization server issued to Smarter, for a server without Dynamic Client Registration. By default, Smarter registers itself.",
          },
          clientSecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Smarter Secret that holds clientId's client secret, if it has one.",
          },
          scope: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The scopes to request, separated by spaces. By default, those that the MCP server asks for.",
          },
        },
        title: "SAMMCPClientOAuthConfig",
        type: "object",
      },
      SAMMCPClientSpec: {
        description: "The `spec` of an MCPClient manifest, whose `config` defines the connection.",
        properties: {
          config: {
            $ref: "#/$defs/SAMMCPClientSpecConfig",
            description:
              "The address of the MCP server, the credential for it, and which of its tools are offered to the LLM.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["config"],
        title: "SAMMCPClientSpec",
        type: "object",
      },
      SAMMCPClientSpecConfig: {
        description:
          "The address of an MCP server, the credential for it, and which of its tools are offered to the LLM.",
        properties: {
          allowedResources: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "Glob patterns of the resource URIs that the LLM may read, e.g. docs://example.com/* . Empty means none.",
          },
          allowedTools: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "Glob patterns of the tool names to offer the LLM, e.g. search_* . Empty means all of the tools that the server advertises.",
          },
          apiKeyHeader: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: "X-API-Key",
            description: "The HTTP header that carries the API key. Only with an api_key credential.",
          },
          authType: {
            default: "none",
            description:
              "How to authenticate with the MCP server. One of: ['none', 'api_key', 'bearer_token', 'oauth2']. oauth2 sends an OAuth access token as a bearer token: one that Smarter obtains and refreshes when the owner authorizes the MCPClient in the console, or one that the credentials Secret holds.",
            enum: ["none", "api_key", "bearer_token", "oauth2"],
            type: "string",
          },
          cacheTtl: {
            default: 3600,
            description:
              "Seconds to cache the MCP server's tools, instructions and capabilities, and the results of its read-only tools and resource reads. 0 disables caching.",
            maximum: 86400,
            minimum: 0,
            type: "integer",
          },
          confirmDestructive: {
            default: true,
            description:
              "Also ask the user before each call of a tool that the server doesn't mark read-only (readOnlyHint), or marks destructive (destructiveHint). The hints come from the server, so they can only add tools to requireConfirmation, never remove one.",
            type: "boolean",
          },
          credentials: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Smarter Secret containing the credential. Required unless authType is none.",
          },
          endpointUrl: { description: "The https URL of the MCP server's endpoint.", type: "string" },
          headers: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Additional HTTP headers to send to the MCP server. They are not encrypted, so a credential belongs in a Secret, which credentials names.",
          },
          includeInstructions: {
            default: true,
            description: "Whether to add the MCP server's own instructions to the system prompt.",
            type: "boolean",
          },
          isActive: {
            default: true,
            description: "Whether the tools of the MCP server are offered to LLMClients.",
            type: "boolean",
          },
          oauth: {
            anyOf: [{ $ref: "#/$defs/SAMMCPClientOAuthConfig" }, { type: "null" }],
            default: null,
            description:
              "For authType oauth2, how Smarter authorizes the MCPClient when its owner chooses Authorize in the console. Optional: without it, Smarter registers itself and requests the scopes that the server asks for.",
          },
          pinTools: {
            default: true,
            description:
              "Offer the LLM a tool, and the server's instructions, only in a definition that was approved. The first definitions that Smarter reads are approved on sight; a tool whose description, schema or hints change later, or a new tool, waits for the owner's approval.",
            type: "boolean",
          },
          priority: {
            default: 100,
            description:
              "The position of the MCPClient in the order in which an LLMClient's MCPClients are offered to the LLM. Lower numbers come first.",
            minimum: 0,
            type: "integer",
          },
          requireApproval: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "Glob patterns of the tool names whose every call waits for an approver of the LLMClient's account, e.g. delete_* . The prompt waits until an approver allows or denies the call in the web console, or the request expires; a denied call never runs. The LLMClient's spec.config.approval says who the approvers are.",
          },
          requireConfirmation: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description:
              "Glob patterns of the tool names that run only after the user allows each call, e.g. create_* . Smarter pauses the prompt and asks; a denied call never runs.",
          },
          sendUserId: {
            default: false,
            description:
              "Tell the MCP server who the chat's signed-in user is, with the X-Smarter-User-ID header of each tool call and resource read. The server's tools are then offered to the LLM only in authenticated sessions. Turn it on only for a server that you trust with your users' ids.",
            type: "boolean",
          },
          timeout: {
            default: 30,
            description: "The number of seconds to wait for the MCP server to connect and respond.",
            maximum: 120,
            minimum: 1,
            type: "integer",
          },
          transport: {
            default: "http",
            description:
              "The MCP transport. One of: ['http', 'sse']. http is Streamable HTTP, and sse is the legacy HTTP+SSE transport.",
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
          "The owner of an MCPClient, and the result of its last connection to the MCP server.\n\nRead only. Besides ownership, it reports the result of the last connection to the MCP server.",
        properties: {
          accountNumber: { description: "The account number of the MCPClient's owner. Read only.", type: "string" },
          connectionStatus: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The result of the last connection to the MCP server: unconfigured, connected, disconnected or error. Read only.",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          lastConnected: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When Smarter last connected to the MCP server. Read only.",
          },
          lastError: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The error of the last failed connection, if any. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          protocolVersion: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The MCP protocol version negotiated with the server. Read only.",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          serverName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name that the MCP server gave for itself. Read only.",
          },
          serverVersion: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The version that the MCP server gave for itself. Read only.",
          },
          tools: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The names of the MCP server's tools that this MCPClient offers the LLM, as of the last connection. Read only.",
          },
          username: { description: "The username of the MCPClient's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMMCPClientStatus",
        type: "object",
      },
    },
    description: "The manifest of an MCPClient: a connection to a remote MCP server, whose tools an LLM can call.",
    externalDocs: {
      description: "The documentation of MCPClient.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-mcpclient.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMMCPClientMetadata",
        description: "The name, description, version, tags and annotations of the MCPClient.",
      },
      spec: { $ref: "#/$defs/SAMMCPClientSpec", description: "The settings of the MCPClient." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMMCPClientStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the MCPClient. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMMCPClient",
    type: "object",
  },
  Orchestrator: {
    $defs: {
      HarnessRole: {
        description: "The part that an LLMClient plays in an Orchestrator.",
        enum: ["planner", "executor", "critic", "router", "summarizer", "tool_caller"],
        title: "HarnessRole",
        type: "string",
      },
      OrchestrationStrategy: {
        description: "How an Orchestrator coordinates its LLMClients.",
        enum: ["sequential", "parallel", "supervisor", "router", "semantic_router", "voting", "debate"],
        title: "OrchestrationStrategy",
        type: "string",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMOrchestratorHarnessConfig: {
        description:
          "One of the LLMClients of an Orchestrator, and its role.\n\n`llmClientName` is resolved when the manifest is applied: in the account of `accountNumber` if it is given,\nand otherwise to the nearest LLMClient of that name in the owner's account tree (ADR-036, ADR-037).",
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
              "Settings that apply to the LLMClient only in this Orchestrator, e.g. its temperature. In the semantic_router strategy, they include the LLMClient's route: utterances, a list of example prompts that it answers; threshold, the similarity to one of them that an objective must reach, from 0 to 1, 0.3 by default; and fallback, true for the one LLMClient that answers the objectives that match no route.",
            type: "object",
          },
          executionOrder: {
            default: 0,
            description:
              "The position of the LLMClient in the order in which they run. Used by the sequential and supervisor strategies.",
            minimum: 0,
            type: "integer",
          },
          isActive: {
            default: true,
            description: "Whether the LLMClient takes part. An inactive one is skipped.",
            type: "boolean",
          },
          llmClientName: { description: "The name of the LLMClient.", type: "string" },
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
        description: "The `metadata` of an Orchestrator: the name and description of a team of LLMClients.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMOrchestratorMetadata",
        type: "object",
      },
      SAMOrchestratorSpec: {
        description: "The `spec` of an Orchestrator manifest, whose `config` lists the LLMClients and their strategy.",
        properties: {
          config: {
            $ref: "#/$defs/SAMOrchestratorSpecConfig",
            description: "The LLMClients that work together, and the strategy that coordinates them.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["config"],
        title: "SAMOrchestratorSpec",
        type: "object",
      },
      SAMOrchestratorSpecConfig: {
        description:
          "The LLMClients of an Orchestrator, and the strategy that coordinates them.\n\nSome strategies require particular roles: `supervisor` a planner, and `router` a router. `voting` and\n`debate` require at least two LLMClients.",
        properties: {
          harnesses: {
            description: "The LLMClients that work together, and the role of each.",
            items: { $ref: "#/$defs/SAMOrchestratorHarnessConfig" },
            minItems: 1,
            type: "array",
          },
          isActive: { default: true, description: "Whether the Orchestrator can be run.", type: "boolean" },
          maxIterations: {
            default: 10,
            description: "The largest number of iterations before the Orchestrator stops.",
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
        description: "The owner of an Orchestrator, as `smarter describe` reports it.",
        properties: {
          accountNumber: { description: "The account number of the Orchestrator's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Orchestrator's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMOrchestratorStatus",
        type: "object",
      },
    },
    description: "The manifest of an Orchestrator: several LLMClients that work together on one objective.",
    externalDocs: {
      description: "The documentation of Orchestrator.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-orchestrator.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMOrchestratorMetadata",
        description: "The name, description, version, tags and annotations of the Orchestrator.",
      },
      spec: { $ref: "#/$defs/SAMOrchestratorSpec", description: "The settings of the Orchestrator." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMOrchestratorStatus" }, { type: "null" }],
        default: null,
        description:
          "What Smarter reports about the Orchestrator. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMOrchestrator",
    type: "object",
  },
  Plugin: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "The `metadata` of a plugin.\n\nAn LLMClient lists the plugin by `name` in its `spec.plugins`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          pluginClass: {
            description:
              "The class of the plugin. One of: ['static', 'api', 'skill', 'sql', 'websearch', 'imagesearch', 'filelibrary'].",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "The LLM, and the settings, with which a prompt that uses the plugin is answered.",
        properties: {
          maxTokens: {
            default: 2048,
            description: "The largest number of tokens in the LLM's answer. Defaults to 2048.",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "The model that answers the prompt. Defaults to gpt-6-luna. One of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol'].",
            type: "string",
          },
          provider: {
            default: "openai",
            description: "The name of the Provider whose LLM answers the prompt, e.g. openai. Defaults to openai.",
            type: "string",
          },
          systemRole: {
            description:
              "The instructions that tell the LLM how to use the data that the plugin returns. Specific instructions give better answers. At most 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "How much the LLM's answers vary, from 0, the most predictable, to 1, the most creative. Defaults to 1.0.",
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
        description:
          "When a plugin's tool is offered to the LLM: always, or only for prompts that contain a search term.",
        properties: {
          directive: {
            description: "When the plugin's tool is offered to the LLM. One of: ['search_terms', 'always'].",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The words that offer the tool to the LLM when one of them is in the prompt. Only with the directive search_terms. Terms of one or two words work best, in a list of a few dozen at most.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "The owner of a plugin, as `smarter describe` reports it.",
        properties: {
          accountNumber: { description: "The account number of the Plugin's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Plugin's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
      SAMPluginStaticSpec: {
        description: "The `spec` of a StaticPlugin manifest: the plugin fields, and the data that the tool returns.",
        properties: {
          data: { $ref: "#/$defs/SAMPluginStaticSpecData", description: "The data that the tool returns to the LLM." },
          prompt: { $ref: "#/$defs/SAMPluginCommonSpecPrompt" },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "When the plugin's tool is offered to the LLM.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["selector", "prompt", "data"],
        title: "SAMPluginStaticSpec",
        type: "object",
      },
      SAMPluginStaticSpecData: {
        description: "The facts that a StaticPlugin returns to the LLM.",
        properties: {
          staticData: {
            additionalProperties: true,
            description:
              "The facts that the tool returns to the LLM, as a JSON object. Specific, well-named keys help the LLM to find the right one.",
            type: "object",
          },
        },
        required: ["staticData"],
        title: "SAMPluginStaticSpecData",
        type: "object",
      },
    },
    description:
      "The manifest of a static plugin, under the former name of its kind, `Plugin`.\n\nThe two kinds have the same fields and declare the same resource. To migrate a manifest, change its `kind` to\n`StaticPlugin`.\n\n@deprecated On 2027-01-01. Maintenance of this kind stops on that date, and it is planned to be removed on\n2028-01-01. Use the kind `StaticPlugin` instead.",
    externalDocs: {
      description: "The documentation of Plugin.",
      url: "https://docs.smarter.sh/smarter-resources/llmtool/plugin/static.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "The name, description, version, tags and annotations of the Plugin.",
      },
      spec: { $ref: "#/$defs/SAMPluginStaticSpec", description: "The settings of the StaticPlugin." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Plugin. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMPlugin",
    type: "object",
  },
  Prompt: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPromptMetadata: {
        description: "The `metadata` of a Prompt, which identifies one chat session.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMPromptMetadata",
        type: "object",
      },
      SAMPromptSpecConfig: {
        description: "The LLMClient of a chat session, and the client that started it.\n\nEvery field is read-only.",
        properties: {
          ipAddress: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The IP address from which the chat session was started. Read only.",
          },
          llmclient: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the LLMClient that the person chatted with. Read only.",
          },
          sessionKey: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The key that identifies the chat session. Read only.",
          },
          url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The URL at which the chat session was started. Read only.",
          },
          userAgent: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The user agent of the browser or program that started the chat session. Read only.",
          },
        },
        title: "SAMPromptSpecConfig",
        type: "object",
      },
      SAMPromptStatus: {
        description: "When a chat session was started, and when it last changed.",
        properties: {
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified"],
        title: "SAMPromptStatus",
        type: "object",
      },
    },
    description: "The manifest of a Prompt: one chat session with an LLMClient.",
    externalDocs: {
      description: "The documentation of Prompt.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-prompt.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPromptMetadata",
        description: "The name, description, version, tags and annotations of the Prompt.",
      },
      spec: { $ref: "#/$defs/SAMPromptSpecConfig", description: "The settings of the Prompt." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPromptStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Prompt. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMPrompt",
    type: "object",
  },
  Provider: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMProviderMetadata: {
        description:
          "The `metadata` of a Provider.\n\nLLMClients and Proxies name the provider in their `provider` field.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMProviderMetadata",
        type: "object",
      },
      SAMProviderSpec: {
        description:
          "The `spec` of a `Provider` manifest.\n\nIts one field, `provider`, is a `SAMProviderSpecProvider`.",
        properties: {
          provider: {
            $ref: "#/$defs/SAMProviderSpecProvider",
            description: "The vendor, its API, and the Secret that holds the API key for it.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["provider"],
        title: "SAMProviderSpec",
        type: "object",
      },
      SAMProviderSpecProvider: {
        description:
          "The fields of a Provider: the vendor, its api, its API key's Secret, its default model, and its terms.\n\nEach one is copied into the field of the same name, in snake case, of\n`Provider`.",
        properties: {
          api: {
            default: "openai-chat-completions",
            description:
              "The api that the Provider speaks: 'openai-chat-completions', OpenAI's v1/chat/completions, which most providers offer, or 'anthropic-messages', Anthropic's v1/messages. Smarter translates its requests into it.",
            enum: ["openai-chat-completions", "anthropic-messages"],
            type: "string",
          },
          api_key: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Secret that holds the API key for the vendor's API.",
          },
          base_url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The base URL of the vendor's API, e.g. https://api.openai.com/v1/.",
          },
          connectivity_test_path: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: "",
            description:
              "The path, below base_url, that Smarter requests to test the connection and the API key, e.g. /models. It must answer a GET request with status 200.",
          },
          contact_email: {
            anyOf: [{ format: "email", type: "string" }, { type: "null" }],
            default: null,
            description: "The email address for general questions to the vendor.",
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "A short description of the vendor and its models.",
          },
          docs_url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The URL of the vendor's API documentation.",
          },
          logo: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The URL of the vendor's logo.",
          },
          name: {
            description:
              "The name of the Provider. Case sensitive. Must be unique and not empty, with no leading or trailing whitespace and no special characters. examples: 'OpenAI', 'GoogleAI', 'MetaAI'.",
            type: "string",
          },
          privacy_policy_url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The URL of the vendor's privacy policy.",
          },
          support_email: {
            anyOf: [{ format: "email", type: "string" }, { type: "null" }],
            default: null,
            description: "The email address of the vendor's technical support.",
          },
          terms_of_service_url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The URL of the vendor's terms of service.",
          },
          website_url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The URL of the vendor's website.",
          },
        },
        required: ["name"],
        title: "SAMProviderSpecProvider",
        type: "object",
      },
      SAMProviderStatus: {
        description: "The state of a Provider, and the results of its verifications.",
        properties: {
          can_activate: {
            default: true,
            description: "Whether the Provider meets the conditions to be activated. Read only.",
            type: "boolean",
          },
          contact_email_verified: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the contact email address was verified. Read only.",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          is_active: { description: "Whether the Provider can be used. Read only.", type: "boolean" },
          is_deprecated: { description: "Whether the Provider is deprecated. Read only.", type: "boolean" },
          is_flagged: { description: "Whether the Provider has been flagged for review. Read only.", type: "boolean" },
          is_suspended: { description: "Whether the Provider is suspended. Read only.", type: "boolean" },
          is_verified: {
            description: "Whether the Provider has passed its verification tests. Read only.",
            type: "boolean",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          ownership_requested: {
            anyOf: [{ format: "email", type: "string" }, { type: "null" }],
            default: null,
            description: "The email address of the user who has asked to own the Provider. Read only.",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          support_email_verified: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the support email address was verified. Read only.",
          },
          tos_accepted_at: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the vendor's terms of service were accepted. Read only.",
          },
          tos_accepted_by: {
            anyOf: [{ format: "email", type: "string" }, { type: "null" }],
            default: null,
            description: "The email address of the user who accepted the vendor's terms of service. Read only.",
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
    description:
      "The manifest of a Provider: the API of an LLM vendor, such as OpenAI or Anthropic, and the API key for it.",
    externalDocs: {
      description: "The documentation of Provider.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-provider.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMProviderMetadata",
        description: "The name, description, version, tags and annotations of the Provider.",
      },
      spec: { $ref: "#/$defs/SAMProviderSpec", description: "The settings of the Provider." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMProviderStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Provider. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMProvider",
    type: "object",
  },
  Proxy: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMProxyMetadata: {
        description: "The `metadata` of a Proxy.\n\nThe proxy's URL contains its `name`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMProxyMetadata",
        type: "object",
      },
      SAMProxySpec: {
        description: "The `spec` of a Proxy manifest: the provider, and the rules that apply to every request.",
        properties: {
          allowedPaths: {
            description:
              "Glob patterns of the paths, relative to baseUrl, that callers may use, e.g. chat/completions or models/*. Empty allows every path.",
            items: { type: "string" },
            type: "array",
          },
          apiKey: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of the Secret that contains the provider's API key. It must belong to, or be shared with, the manifest's owner. Defaults to the Provider's API key.",
          },
          auth: {
            $ref: "#/$defs/SAMProxySpecAuth",
            description: "How the provider expects its API key. Defaults to Authorization: Bearer.",
          },
          baseUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The base URL of the provider's API, e.g. https://api.openai.com/v1/. Defaults to the Provider's base URL.",
          },
          customDomain: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of a CustomDomain of the owner's account, e.g. llm_example_com, on which the Proxy is also served once the domain is verified, at https://<name>.<domain>/, e.g. https://openai.llm.example.com/, whose root is the provider's base URL. Several Proxies may share a domain. Leave it out to serve the Proxy only at /api/v1/proxy/<name>/.",
          },
          guardrails: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The names of the Guardrails that screen the requests that the Proxy relays, and the provider's answers. Example: ['pii_redaction_input']. Each must be a Guardrail that you own, or that is shared with you, such as Smarter's built-in guardrails. Input guardrails run on the caller's latest message before it is sent to the provider: a block is refused, in the provider API's own error format, and never reaches the provider. Output guardrails run on the answer before it is returned, streamed or not: a streamed answer is then read whole before any of it is returned. Only the conversation APIs are screened: chat/completions, completions, responses, messages and Gemini's generateContent.",
          },
          headers: {
            additionalProperties: { type: "string" },
            description:
              "Other HTTP headers that are added to every request, e.g. anthropic-version. They replace the caller's headers of the same name.",
            type: "object",
          },
          isActive: {
            default: true,
            description: "Whether the Proxy forwards requests. An inactive Proxy refuses every request.",
            type: "boolean",
          },
          journalBodies: {
            default: true,
            description:
              "Whether the journal entry of each forwarded request keeps the request's and the response's bodies, i.e. the prompts and the completions, with their credentials redacted. Set it to false to keep only the method, path, status and token usage.",
            type: "boolean",
          },
          provider: {
            description:
              "The name of the Provider whose API the Proxy forwards to, e.g. openai. It must belong to, or be shared with, the manifest's owner.",
            type: "string",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
          timeout: {
            default: 120,
            description: "The largest number of seconds to wait for the provider's response.",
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
        description: "The HTTP header in which the provider expects its API key.",
        properties: {
          header: {
            default: "Authorization",
            description:
              "The HTTP header in which the provider expects its API key, e.g. Authorization (OpenAI), x-api-key (Anthropic) or x-goog-api-key (Google Gemini).",
            type: "string",
          },
          scheme: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: "Bearer",
            description:
              "The prefix of the API key in the header, e.g. Bearer. Empty or null for none, e.g. for x-api-key.",
          },
        },
        title: "SAMProxySpecAuth",
        type: "object",
      },
      SAMProxyStatus: {
        description:
          "The owner and URL of a Proxy, and the address to which it forwards requests.\n\nRead only. Besides ownership, it reports where the Proxy is, and where it forwards to.",
        properties: {
          accountNumber: { description: "The account number of the Proxy's owner. Read only.", type: "string" },
          apiKeySecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of the Secret whose API key is added to requests: spec.apiKey, else the Provider's. None if there is none. Read only.",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          upstreamUrl: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The base URL of the provider's API, to which requests are forwarded: spec.baseUrl, else the Provider's. Read only.",
          },
          url: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The URL of the Proxy's passthrough endpoint, to use as the base URL of the provider's SDK: https://<name>.<domain>/ once spec.customDomain is verified, else /api/v1/proxy/<name>/ on the platform. Read only.",
          },
          username: { description: "The username of the Proxy's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMProxyStatus",
        type: "object",
      },
    },
    description: "The manifest of a Proxy: a governed route from an application to an LLM provider's API.",
    externalDocs: {
      description: "The documentation of Proxy.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-proxy.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMProxyMetadata",
        description: "The name, description, version, tags and annotations of the Proxy.",
      },
      spec: { $ref: "#/$defs/SAMProxySpec", description: "The settings of the Proxy." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMProxyStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Proxy. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMProxy",
    type: "object",
  },
  Secret: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMSecretMetadata: {
        description:
          "The metadata of a Secret manifest: the name and the description of a stored credential.\n\nThe name is what makes a Secret usable. A Provider, a Connection or a Proxy that needs the credential contains the\nname in its own manifest, and Smarter finds the value when it is needed. Choose a name that says what the\ncredential is for, such as `openai_api_key` or `sales_db_password`.\n\nNone of these fields is encrypted, and lists, API responses and logs contain them. Don't write any part of the\ncredential in them.\n\n**Fields**\n\n- `name`: the name of the Secret, in snake_case, which is unique among the owner's Secrets. Applying a manifest\n  with another name creates another Secret.\n- `description`, `version`, `tags` and `annotations`: information for people and integrations, which has\n  no effect on how the credential is used.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the Secret, in snake case, by which other manifests refer to it.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMSecretMetadata",
        type: "object",
      },
      SAMSecretSpec: {
        description:
          "The specification of a Secret: the credential, and who besides its owner may manage it.\n\nIt is the part of the manifest that the owner writes, whereas Smarter writes the `status`.\n\n**Fields**\n\n- `config`: the credential and its expiration date.\n- `sharing`: `private`, the default, or `shared`. A private Secret can be read by its owner, and by\n  superusers. A shared one may also be managed by the administrators of the owner's account, who can refer to it\n  in their own resources.\n\nSharing a Secret is narrower than sharing any other resource. The other members of the account, who aren't\nadministrators, still can't read it or give it to a resource that sends it to an address of their choice.",
        properties: {
          config: {
            $ref: "#/$defs/SAMSecretSpecConfig",
            description: "The credential, and the date on which it expires.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["config"],
        title: "SAMSecretSpec",
        type: "object",
      },
      SAMSecretSpecConfig: {
        description:
          "The credential that a Secret keeps, and the date on which it expires.\n\nIt is the `spec.config` section of a Secret manifest. The value can be any text that another system accepts as\nproof of identity: a password, an API key, an access token, or the whole JSON key of a cloud service account.\n\n**Fields**\n\n- `value`: the credential, in plain text. Smarter encrypts it before it stores it. In every response, it is\n  masked: `smarter describe` returns asterisks and the last four characters, which is enough to recognize a key.\n  A value of fewer than eight characters is masked entirely.\n- `expiration_date`: when the credential expires, as a date or a time. A time without a time zone is in UTC.\n  Smarter doesn't delete an expired Secret, or obtain a new credential. A Proxy refuses to use an expired one. If\n  the field is omitted for an existing Secret, the stored date is kept. `expiration_date: null` removes it.\n\nTo change a credential, apply the manifest again with the new value. To change something else, e.g. the\ndescription, the output of `smarter describe` can be applied with its masked value, which keeps the credential.",
        properties: {
          expiration_date: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the credential expires, as a date or a time. A time without a time zone is in UTC.",
          },
          value: {
            description: "The credential, in plain text. Smarter encrypts it, and masks it in every response.",
            type: "string",
          },
        },
        required: ["value"],
        title: "SAMSecretSpecConfig",
        type: "object",
      },
      SAMSecretStatus: {
        description:
          "What Smarter reports about a stored credential: its owner, its history, and what depends on it.\n\n`smarter describe` returns it as the `status` of the manifest. It helps to decide whether a credential is\nstill needed, and whether it can be deleted. It is read-only: a `status` in a manifest that a client applies is\nignored.\n\n**Fields**\n\n- `accountNumber` and `username`: the account and the user name of the Secret's owner.\n- `last_accessed`: when the value was last read, or null if it never was. Describing the Secret reads the value,\n  and therefore changes the time. Some of the platform's own reads aren't recorded.\n- `created` and `modified`: when the Secret was created, and when it was last saved.\n- `dependencies`: the resources that use the Secret, such as a Provider or a SqlConnection. The Secret can't be\n  deleted with `smarter delete` while there are any.\n- `recordLocator`: the Secret's identifier across Smarter's reports and logs.",
        properties: {
          accountNumber: { description: "The account number of the Secret's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          last_accessed: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the credential was last read, or null if it never was. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Secret's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMSecretStatus",
        type: "object",
      },
    },
    description:
      "A Secret manifest: a password, an API key or another credential that Smarter is to keep.\n\nAI applications use other systems, and those systems ask who is calling. A Secret is the answer to that question,\nkept in one safe place. It might be the API key of an organization's account with OpenAI, the password of its\nsales database, or the access token of its CRM system.\n\nOther manifests refer to the Secret by its name and never contain the value, so they can be shared, and kept in a\nGit repository. When the credential changes, only the Secret is updated, and every resource that refers to it uses\nthe new value.\n\n```yaml\napiVersion: smarter.sh/v1\nkind: Secret\nmetadata:\n  name: sales_db_password\n  description: The read-only user of the sales database.\n  version: 1.0.0\nspec:\n  config:\n    value: <the password>\n    expiration_date: 2030-12-31\n```\n\n**Keep this manifest private**\n\nIt is the one manifest that contains the credential in plain text. Smarter encrypts the value before it stores it,\nbut can't protect the file. Don't commit the file to a repository. Delete it, or remove the value, after `smarter\napply`.\n\n**Fields**\n\n- `metadata`: the name and the description of the Secret.\n- `spec`: the credential, when it expires, and whether the administrators of the account may manage it.\n\n`smarter describe` returns the manifest with a status section, which says when the Secret was created, changed and\nlast read. `smarter apply` ignores that section.",
    externalDocs: {
      description: "The documentation of Secret.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-secret.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMSecretMetadata",
        description: "The name, description, version, tags and annotations of the Secret.",
      },
      spec: { $ref: "#/$defs/SAMSecretSpec", description: "The settings of the Secret." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMSecretStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Secret. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMSecret",
    type: "object",
  },
  SkillPlugin: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "The `metadata` of a plugin.\n\nAn LLMClient lists the plugin by `name` in its `spec.plugins`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          pluginClass: {
            description:
              "The class of the plugin. One of: ['static', 'api', 'skill', 'sql', 'websearch', 'imagesearch', 'filelibrary'].",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "The LLM, and the settings, with which a prompt that uses the plugin is answered.",
        properties: {
          maxTokens: {
            default: 2048,
            description: "The largest number of tokens in the LLM's answer. Defaults to 2048.",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "The model that answers the prompt. Defaults to gpt-6-luna. One of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol'].",
            type: "string",
          },
          provider: {
            default: "openai",
            description: "The name of the Provider whose LLM answers the prompt, e.g. openai. Defaults to openai.",
            type: "string",
          },
          systemRole: {
            description:
              "The instructions that tell the LLM how to use the data that the plugin returns. Specific instructions give better answers. At most 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "How much the LLM's answers vary, from 0, the most predictable, to 1, the most creative. Defaults to 1.0.",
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
        description:
          "When a plugin's tool is offered to the LLM: always, or only for prompts that contain a search term.",
        properties: {
          directive: {
            description: "When the plugin's tool is offered to the LLM. One of: ['search_terms', 'always'].",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The words that offer the tool to the LLM when one of them is in the prompt. Only with the directive search_terms. Terms of one or two words work best, in a list of a few dozen at most.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "The owner of a plugin, as `smarter describe` reports it.",
        properties: {
          accountNumber: { description: "The account number of the Plugin's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Plugin's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
      SAMSkillPluginSpec: {
        description: "The `spec` of a SkillPlugin manifest: the plugin fields, and the skill.",
        properties: {
          prompt: { $ref: "#/$defs/SAMPluginCommonSpecPrompt" },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "When the plugin's tool is offered to the LLM.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
          skillData: {
            $ref: "#/$defs/SkillData",
            description: "The Agent Skill that the SkillPlugin provides to the LLM.",
          },
        },
        required: ["selector", "prompt", "skillData"],
        title: "SAMSkillPluginSpec",
        type: "object",
      },
      SkillData: {
        description:
          "An Agent Skill, either written in the manifest or downloaded from a URL.\n\nExactly one of `skill` or `source` is required.",
        properties: {
          resources: {
            anyOf: [
              { additionalProperties: { anyOf: [{ type: "string" }, { type: "null" }] }, type: "object" },
              { type: "null" },
            ],
            default: null,
            description:
              "The skill's bundled files, e.g. references/, scripts/ and assets/, keyed by their path relative to the skill root, as SKILL.md refers to them. Only valid with 'skill'.",
          },
          skill: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The verbatim contents of a SKILL.md file: YAML frontmatter, containing at least 'name' and 'description', followed by Markdown instructions. Use a YAML literal block scalar (|) to preserve the Markdown exactly. See https://agentskills.io/specification",
          },
          source: {
            anyOf: [{ $ref: "#/$defs/SkillSource" }, { type: "null" }],
            default: null,
            description: "The URL from which Smarter downloads the skill. Give either source or skill.",
          },
        },
        title: "SkillData",
        type: "object",
      },
      SkillSource: {
        description: "The URL from which Smarter downloads a skill.",
        properties: {
          url: {
            description:
              "The https URL of the skill. Either a GitHub URL of a skill directory (e.g. https://github.com/anthropics/skills/tree/main/skills/pdf) or of a SKILL.md file, or any https URL of a SKILL.md file. The skill and its bundled files are retrieved when the manifest is applied.",
            type: "string",
          },
        },
        required: ["url"],
        title: "SkillSource",
        type: "object",
      },
    },
    description: "The manifest of a SkillPlugin: a tool that gives an LLM the instructions of an Agent Skill.",
    externalDocs: {
      description: "The documentation of SkillPlugin.",
      url: "https://docs.smarter.sh/smarter-resources/llmtool/plugin/skill.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "The name, description, version, tags and annotations of the Plugin.",
      },
      spec: { $ref: "#/$defs/SAMSkillPluginSpec", description: "The settings of the SkillPlugin." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Plugin. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMSkillPlugin",
    type: "object",
  },
  SmarterAuthToken: {
    $defs: {
      SAMAuthTokenMetadata: {
        description:
          "The `metadata` of an API key's manifest: its name, and what the key is for.\n\nA good name says which program has the key, such as `website_chat` or `nightly_backup`, because the token itself\ncan't be shown again. Together with the owner's username, the name identifies the key: applying a manifest with a\nname that the owner already uses changes that key, and applying one with a new name creates another.\n\n**Fields**\n\n- `name`: in snake case.\n- `description`: what the key is for.\n- `version`: the author's own version of the manifest, e.g. `1.0.0`.\n- `tags` and `annotations`: for organizing keys, for example by team or client.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMAuthTokenMetadata",
        type: "object",
      },
      SAMAuthTokenSpec: {
        description:
          "The `spec` of an API key's manifest: how the author wants the key to be set up.\n\nIt has one section, `config`, with the key's owner, whether the key is active, and the networks from which it may\nbe used. `smarter apply` changes the key to match it, and `smarter describe` returns the key's current settings\nin the same form.\n\nA key can't be shared, so its spec has no `sharing` field. Everyone who needs access to Smarter has a key of their\nown.",
        properties: {
          config: {
            $ref: "#/$defs/SAMAuthTokenSpecConfig",
            description: "The owner of the API key, whether it works, and the networks from which it can be used.",
          },
        },
        required: ["config"],
        title: "SAMAuthTokenSpec",
        type: "object",
      },
      SAMAuthTokenSpecConfig: {
        description:
          "The settings of an API key: who owns it, whether it works, and from which networks.\n\nThe key acts as its owner, with the owner's permissions. Users can manage their own keys, and an account's\nadministrator can also manage those of the account's other users.\n\n**Fields**\n\n- `username`: the owner's Smarter username.\n- `isActive`: whether requests with the key are accepted. The default is false, so a manifest that omits it\n  creates a key that doesn't work yet, or turns an existing one off. In an account for students, activating a key\n  deletes the student's other keys in that account.\n- `allowedNetworks`: the networks from which the key may be used, such as `203.0.113.0/24`. A single address is\n  accepted, and becomes a network of one address. If the list is empty or omitted, the key may be used from\n  anywhere.",
        properties: {
          allowedNetworks: {
            description:
              "The networks, as CIDR ranges such as 203.0.113.0/24 or 2001:db8::/32, that the key may be used from. A request from any other address is refused with 403. Empty for anywhere.",
            examples: [["203.0.113.0/24", "2001:db8::/32"]],
            items: { type: "string" },
            type: "array",
          },
          isActive: {
            default: false,
            description: "Whether the API key works. A request with an inactive key is refused.",
            type: "boolean",
          },
          username: {
            description: "The username of the key's owner. The key acts with the owner's permissions.",
            type: "string",
          },
        },
        required: ["username"],
        title: "SAMAuthTokenSpecConfig",
        type: "object",
      },
      SAMAuthTokenStatus: {
        description:
          "What Smarter reports about an API key: when it was created, changed and last used.\n\n`smarter describe` returns it in the manifest of the key. It is read-only: a status in a manifest that is applied\nis ignored.\n\n**Fields**\n\n- `lastUsedAt`: when the key last authenticated a request, to within a minute, or null if it never did. A key that\n  wasn't used for months can probably be deleted.\n- `recordLocator`: identifies the key in Smarter's reports, budgets and journal. It contains the key's public id,\n  not its token.\n- `created` and `modified`: when the key was created, and when it last changed.\n- `dependencies`: the LLMClients that list the key, which must be changed or deleted before the key can be.",
        properties: {
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          lastUsedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the API key was last used. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified"],
        title: "SAMAuthTokenStatus",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
    },
    description:
      "The manifest of an API key, under the former name of its kind, `SmarterAuthToken`.\n\nThe two kinds have the same fields and declare the same resource. To migrate a manifest, change its `kind` to\n`AuthToken`. The API keys themselves don't change.\n\n@deprecated On 2027-01-01. Maintenance of this kind stops on that date, and it is planned to be removed on\n2028-01-01. Use the kind `AuthToken` instead.",
    externalDocs: {
      description: "The documentation of SmarterAuthToken.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-authtoken.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMAuthTokenMetadata",
        description: "The name, description, version, tags and annotations of the AuthToken.",
      },
      spec: { $ref: "#/$defs/SAMAuthTokenSpec", description: "The settings of the AuthToken." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMAuthTokenStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the AuthToken. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMSmarterAuthToken",
    type: "object",
  },
  SqlConnection: {
    $defs: {
      Connection: {
        description:
          "The address of a SQL database, and the login, TLS, proxy and pool settings with which Smarter connects to it.",
        properties: {
          authenticationMethod: {
            default: "none",
            description:
              "How to reach the server and sign in to it. One of: ['none', 'tcpip', 'tcpip_ssh', 'ldap_user_pwd'].",
            type: "string",
          },
          database: { description: "The name of the database, e.g. sales.", type: "string" },
          dbEngine: {
            description:
              "The database engine. One of: ['django.db.backends.postgresql', 'django.db.backends.mysql', 'django.db.backends.oracle', 'django.db.backends.sqlite3', 'django.db.backends.mssql', 'django.db.backends.sybase'].",
            type: "string",
          },
          hostname: { description: "The hostname of the database server, e.g. mysql.example.com.", type: "string" },
          maxOverflow: {
            default: 10,
            description: "The number of connections that may be opened in addition to poolSize.",
            type: "integer",
          },
          password: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Secret that holds the password for the database.",
          },
          poolSize: {
            default: 5,
            description: "The number of connections that are kept open for reuse.",
            type: "integer",
          },
          port: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The port of the database server. Defaults to the usual port of the dbEngine.",
          },
          proxyHost: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The hostname of the SSH server or proxy through which to reach the database.",
          },
          proxyPassword: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Secret that holds the password for the SSH server or proxy.",
          },
          proxyPort: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The port of the SSH server or proxy.",
          },
          proxyUsername: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The username for the SSH server or proxy.",
          },
          sshKnownHosts: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The contents of a known_hosts file, with which the SSH server's identity is verified.",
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
            description: "The number of seconds to wait for a connection. Defaults to 30.",
            type: "integer",
          },
          useSsl: { default: false, description: "Whether to encrypt the connection with TLS.", type: "boolean" },
          username: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The username with which to sign in to the database.",
          },
        },
        required: ["dbEngine", "hostname", "database"],
        title: "Connection",
        type: "object",
      },
      SAMConnectionCommonMetadata: {
        description:
          "The `metadata` of a connection.\n\nAn ApiPlugin or SqlPlugin names the connection in its `spec.connection`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMConnectionCommonMetadata",
        type: "object",
      },
      SAMConnectionCommonStatus: {
        description: "The owner of a connection, as `smarter describe` reports it.",
        properties: {
          account_number: { description: "The account number of the Connection's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Connection's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "account_number", "username"],
        title: "SAMConnectionCommonStatus",
        type: "object",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMSqlConnectionSpec: {
        description: "The `spec` of a SqlConnection manifest, which holds the `connection` settings.",
        properties: {
          connection: {
            $ref: "#/$defs/Connection",
            description:
              "The address of the database, and the login, TLS, proxy and pool settings with which to connect to it.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["connection"],
        title: "SAMSqlConnectionSpec",
        type: "object",
      },
    },
    description: "The manifest of a SqlConnection: how to reach a SQL database that already exists.",
    externalDocs: {
      description: "The documentation of SqlConnection.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-connection.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMConnectionCommonMetadata",
        description: "The name, description, version, tags and annotations of the SqlConnection.",
      },
      spec: { $ref: "#/$defs/SAMSqlConnectionSpec", description: "The settings of the SqlConnection." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMConnectionCommonStatus" }, { type: "null" }],
        default: null,
        description:
          "What Smarter reports about the SqlConnection. Read only: it is ignored when a manifest is applied.",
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
          "A parameter of a tool, which the LLM supplies when it calls the tool.\n\nThis structure is\nintended to match that which is used in the OpenAPI\nfunction calling specification.\nIt is used to define the parameters that a plugin can accept,\nand also for creating the function calling prompt api.",
        properties: {
          default: { default: null, description: "The value that is used when the LLM supplies none." },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "What the parameter means. The LLM reads it to decide which value to pass.",
          },
          enum: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description: "The only values that the parameter accepts. Example: ['Celsius', 'Fahrenheit'].",
          },
          name: { description: "The name of the parameter, e.g. city.", type: "string" },
          required: {
            default: false,
            description: "Whether the LLM must supply a value. Defaults to false.",
            type: "boolean",
          },
          type: {
            $ref: "#/$defs/ParameterType",
            description:
              "The JSON Schema data type of the parameter: string, number, integer, boolean, object, array or null.",
          },
        },
        required: ["name", "type"],
        title: "Parameter",
        type: "object",
      },
      ParameterType: {
        description: "The JSON Schema data types that a parameter can have.",
        enum: ["string", "number", "integer", "boolean", "object", "array", "null"],
        title: "ParameterType",
        type: "string",
      },
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "The `metadata` of a plugin.\n\nAn LLMClient lists the plugin by `name` in its `spec.plugins`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          pluginClass: {
            description:
              "The class of the plugin. One of: ['static', 'api', 'skill', 'sql', 'websearch', 'imagesearch', 'filelibrary'].",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "The LLM, and the settings, with which a prompt that uses the plugin is answered.",
        properties: {
          maxTokens: {
            default: 2048,
            description: "The largest number of tokens in the LLM's answer. Defaults to 2048.",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "The model that answers the prompt. Defaults to gpt-6-luna. One of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol'].",
            type: "string",
          },
          provider: {
            default: "openai",
            description: "The name of the Provider whose LLM answers the prompt, e.g. openai. Defaults to openai.",
            type: "string",
          },
          systemRole: {
            description:
              "The instructions that tell the LLM how to use the data that the plugin returns. Specific instructions give better answers. At most 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "How much the LLM's answers vary, from 0, the most predictable, to 1, the most creative. Defaults to 1.0.",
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
        description:
          "When a plugin's tool is offered to the LLM: always, or only for prompts that contain a search term.",
        properties: {
          directive: {
            description: "When the plugin's tool is offered to the LLM. One of: ['search_terms', 'always'].",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The words that offer the tool to the LLM when one of them is in the prompt. Only with the directive search_terms. Terms of one or two words work best, in a list of a few dozen at most.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "The owner of a plugin, as `smarter describe` reports it.",
        properties: {
          accountNumber: { description: "The account number of the Plugin's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Plugin's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
      SAMSqlPluginSpec: {
        description: "The `spec` of a SqlPlugin manifest: the SqlConnection to use, and the statement to run.",
        properties: {
          connection: {
            description: "The name of the SqlConnection through which the statement is run.",
            type: "string",
          },
          prompt: { $ref: "#/$defs/SAMPluginCommonSpecPrompt" },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "When the plugin's tool is offered to the LLM.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
          sqlData: {
            $ref: "#/$defs/SqlData",
            description: "The SQL statement to run, and the parameters that the LLM supplies for it.",
          },
        },
        required: ["selector", "prompt", "connection", "sqlData"],
        title: "SAMSqlPluginSpec",
        type: "object",
      },
      SqlData: {
        description: "The SQL statement that a SqlPlugin runs, and the parameters that the LLM supplies for it.",
        properties: {
          access: {
            default: "read",
            description:
              "Whether the query reads rows (read) or changes them (write). A write is one INSERT, UPDATE, DELETE or REPLACE statement. The LLM is told how many rows it changed, or why it failed.",
            enum: ["read", "write"],
            type: "string",
          },
          limit: {
            anyOf: [{ exclusiveMinimum: 0, type: "integer" }, { type: "null" }],
            default: 100,
            description: "The largest number of rows to return to the LLM.",
          },
          parameters: {
            anyOf: [{ items: { $ref: "#/$defs/Parameter" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The values that the LLM supplies for the statement. Example: [{'name': 'unit', 'type': 'string', 'enum': ['Celsius', 'Fahrenheit'], 'description': 'The unit of the temperature.'}].",
          },
          sqlQuery: {
            description:
              "The SQL statement that the plugin runs when the LLM calls it. {name} stands for the value of a parameter, and {smarter_user_id} for the id of the chat's signed-in user, which Smarter supplies. A plugin that uses {smarter_user_id} is offered to the LLM only in authenticated sessions.",
            type: "string",
          },
          testValues: {
            anyOf: [{ items: { $ref: "#/$defs/TestValue" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The value that each parameter takes in a test. Example: [{'name': 'product_id', 'value': 1234}].",
          },
        },
        required: ["sqlQuery"],
        title: "SqlData",
        type: "object",
      },
      TestValue: {
        description: "The value that a parameter takes when the query or request is tested.",
        properties: {
          name: { description: "The name of the parameter.", type: "string" },
          value: { description: "The value that the parameter takes in a test." },
        },
        required: ["name", "value"],
        title: "TestValue",
        type: "object",
      },
    },
    description: "The manifest of a SqlPlugin: a tool with which an LLM queries or changes a SQL database.",
    externalDocs: {
      description: "The documentation of SqlPlugin.",
      url: "https://docs.smarter.sh/smarter-resources/llmtool/plugin/sql.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "The name, description, version, tags and annotations of the Plugin.",
      },
      spec: { $ref: "#/$defs/SAMSqlPluginSpec", description: "The settings of the SqlPlugin." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Plugin. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMSqlPlugin",
    type: "object",
  },
  StaticPlugin: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "The `metadata` of a plugin.\n\nAn LLMClient lists the plugin by `name` in its `spec.plugins`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          pluginClass: {
            description:
              "The class of the plugin. One of: ['static', 'api', 'skill', 'sql', 'websearch', 'imagesearch', 'filelibrary'].",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "The LLM, and the settings, with which a prompt that uses the plugin is answered.",
        properties: {
          maxTokens: {
            default: 2048,
            description: "The largest number of tokens in the LLM's answer. Defaults to 2048.",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "The model that answers the prompt. Defaults to gpt-6-luna. One of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol'].",
            type: "string",
          },
          provider: {
            default: "openai",
            description: "The name of the Provider whose LLM answers the prompt, e.g. openai. Defaults to openai.",
            type: "string",
          },
          systemRole: {
            description:
              "The instructions that tell the LLM how to use the data that the plugin returns. Specific instructions give better answers. At most 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "How much the LLM's answers vary, from 0, the most predictable, to 1, the most creative. Defaults to 1.0.",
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
        description:
          "When a plugin's tool is offered to the LLM: always, or only for prompts that contain a search term.",
        properties: {
          directive: {
            description: "When the plugin's tool is offered to the LLM. One of: ['search_terms', 'always'].",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The words that offer the tool to the LLM when one of them is in the prompt. Only with the directive search_terms. Terms of one or two words work best, in a list of a few dozen at most.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "The owner of a plugin, as `smarter describe` reports it.",
        properties: {
          accountNumber: { description: "The account number of the Plugin's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Plugin's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
      SAMPluginStaticSpec: {
        description: "The `spec` of a StaticPlugin manifest: the plugin fields, and the data that the tool returns.",
        properties: {
          data: { $ref: "#/$defs/SAMPluginStaticSpecData", description: "The data that the tool returns to the LLM." },
          prompt: { $ref: "#/$defs/SAMPluginCommonSpecPrompt" },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "When the plugin's tool is offered to the LLM.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["selector", "prompt", "data"],
        title: "SAMPluginStaticSpec",
        type: "object",
      },
      SAMPluginStaticSpecData: {
        description: "The facts that a StaticPlugin returns to the LLM.",
        properties: {
          staticData: {
            additionalProperties: true,
            description:
              "The facts that the tool returns to the LLM, as a JSON object. Specific, well-named keys help the LLM to find the right one.",
            type: "object",
          },
        },
        required: ["staticData"],
        title: "SAMPluginStaticSpecData",
        type: "object",
      },
    },
    description: "The manifest of a StaticPlugin: a tool that returns facts written in the manifest itself.",
    externalDocs: {
      description: "The documentation of StaticPlugin.",
      url: "https://docs.smarter.sh/smarter-resources/llmtool/plugin/static.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "The name, description, version, tags and annotations of the Plugin.",
      },
      spec: { $ref: "#/$defs/SAMPluginStaticSpec", description: "The settings of the StaticPlugin." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Plugin. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMStaticPlugin",
    type: "object",
  },
  User: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMUserAccountMembership: {
        description:
          "One entry of a User manifest's `spec.accounts`: the person's membership of one account.\n\nA person can belong to several accounts, and have a different role in each. For example, an instructor administers\nthe accounts of the two class sections that she teaches, and is an ordinary member of the evening course in which\nshe is a student. Her manifest then has three entries.\n\n`apply` creates each membership that is missing, and updates the others. Removing an entry from the manifest does\nnot end the membership, because that would delete every resource that the person owns in the account. An account may\nbe listed only once.",
        properties: {
          accountNumber: { description: "The number of an account that the User belongs to.", type: "string" },
          isAccountAdmin: {
            default: false,
            description:
              "Whether the User administers this account, and only this one: manages every resource in it. Default: false.",
            type: "boolean",
          },
        },
        required: ["accountNumber"],
        title: "SAMUserAccountMembership",
        type: "object",
      },
      SAMUserMetadata: {
        description:
          "The `metadata` of a User manifest: the identity of the user that the manifest describes.\n\n`username` is the name with which the person signs in. `apply` updates the user who has it, or creates them, and\nnever changes a username. The other commands receive only a name, which they compare with the username, so give\n`name` and `username` the same value.\n\nA user has no description, version, tags or annotations of their own. Smarter stores these with each of the user's\nmemberships of an account.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          username: { description: "The username with which the person signs in.", type: "string" },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version", "username"],
        title: "SAMUserMetadata",
        type: "object",
      },
      SAMUserSpec: {
        description:
          "The `spec` of a User manifest: who the person is, and to which accounts they belong.\n\n`config` is required, and describes the person. `accounts` is optional: without it, the user becomes a member of\nthe account of whoever applies the manifest.\n\n`describe` includes `accounts` only for a superuser, so that the administrators of one account cannot see to\nwhich others a user belongs.",
        properties: {
          accounts: {
            anyOf: [{ items: { $ref: "#/$defs/SAMUserAccountMembership" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The accounts that the User belongs to, e.g. the departments of an organization, each with whether the user administers it. Omitted, the user belongs to the account of whoever applies the manifest. Apply adds each membership that is missing and updates the others, but never removes one, which would delete every resource that the user owns in that account. A superuser may list any account; anyone else only accounts that they administer.",
          },
          config: {
            $ref: "#/$defs/SAMUserSpecConfig",
            description: "The person's name, email address, status and password.",
          },
        },
        required: ["config"],
        title: "SAMUserSpec",
        type: "object",
      },
      SAMUserSpecConfig: {
        description:
          "The `spec.config` of a User manifest: the person's name, email address, status and password.\n\n`apply` copies these values onto the user, so a value that the manifest omits is replaced by its default.\n\n- `isActive`: whether the user may sign in. The `deploy` and `undeploy` commands set the same value.\n- `isStaff`: whether the user has access to the Django admin site, and administers every account to which they\n  belong. To give someone authority over one account only, use `isAccountAdmin` in `spec.accounts`.\n- `passwordSecret`: the name of a Secret whose value becomes the user's password each time the manifest is\n  applied. Omit it to leave the password unchanged. `describe` always returns null, and never shows which Secret\n  was used.",
        properties: {
          email: { description: "The person's email address.", type: "string" },
          firstName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The person's first name.",
          },
          isActive: { description: "Whether the person can sign in.", type: "boolean" },
          isStaff: {
            anyOf: [{ type: "boolean" }, { type: "null" }],
            default: false,
            description:
              "Whether the person can use the Django admin site, and administers every account to which they belong.",
          },
          lastName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The person's last name.",
          },
          passwordSecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of a Secret whose value becomes the User's password, each time the manifest is applied, e.g. the published password of a demonstration user. A manifest never holds a password itself. Only a superuser may set it.",
          },
        },
        required: ["email", "isActive"],
        title: "SAMUserSpecConfig",
        type: "object",
      },
      SAMUserStatus: {
        description:
          "The `status` of a User manifest: facts about the user that a manifest cannot set.\n\n`describe` returns it for an existing user, and `apply` ignores it.\n\n**Fields**\n\n- `account_number`: the number of an account to which the user belongs. A user may belong to several, all of which\n  a superuser sees in `spec.accounts`.\n- `username`: the username of the user that the manifest describes.\n- `created`: the date and time at which the user joined the platform.\n- `modified`: the user's last sign-in, or the same as `created` if they have never signed in.",
        properties: {
          account_number: {
            description: "The number of an account to which the user belongs. Read only.",
            type: "string",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username with which the user signs in. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "account_number", "username"],
        title: "SAMUserStatus",
        type: "object",
      },
    },
    description:
      "The manifest of a user: a person who can sign in to Smarter, and the accounts to which they belong.\n\nA person has one user on a platform, however many groups they belong to. An instructor who teaches two class\nsections has one User manifest, which lists the accounts of both sections.\n\n`smarter apply` creates or changes the user that a manifest describes, which only a superuser may do, and\n`smarter describe` returns the manifest of an existing user. For example:\n\n```yaml\napiVersion: smarter.sh/v1\nkind: User\nmetadata:\n  name: maria\n  username: maria\n  description: Teaches Biology 101\n  version: 1.0.0\nspec:\n  config:\n    firstName: Maria\n    lastName: Example\n    email: maria@example.com\n    isActive: true\n  accounts:\n    - accountNumber: \"1234-5678-9012\"\n      isAccountAdmin: true\n```\n\n**Fields**\n\n- `metadata`: the username, and a description of the person's role.\n- `spec`: the person's name, email address and permissions, in `config`, and the accounts to which they belong,\n  in `accounts`.\n- `status`: what Smarter reports about the user, such as when they joined. It is read-only, and ignored in a\n  manifest that is applied.\n\nA manifest never contains a password. `spec.config.passwordSecret` can name a Secret that contains one.",
    externalDocs: {
      description: "The documentation of User.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-account.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMUserMetadata",
        description: "The name, description, version, tags and annotations of the User.",
      },
      spec: { $ref: "#/$defs/SAMUserSpec", description: "The settings of the User." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMUserStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the User. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMUser",
    type: "object",
  },
  Vectorsearch: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMVectorsearchMetadata: {
        description: "The `metadata` of a Vectorsearch.\n\nAn LLMClient lists the search by `name` in its `spec`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMVectorsearchMetadata",
        type: "object",
      },
      SAMVectorsearchSpec: {
        description: "The `spec` of a Vectorsearch manifest, whose `config` defines the search.",
        properties: {
          config: {
            $ref: "#/$defs/SAMVectorsearchSpecConfig",
            description: "The Vectorstore to search, and which of its passages to return.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["config"],
        title: "SAMVectorsearchSpec",
        type: "object",
      },
      SAMVectorsearchSpecConfig: {
        description: "The Vectorstore that is searched, and which of its passages are returned.",
        properties: {
          auth_secret_name: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Secret that holds the credential for the Vectorstore, if it requires one.",
          },
          fetch_k: {
            anyOf: [{ exclusiveMinimum: 0, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "The number of passages to fetch before they are re-ranked for diversity. Only with the search_type mmr.",
          },
          is_enabled: { default: true, description: "Whether the Vectorsearch can be used.", type: "boolean" },
          k: {
            default: 4,
            description: "The number of passages that a search returns.",
            exclusiveMinimum: 0,
            type: "integer",
          },
          lambda_mult: {
            anyOf: [{ maximum: 1, minimum: 0, type: "number" }, { type: "null" }],
            default: null,
            description:
              "The balance between diversity and relevance, from 0, the most diverse, to 1, the most relevant. Only with the search_type mmr.",
          },
          metadata_filter: {
            anyOf: [{ additionalProperties: true, type: "object" }, { type: "null" }],
            default: null,
            description: "The metadata that a passage must have to be returned, e.g. {'source': 'faq'}.",
          },
          score_threshold: {
            anyOf: [{ maximum: 1, minimum: 0, type: "number" }, { type: "null" }],
            default: null,
            description:
              "The lowest relevance score at which a passage is returned. Only with the search_type similarity_score_threshold.",
          },
          search_type: {
            $ref: "#/$defs/VectorsearchSearchType",
            default: "similarity",
            description:
              "How passages are chosen: by similarity, by similarity above a threshold, or by maximal marginal relevance (mmr), which avoids near-duplicates.",
          },
          vectorstore_name: { description: "The name of the Vectorstore to search.", type: "string" },
        },
        required: ["vectorstore_name"],
        title: "SAMVectorsearchSpecConfig",
        type: "object",
      },
      SAMVectorsearchStatus: {
        description: "The owner of a Vectorsearch, as `smarter describe` reports it.",
        properties: {
          accountNumber: { description: "The account number of the Vectorsearch's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Vectorsearch's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMVectorsearchStatus",
        type: "object",
      },
      VectorsearchSearchType: {
        description: "How a Vectorsearch chooses the passages that it returns.",
        enum: ["similarity", "similarity_score_threshold", "mmr"],
        title: "VectorsearchSearchType",
        type: "string",
      },
    },
    description: "The manifest of a Vectorsearch: a tool that searches a Vectorstore's documents by meaning.",
    externalDocs: {
      description: "The documentation of Vectorsearch.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-vectorsearch.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMVectorsearchMetadata",
        description: "The name, description, version, tags and annotations of the Vectorsearch.",
      },
      spec: { $ref: "#/$defs/SAMVectorsearchSpec", description: "The settings of the Vectorsearch." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMVectorsearchStatus" }, { type: "null" }],
        default: null,
        description:
          "What Smarter reports about the Vectorsearch. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMVectorsearch",
    type: "object",
  },
  Vectorstore: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMVectorstoreCondition: {
        description:
          "One of the things that a Vectorstore's database needs before it is ready, and whether it has it.\n\nA deploy has several independent points of failure, e.g. a refused api key, a volume that isn't\nbound, or a server whose image can't be pulled. Each is a condition, as in Kubernetes: its\n`status` is `True` when it is met, `False` when it isn't, and `Unknown` before it is\nchecked. A Pinecone or Qdrant Cloud Vectorstore has the conditions `Credentials` and `Index`,\nand a self-hosted one also `Volume` and `Server`.\n\nRead only.",
        properties: {
          lastTransitionTime: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the status last changed.",
          },
          message: { default: "", description: "The reason for the status, as a sentence.", type: "string" },
          reason: {
            default: "",
            description: "The reason for the status, as one word, e.g. Bound or ImagePullBackOff.",
            type: "string",
          },
          status: {
            description: "Whether the requirement is met: True, False, or Unknown until it is checked.",
            enum: ["True", "False", "Unknown"],
            type: "string",
          },
          type: {
            description: "The requirement that the condition describes: Credentials, Volume, Server or Index.",
            enum: ["Credentials", "Volume", "Server", "Index"],
            type: "string",
          },
        },
        required: ["type", "status"],
        title: "SAMVectorstoreCondition",
        type: "object",
      },
      SAMVectorstoreEmbeddings: {
        description: "How documents and queries are split into chunks and converted to vectors.",
        properties: {
          batchSize: {
            default: 64,
            description:
              "The number of chunks in each request to the embeddings API, and in each write to the database.",
            maximum: 1000,
            minimum: 1,
            type: "integer",
          },
          chunkOverlap: {
            default: 200,
            description: "The number of characters that consecutive chunks have in common.",
            maximum: 2000,
            minimum: 0,
            type: "integer",
          },
          chunkSize: {
            default: 1000,
            description: "The number of characters in each chunk of a document.",
            maximum: 8000,
            minimum: 100,
            type: "integer",
          },
          dimensions: {
            anyOf: [{ maximum: 20000, minimum: 1, type: "integer" }, { type: "null" }],
            default: null,
            description:
              "The number of dimensions to request from a model that supports several, e.g. text-embedding-3-small. It must equal index.dimension.",
          },
          model: { description: "The embeddings model, e.g. text-embedding-3-small.", minLength: 1, type: "string" },
          provider: {
            description: "The name of a Provider with an OpenAI-compatible embeddings API, e.g. openai.",
            minLength: 1,
            type: "string",
          },
        },
        required: ["provider", "model"],
        title: "SAMVectorstoreEmbeddings",
        type: "object",
      },
      SAMVectorstoreIndex: {
        description: "The Pinecone index, or Qdrant collection, that holds the vectors.",
        properties: {
          deletionProtection: {
            default: false,
            description: "Whether Smarter refuses to destroy the database.",
            type: "boolean",
          },
          dimension: {
            description: "The number of dimensions of each vector, which the embeddings model determines.",
            maximum: 20000,
            minimum: 1,
            type: "integer",
          },
          metric: {
            default: "cosine",
            description: "How the similarity of two vectors is measured: cosine, euclidean or dotproduct.",
            enum: ["cosine", "euclidean", "dotproduct"],
            type: "string",
          },
          name: {
            anyOf: [{ maxLength: 45, type: "string" }, { type: "null" }],
            default: null,
            description:
              "The index or collection's name, in lowercase letters, digits and hyphens. Defaults to the manifest's name, with the account number for a managed service.",
          },
        },
        required: ["dimension"],
        title: "SAMVectorstoreIndex",
        type: "object",
      },
      SAMVectorstoreMaintenance: {
        description: "The snapshots that Smarter takes of a Vectorstore.",
        properties: {
          snapshotIntervalHours: {
            default: 24,
            description: "The number of hours between snapshots.",
            maximum: 720,
            minimum: 1,
            type: "integer",
          },
          snapshotRetention: {
            default: 7,
            description: "The number of snapshots to keep. Older ones are deleted.",
            maximum: 100,
            minimum: 1,
            type: "integer",
          },
          snapshots: {
            default: true,
            description: "Whether to take snapshots of a Qdrant database, or backups of a Pinecone one.",
            type: "boolean",
          },
        },
        title: "SAMVectorstoreMaintenance",
        type: "object",
      },
      SAMVectorstoreMetadata: {
        description: "The `metadata` of a Vectorstore.\n\nA Vectorsearch refers to the store by its `name`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version"],
        title: "SAMVectorstoreMetadata",
        type: "object",
      },
      SAMVectorstorePinecone: {
        description: "The cloud and region in which Pinecone runs a serverless index.",
        properties: {
          cloud: {
            default: "aws",
            description: "The cloud in which the index runs: aws, gcp or azure.",
            enum: ["aws", "gcp", "azure"],
            type: "string",
          },
          region: {
            default: "us-east-1",
            description: "The cloud region in which the index runs, e.g. us-east-1.",
            minLength: 1,
            type: "string",
          },
        },
        title: "SAMVectorstorePinecone",
        type: "object",
      },
      SAMVectorstoreSelfHosted: {
        description: "The resources of the Qdrant server that Smarter runs on Kubernetes.",
        properties: {
          cpu: { default: "500m", description: "The CPU request of the server, e.g. 500m.", type: "string" },
          image: {
            default: "qdrant/qdrant:v1.19.1",
            description: "The container image of the Qdrant server.",
            type: "string",
          },
          memory: { default: "1Gi", description: "The memory request of the server, e.g. 1Gi.", type: "string" },
          storage: {
            default: "10Gi",
            description: "The size of the volume that holds the vectors, e.g. 10Gi.",
            type: "string",
          },
          storageClass: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The Kubernetes storage class of the volume. Defaults to the cluster's default class.",
          },
        },
        title: "SAMVectorstoreSelfHosted",
        type: "object",
      },
      SAMVectorstoreSpec: {
        description: "The `spec` of a Vectorstore manifest: the database, where it runs, and how text becomes vectors.",
        properties: {
          backend: {
            description: "The vector database: qdrant or pinecone.",
            enum: ["qdrant", "pinecone"],
            type: "string",
          },
          connection: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description:
              "The name of the ApiConnection with the URL and API key of the cloud service, e.g. https://api.pinecone.io or the URL of a Qdrant Cloud cluster. Only with managed hosting.",
          },
          embeddings: { $ref: "#/$defs/SAMVectorstoreEmbeddings" },
          hosting: {
            default: "managed",
            description:
              "Where the database runs: self_hosted, on the platform's Kubernetes cluster (qdrant only), or managed, at a cloud service that Smarter reaches through the ApiConnection in connection.",
            enum: ["self_hosted", "managed"],
            type: "string",
          },
          index: {
            $ref: "#/$defs/SAMVectorstoreIndex",
            description: "The index, or collection, that holds the vectors.",
          },
          isActive: { default: true, description: "Whether the Vectorstore can be used.", type: "boolean" },
          maintenance: {
            $ref: "#/$defs/SAMVectorstoreMaintenance",
            description: "The snapshots that Smarter takes of the database.",
          },
          pinecone: {
            anyOf: [{ $ref: "#/$defs/SAMVectorstorePinecone" }, { type: "null" }],
            default: null,
            description: "The cloud and region of the index. Only with the pinecone backend.",
          },
          selfHosted: {
            anyOf: [{ $ref: "#/$defs/SAMVectorstoreSelfHosted" }, { type: "null" }],
            default: null,
            description: "The resources of the Qdrant server. Only with self_hosted hosting.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
        },
        required: ["backend", "index", "embeddings"],
        title: "SAMVectorstoreSpec",
        type: "object",
      },
      SAMVectorstoreStatus: {
        description: "The state, address and contents of a Vectorstore.\n\nRead only.",
        properties: {
          accountNumber: { description: "The account number of the Vectorstore's owner. Read only.", type: "string" },
          apiKeySecret: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Secret that holds the API key of a self-hosted database. Read only.",
          },
          attempt: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The number of times that the last deploy has checked the database. Read only.",
          },
          conditions: {
            description:
              "The requirements that the database must meet to be ready, as of the last deploy or check. Read only.",
            items: { $ref: "#/$defs/SAMVectorstoreCondition" },
            type: "array",
          },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          deployedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the Vectorstore was deployed. Read only.",
          },
          documentCount: {
            default: 0,
            description: "The number of documents that have been loaded. Read only.",
            type: "integer",
          },
          endpoint: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The URL of the database. Read only.",
          },
          indexName: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The name of the Pinecone index or Qdrant collection. Read only.",
          },
          lastCheckedAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When Smarter last checked the database. Read only.",
          },
          lastError: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The last error of the last deploy, even if a later attempt succeeded. Read only.",
          },
          lastMaintenanceAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When maintenance last ran. Read only.",
          },
          lastSnapshotAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When the last snapshot was taken. Read only.",
          },
          maxAttempts: {
            anyOf: [{ type: "integer" }, { type: "null" }],
            default: null,
            description: "The number of checks after which a deploy fails. Read only.",
          },
          message: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "What a deploy in progress is waiting for, or why the last one failed. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          nextRetryAt: {
            anyOf: [{ format: "date-time", type: "string" }, { type: "null" }],
            default: null,
            description: "When a deploy in progress checks the database again. Read only.",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          snapshotCount: {
            default: 0,
            description: "The number of snapshots or backups that are kept. Read only.",
            type: "integer",
          },
          username: { description: "The username of the Vectorstore's owner. Read only.", type: "string" },
          vectorCount: {
            default: 0,
            description: "The number of vectors in the database at lastCheckedAt. Read only.",
            type: "integer",
          },
          vectorstoreStatus: {
            description:
              "The state of the Vectorstore: pending, provisioning, ready, stopped, failed or deleting. Read only.",
            type: "string",
          },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username", "vectorstoreStatus"],
        title: "SAMVectorstoreStatus",
        type: "object",
      },
    },
    description: "The manifest of a Vectorstore: a vector database of documents, which an LLM can search by meaning.",
    externalDocs: {
      description: "The documentation of Vectorstore.",
      url: "https://docs.smarter.sh/smarter-resources/smarter-vectorstore.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMVectorstoreMetadata",
        description: "The name, description, version, tags and annotations of the Vectorstore.",
      },
      spec: { $ref: "#/$defs/SAMVectorstoreSpec", description: "The settings of the Vectorstore." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMVectorstoreStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Vectorstore. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMVectorstore",
    type: "object",
  },
  WebsearchPlugin: {
    $defs: {
      SAMDependency: {
        description:
          'A reference to a dependent resource, in the `status.dependencies` of a manifest.\n\nA resource can\'t be deleted while other resources refer to it. `status.dependencies` lists them. For example, if\nthe LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`\nreturns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,\nfirst remove it from the LLMClient\'s manifest, or delete the LLMClient.\n\nThe list contains only the resources that the caller may read. A deletion can therefore fail although the list is\nempty, because a resource in another account refers to this one.\n\n**Fields**\n\n- `kind`: the dependent resource\'s SAM kind.\n- `name`: the dependent resource\'s name.',
        properties: {
          kind: { description: "The dependent resource's SAM kind, e.g. LLMClient. Read only.", type: "string" },
          name: { description: "The dependent resource's name, e.g. support_bot. Read only.", type: "string" },
        },
        required: ["kind", "name"],
        title: "SAMDependency",
        type: "object",
      },
      SAMPluginCommonMetadata: {
        description: "The `metadata` of a plugin.\n\nAn LLMClient lists the plugin by `name` in its `spec.plugins`.",
        properties: {
          annotations: {
            anyOf: [{ additionalProperties: { type: "string" }, type: "object" }, { type: "null" }],
            description:
              "Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.",
            examples: [{ "acme.com/crm-account-id": "A-10042", "smarter.sh/llmclient/use-case": "customer support" }],
          },
          description: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The purpose of the resource, in fewer than 255 characters.",
          },
          name: {
            description: "The name of the resource, in snake case, e.g. support_bot. At most 50 characters.",
            type: "string",
          },
          pluginClass: {
            description:
              "The class of the plugin. One of: ['static', 'api', 'skill', 'sql', 'websearch', 'imagesearch', 'filelibrary'].",
            type: "string",
          },
          tags: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            description: "Labels for categorizing and finding resources. Example: ['support', 'english'].",
          },
          version: {
            anyOf: [{ type: "string" }, { type: "null" }],
            description: "The author's own version of the manifest, as a semantic version, e.g. 0.1.0.",
          },
        },
        required: ["name", "description", "version", "pluginClass"],
        title: "SAMPluginCommonMetadata",
        type: "object",
      },
      SAMPluginCommonSpecPrompt: {
        description: "The LLM, and the settings, with which a prompt that uses the plugin is answered.",
        properties: {
          maxTokens: {
            default: 2048,
            description: "The largest number of tokens in the LLM's answer. Defaults to 2048.",
            exclusiveMinimum: 0,
            type: "integer",
          },
          model: {
            default: "gpt-6-luna",
            description:
              "The model that answers the prompt. Defaults to gpt-6-luna. One of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol'].",
            type: "string",
          },
          provider: {
            default: "openai",
            description: "The name of the Provider whose LLM answers the prompt, e.g. openai. Defaults to openai.",
            type: "string",
          },
          systemRole: {
            description:
              "The instructions that tell the LLM how to use the data that the plugin returns. Specific instructions give better answers. At most 32768 characters.",
            maxLength: 32768,
            type: "string",
          },
          temperature: {
            default: 1,
            description:
              "How much the LLM's answers vary, from 0, the most predictable, to 1, the most creative. Defaults to 1.0.",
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
        description:
          "When a plugin's tool is offered to the LLM: always, or only for prompts that contain a search term.",
        properties: {
          directive: {
            description: "When the plugin's tool is offered to the LLM. One of: ['search_terms', 'always'].",
            type: "string",
          },
          searchTerms: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The words that offer the tool to the LLM when one of them is in the prompt. Only with the directive search_terms. Terms of one or two words work best, in a list of a few dozen at most.",
          },
        },
        required: ["directive"],
        title: "SAMPluginCommonSpecSelector",
        type: "object",
      },
      SAMPluginCommonStatus: {
        description: "The owner of a plugin, as `smarter describe` reports it.",
        properties: {
          accountNumber: { description: "The account number of the Plugin's owner. Read only.", type: "string" },
          created: { description: "When the resource was created. Read only.", format: "date-time", type: "string" },
          dependencies: {
            anyOf: [{ items: { $ref: "#/$defs/SAMDependency" }, type: "array" }, { type: "null" }],
            default: null,
            description:
              "The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.",
          },
          modified: {
            description: "When the resource was last changed. Read only.",
            format: "date-time",
            type: "string",
          },
          recordLocator: {
            description: "The resource's unique identifier in Smarter's reports and logs. Read only.",
            type: "string",
          },
          username: { description: "The username of the Plugin's owner. Read only.", type: "string" },
        },
        required: ["recordLocator", "created", "modified", "accountNumber", "username"],
        title: "SAMPluginCommonStatus",
        type: "object",
      },
      SAMWebsearchPluginSpec: {
        description: "The `spec` of a WebsearchPlugin manifest: the plugin fields, and the settings of the web search.",
        properties: {
          prompt: { $ref: "#/$defs/SAMPluginCommonSpecPrompt" },
          selector: {
            $ref: "#/$defs/SAMPluginCommonSpecSelector",
            description: "When the plugin's tool is offered to the LLM.",
          },
          sharing: {
            anyOf: [{ enum: ["private", "shared"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.",
          },
          websearchData: {
            $ref: "#/$defs/WebsearchData",
            description: "The searches and page reads that the tool can make, and the domains that it may reach.",
          },
        },
        required: ["selector", "prompt", "websearchData"],
        title: "SAMWebsearchPluginSpec",
        type: "object",
      },
      WebsearchData: {
        description: "The operations of a WebsearchPlugin, the domains that it may reach, and its cache lifetime.",
        properties: {
          allowedDomains: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description: "If not empty, only these domains, and their subdomains, may be searched and read.",
          },
          blockedDomains: {
            anyOf: [{ items: { type: "string" }, type: "array" }, { type: "null" }],
            default: null,
            description: "These domains, and their subdomains, are never searched nor read.",
          },
          cacheTtl: {
            default: 3600,
            description: "Seconds to cache search results and web pages. 0 disables caching.",
            maximum: 86400,
            minimum: 0,
            type: "integer",
          },
          fetch: {
            anyOf: [{ $ref: "#/$defs/WebsearchFetch" }, { type: "null" }],
            default: null,
            description: "The settings for reading a web page by its URL. Omitted, the tool can't read pages.",
          },
          search: {
            anyOf: [{ $ref: "#/$defs/WebsearchSearch" }, { type: "null" }],
            default: null,
            description:
              "The settings of web searches, which require a web search API key. Omitted, the tool can't search.",
          },
          timeout: {
            default: 15,
            description: "The number of seconds to wait for each web request, from 1 to 60.",
            maximum: 60,
            minimum: 1,
            type: "integer",
          },
        },
        title: "WebsearchData",
        type: "object",
      },
      WebsearchFetch: {
        description: "The limits within which a WebsearchPlugin reads web pages.",
        properties: {
          maxCharacters: {
            default: 20000,
            description:
              "The maximum number of characters of a web page to return, 1000 to 100000. Longer pages are truncated.",
            maximum: 100000,
            minimum: 1000,
            type: "integer",
          },
          respectRobotsTxt: {
            default: true,
            description: "Whether to respect the robots.txt file of each website.",
            type: "boolean",
          },
        },
        title: "WebsearchFetch",
        type: "object",
      },
      WebsearchSearch: {
        description: "The web search API that a WebsearchPlugin uses, and the parameters of its searches.",
        properties: {
          apiKey: {
            description:
              "The name of the Smarter Secret that contains the web search API's api key. The api key itself is never included in the manifest.",
            type: "string",
          },
          country: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "An ISO 3166-1 alpha-2 country code, e.g. us, to localize results.",
          },
          freshness: {
            anyOf: [{ enum: ["day", "week", "month", "year"], type: "string" }, { type: "null" }],
            default: null,
            description:
              "By default, restrict results to those published within the last ['day', 'week', 'month', 'year']. The LLM can override this per search.",
          },
          language: {
            anyOf: [{ type: "string" }, { type: "null" }],
            default: null,
            description: "The ISO 639-1 code of the language of the results, e.g. en.",
          },
          maxResults: {
            default: 5,
            description: "The maximum number of results per search, 1 to 20.",
            maximum: 20,
            minimum: 1,
            type: "integer",
          },
          provider: {
            description: "The web search API to use. One of: ['brave', 'tavily'].",
            enum: ["brave", "tavily"],
            type: "string",
          },
          safeSearch: {
            default: "moderate",
            description: "Adult content filtering. One of: ['off', 'moderate', 'strict']",
            enum: ["off", "moderate", "strict"],
            type: "string",
          },
        },
        required: ["provider", "apiKey"],
        title: "WebsearchSearch",
        type: "object",
      },
    },
    description: "The manifest of a WebsearchPlugin: a tool that searches the web and reads web pages.",
    externalDocs: {
      description: "The documentation of WebsearchPlugin.",
      url: "https://docs.smarter.sh/smarter-resources/llmtool/plugin/websearch.html",
    },
    properties: {
      apiVersion: { description: "The version of the manifest's format: smarter.sh/v1.", type: "string" },
      kind: { description: "The kind of resource that the manifest declares.", type: "string" },
      metadata: {
        $ref: "#/$defs/SAMPluginCommonMetadata",
        description: "The name, description, version, tags and annotations of the Plugin.",
      },
      spec: { $ref: "#/$defs/SAMWebsearchPluginSpec", description: "The settings of the WebsearchPlugin." },
      status: {
        anyOf: [{ $ref: "#/$defs/SAMPluginCommonStatus" }, { type: "null" }],
        default: null,
        description: "What Smarter reports about the Plugin. Read only: it is ignored when a manifest is applied.",
      },
    },
    required: ["apiVersion", "kind", "metadata", "spec"],
    title: "SAMWebsearchPlugin",
    type: "object",
  },
};
