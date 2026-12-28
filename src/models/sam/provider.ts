/**
 * The manifest of a Provider: the API of an LLM vendor, such as OpenAI or Anthropic, and the API key for it.
 *
 * See [Provider](https://docs.smarter.sh/smarter-resources/smarter-provider.html) in the Smarter documentation.
 */

/**
 * The manifest of a Provider: the API of an LLM vendor, such as OpenAI or Anthropic, and the API key for it.
 */
export interface SAMProvider {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMProviderMetadata;
  spec: SAMProviderSpec;
  /**
   * What Smarter reports about the Provider. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMProviderStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Provider.
 */
export interface SAMProviderMetadata {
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
 * The settings of the Provider.
 */
export interface SAMProviderSpec {
  provider: SAMProviderSpecProvider;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * The vendor, its API, and the Secret that holds the API key for it.
 */
export interface SAMProviderSpecProvider {
  /**
   * The api that the Provider speaks: 'openai-chat-completions', OpenAI's v1/chat/completions, which most providers offer, or 'anthropic-messages', Anthropic's v1/messages. Smarter translates its requests into it.
   */
  api?: "openai-chat-completions" | "anthropic-messages";
  /**
   * The name of the Secret that holds the API key for the vendor's API.
   */
  api_key?: string | null;
  /**
   * The base URL of the vendor's API, e.g. https://api.openai.com/v1/.
   */
  base_url?: string | null;
  /**
   * The path, below base_url, that Smarter requests to test the connection and the API key, e.g. /models. It must answer a GET request with status 200.
   */
  connectivity_test_path?: string | null;
  /**
   * The email address for general questions to the vendor.
   */
  contact_email?: string | null;
  /**
   * A short description of the vendor and its models.
   */
  description?: string | null;
  /**
   * The URL of the vendor's API documentation.
   */
  docs_url?: string | null;
  /**
   * The URL of the vendor's logo.
   */
  logo?: string | null;
  /**
   * The name of the Provider. Case sensitive. Must be unique and not empty, with no leading or trailing whitespace and no special characters. examples: 'OpenAI', 'GoogleAI', 'MetaAI'.
   */
  name: string;
  /**
   * The URL of the vendor's privacy policy.
   */
  privacy_policy_url?: string | null;
  /**
   * The email address of the vendor's technical support.
   */
  support_email?: string | null;
  /**
   * The URL of the vendor's terms of service.
   */
  terms_of_service_url?: string | null;
  /**
   * The URL of the vendor's website.
   */
  website_url?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The state of a Provider, and the results of its verifications.
 */
export interface SAMProviderStatus {
  /**
   * Whether the Provider meets the conditions to be activated. Read only.
   */
  can_activate?: boolean;
  /**
   * When the contact email address was verified. Read only.
   */
  contact_email_verified?: string | null;
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * Whether the Provider can be used. Read only.
   */
  is_active: boolean;
  /**
   * Whether the Provider is deprecated. Read only.
   */
  is_deprecated: boolean;
  /**
   * Whether the Provider has been flagged for review. Read only.
   */
  is_flagged: boolean;
  /**
   * Whether the Provider is suspended. Read only.
   */
  is_suspended: boolean;
  /**
   * Whether the Provider has passed its verification tests. Read only.
   */
  is_verified: boolean;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The email address of the user who has asked to own the Provider. Read only.
   */
  ownership_requested?: string | null;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * When the support email address was verified. Read only.
   */
  support_email_verified?: string | null;
  /**
   * When the vendor's terms of service were accepted. Read only.
   */
  tos_accepted_at?: string | null;
  /**
   * The email address of the user who accepted the vendor's terms of service. Read only.
   */
  tos_accepted_by?: string | null;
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
