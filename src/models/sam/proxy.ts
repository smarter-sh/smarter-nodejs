/**
 * The manifest of a Proxy: a governed route from an application to an LLM provider's API.
 *
 * See [Proxy](https://docs.smarter.sh/smarter-resources/smarter-proxy.html) in the Smarter documentation.
 */

/**
 * The manifest of a Proxy: a governed route from an application to an LLM provider's API.
 */
export interface SAMProxy {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMProxyMetadata;
  spec: SAMProxySpec;
  /**
   * What Smarter reports about the Proxy. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMProxyStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Proxy.
 */
export interface SAMProxyMetadata {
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
 * The settings of the Proxy.
 */
export interface SAMProxySpec {
  /**
   * Glob patterns of the paths, relative to baseUrl, that callers may use, e.g. chat/completions or models/*. Empty allows every path.
   */
  allowedPaths?: string[];
  /**
   * The name of the Secret that contains the provider's API key. It must belong to, or be shared with, the manifest's owner. Defaults to the Provider's API key.
   */
  apiKey?: string | null;
  auth?: SAMProxySpecAuth;
  /**
   * The base URL of the provider's API, e.g. https://api.openai.com/v1/. Defaults to the Provider's base URL.
   */
  baseUrl?: string | null;
  /**
   * The name of a CustomDomain of the owner's account, e.g. llm_example_com, on which the Proxy is also served once the domain is verified, at https://<name>.<domain>/, e.g. https://openai.llm.example.com/, whose root is the provider's base URL. Several Proxies may share a domain. Leave it out to serve the Proxy only at /api/v1/proxy/<name>/.
   */
  customDomain?: string | null;
  /**
   * The names of the Guardrails that screen the requests that the Proxy relays, and the provider's answers. Example: ['pii_redaction_input']. Each must be a Guardrail that you own, or that is shared with you, such as Smarter's built-in guardrails. Input guardrails run on the caller's latest message before it is sent to the provider: a block is refused, in the provider API's own error format, and never reaches the provider. Output guardrails run on the answer before it is returned, streamed or not: a streamed answer is then read whole before any of it is returned. Only the conversation APIs are screened: chat/completions, completions, responses, messages and Gemini's generateContent.
   */
  guardrails?: string[] | null;
  /**
   * Other HTTP headers that are added to every request, e.g. anthropic-version. They replace the caller's headers of the same name.
   */
  headers?: {
    [k: string]: string | undefined;
  };
  /**
   * Whether the Proxy forwards requests. An inactive Proxy refuses every request.
   */
  isActive?: boolean;
  /**
   * Whether the journal entry of each forwarded request keeps the request's and the response's bodies, i.e. the prompts and the completions, with their credentials redacted. Set it to false to keep only the method, path, status and token usage.
   */
  journalBodies?: boolean;
  /**
   * The name of the Provider whose API the Proxy forwards to, e.g. openai. It must belong to, or be shared with, the manifest's owner.
   */
  provider: string;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  /**
   * The largest number of seconds to wait for the provider's response.
   */
  timeout?: number;
  [k: string]: unknown | undefined;
}
/**
 * How the provider expects its API key. Defaults to Authorization: Bearer.
 */
export interface SAMProxySpecAuth {
  /**
   * The HTTP header in which the provider expects its API key, e.g. Authorization (OpenAI), x-api-key (Anthropic) or x-goog-api-key (Google Gemini).
   */
  header?: string;
  /**
   * The prefix of the API key in the header, e.g. Bearer. Empty or null for none, e.g. for x-api-key.
   */
  scheme?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The owner and URL of a Proxy, and the address to which it forwards requests.
 *
 * Read only. Besides ownership, it reports where the Proxy is, and where it forwards to.
 */
export interface SAMProxyStatus {
  /**
   * The account number of the Proxy's owner. Read only.
   */
  accountNumber: string;
  /**
   * The name of the Secret whose API key is added to requests: spec.apiKey, else the Provider's. None if there is none. Read only.
   */
  apiKeySecret?: string | null;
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
   * The base URL of the provider's API, to which requests are forwarded: spec.baseUrl, else the Provider's. Read only.
   */
  upstreamUrl?: string | null;
  /**
   * The URL of the Proxy's passthrough endpoint, to use as the base URL of the provider's SDK: https://<name>.<domain>/ once spec.customDomain is verified, else /api/v1/proxy/<name>/ on the platform. Read only.
   */
  url?: string | null;
  /**
   * The username of the Proxy's owner. Read only.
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
