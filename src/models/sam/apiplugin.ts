/**
 * The manifest of an ApiPlugin: a tool with which an LLM calls a web API.
 *
 * See [ApiPlugin](https://docs.smarter.sh/smarter-resources/llmtool/plugin/api.html) in the Smarter documentation.
 */

/**
 * The JSON Schema data type of the parameter: string, number, integer, boolean, object, array or null.
 */
export type ParameterType = "string" | "number" | "integer" | "boolean" | "object" | "array" | "null";

/**
 * The manifest of an ApiPlugin: a tool with which an LLM calls a web API.
 */
export interface SAMApiPlugin {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMPluginCommonMetadata;
  spec: SAMApiPluginSpec;
  /**
   * What Smarter reports about the Plugin. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMPluginCommonStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Plugin.
 */
export interface SAMPluginCommonMetadata {
  /**
   * Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.
   */
  annotations?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * The purpose of the resource, in fewer than 255 characters.
   */
  description: string | null;
  /**
   * The name of the resource, in snake case, e.g. support_bot. At most 50 characters.
   */
  name: string;
  /**
   * The class of the plugin. One of: ['static', 'api', 'skill', 'sql', 'websearch', 'imagesearch', 'filelibrary'].
   */
  pluginClass: string;
  /**
   * Labels for categorizing and finding resources. Example: ['support', 'english'].
   */
  tags?: string[] | null;
  /**
   * The author's own version of the manifest, as a semantic version, e.g. 0.1.0.
   */
  version: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The settings of the ApiPlugin.
 */
export interface SAMApiPluginSpec {
  apiData: ApiData;
  /**
   * The name of the ApiConnection through which the request is sent.
   */
  connection: string;
  prompt: SAMPluginCommonSpecPrompt;
  selector: SAMPluginCommonSpecSelector;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * The request to send, and the parameters that the LLM supplies for it.
 */
export interface ApiData {
  /**
   * The JSON body of the request, if it has one.
   */
  body?:
    | {
        [k: string]: unknown | undefined;
      }
    | unknown[]
    | null;
  /**
   * The endpoint path for the API. Example: '/v1/weather'. {name} stands for the value of a parameter. Here, and in the values of urlParams, headers and body, {smarter_user_id} stands for the id of the chat's signed-in user, which Smarter supplies. A plugin that uses it is offered to the LLM only in authenticated sessions.
   */
  endpoint: string;
  /**
   * The HTTP headers of the request. Example: [{'name': 'Accept', 'value': 'application/json'}].
   */
  headers?: RequestHeader[] | null;
  /**
   * The largest number of records to return to the LLM. Defaults to 100.
   */
  limit?: number | null;
  /**
   * The HTTP method of the request. Defaults to GET.
   */
  method?: string;
  /**
   * The values that the LLM passes to the API, at least one: each one's name, data type and description. Example: [{'name': 'city', 'type': 'string', 'description': 'City name', 'required': true}]
   *
   * @minItems 1
   */
  parameters: [Parameter, ...Parameter[]];
  /**
   * The value that each parameter takes in a test. Example: [{'name': 'city', 'value': 'San Francisco'}].
   */
  testValues?: TestValue[] | null;
  /**
   * The parameters of the request's query string. Example: [{'key': 'units', 'value': 'metric'}].
   */
  urlParams?: UrlParam[] | null;
  [k: string]: unknown | undefined;
}
/**
 * One HTTP header of a request, such as `Accept: application/json`.
 */
export interface RequestHeader {
  /**
   * The name of the header, e.g. Accept.
   */
  name: string;
  /**
   * The value of the header, e.g. application/json.
   */
  value: string | number | boolean;
  [k: string]: unknown | undefined;
}
/**
 * A parameter of a tool, which the LLM supplies when it calls the tool.
 *
 * This structure is
 * intended to match that which is used in the OpenAPI
 * function calling specification.
 * It is used to define the parameters that a plugin can accept,
 * and also for creating the function calling prompt api.
 */
export interface Parameter {
  /**
   * The value that is used when the LLM supplies none.
   */
  default?: {
    [k: string]: unknown | undefined;
  };
  /**
   * What the parameter means. The LLM reads it to decide which value to pass.
   */
  description?: string | null;
  /**
   * The only values that the parameter accepts. Example: ['Celsius', 'Fahrenheit'].
   */
  enum?: string[] | null;
  /**
   * The name of the parameter, e.g. city.
   */
  name: string;
  /**
   * Whether the LLM must supply a value. Defaults to false.
   */
  required?: boolean;
  type: ParameterType;
  [k: string]: unknown | undefined;
}
/**
 * The value that a parameter takes when the query or request is tested.
 */
export interface TestValue {
  /**
   * The name of the parameter.
   */
  name: string;
  /**
   * The value that the parameter takes in a test.
   */
  value: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * One parameter of a request's query string, such as `units=metric`.
 */
export interface UrlParam {
  /**
   * The name of the parameter, e.g. units.
   */
  key: string;
  /**
   * The value of the parameter, e.g. metric.
   */
  value: string | number | boolean;
  [k: string]: unknown | undefined;
}
/**
 * The LLM, and the settings, with which a prompt that uses the plugin is answered.
 */
export interface SAMPluginCommonSpecPrompt {
  /**
   * The largest number of tokens in the LLM's answer. Defaults to 2048.
   */
  maxTokens?: number;
  /**
   * The model that answers the prompt. Defaults to gpt-6-luna. One of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol'].
   */
  model?: string;
  /**
   * The name of the Provider whose LLM answers the prompt, e.g. openai. Defaults to openai.
   */
  provider?: string;
  /**
   * The instructions that tell the LLM how to use the data that the plugin returns. Specific instructions give better answers. At most 32768 characters.
   */
  systemRole: string;
  /**
   * How much the LLM's answers vary, from 0, the most predictable, to 1, the most creative. Defaults to 1.0.
   */
  temperature?: number;
  [k: string]: unknown | undefined;
}
/**
 * When the plugin's tool is offered to the LLM.
 */
export interface SAMPluginCommonSpecSelector {
  /**
   * When the plugin's tool is offered to the LLM. One of: ['search_terms', 'always'].
   */
  directive: string;
  /**
   * The words that offer the tool to the LLM when one of them is in the prompt. Only with the directive search_terms. Terms of one or two words work best, in a list of a few dozen at most.
   */
  searchTerms?: string[] | null;
  [k: string]: unknown | undefined;
}
/**
 * The owner of a plugin, as `smarter describe` reports it.
 */
export interface SAMPluginCommonStatus {
  /**
   * The account number of the Plugin's owner. Read only.
   */
  accountNumber: string;
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * The username of the Plugin's owner. Read only.
   */
  username: string;
  [k: string]: unknown | undefined;
}
/**
 * A reference to a dependent resource, in the `status.dependencies` of a manifest.
 *
 * A resource can't be deleted while other resources refer to it. `status.dependencies` lists them. For example, if
 * the LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`
 * returns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,
 * first remove it from the LLMClient's manifest, or delete the LLMClient.
 *
 * The list contains only the resources that the caller may read. A deletion can therefore fail although the list is
 * empty, because a resource in another account refers to this one.
 *
 * **Fields**
 *
 * - `kind`: the dependent resource's SAM kind.
 * - `name`: the dependent resource's name.
 */
export interface SAMDependency {
  /**
   * The dependent resource's SAM kind, e.g. LLMClient. Read only.
   */
  kind: string;
  /**
   * The dependent resource's name, e.g. support_bot. Read only.
   */
  name: string;
  [k: string]: unknown | undefined;
}
