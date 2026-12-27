/**
 * The manifest of a WebsearchPlugin: a tool that searches the web and reads web pages.
 *
 * See [WebsearchPlugin](https://docs.smarter.sh/smarter-resources/llmtool/plugin/websearch.html) in the Smarter documentation.
 */

/**
 * The manifest of a WebsearchPlugin: a tool that searches the web and reads web pages.
 */
export interface SAMWebsearchPlugin {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMPluginCommonMetadata;
  spec: SAMWebsearchPluginSpec;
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
 * The settings of the WebsearchPlugin.
 */
export interface SAMWebsearchPluginSpec {
  prompt: SAMPluginCommonSpecPrompt;
  selector: SAMPluginCommonSpecSelector;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  websearchData: WebsearchData;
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
 * The searches and page reads that the tool can make, and the domains that it may reach.
 */
export interface WebsearchData {
  /**
   * If not empty, only these domains, and their subdomains, may be searched and read.
   */
  allowedDomains?: string[] | null;
  /**
   * These domains, and their subdomains, are never searched nor read.
   */
  blockedDomains?: string[] | null;
  /**
   * Seconds to cache search results and web pages. 0 disables caching.
   */
  cacheTtl?: number;
  /**
   * The settings for reading a web page by its URL. Omitted, the tool can't read pages.
   */
  fetch?: WebsearchFetch | null;
  /**
   * The settings of web searches, which require a web search API key. Omitted, the tool can't search.
   */
  search?: WebsearchSearch | null;
  /**
   * The number of seconds to wait for each web request, from 1 to 60.
   */
  timeout?: number;
  [k: string]: unknown | undefined;
}
/**
 * The limits within which a WebsearchPlugin reads web pages.
 */
export interface WebsearchFetch {
  /**
   * The maximum number of characters of a web page to return, 1000 to 100000. Longer pages are truncated.
   */
  maxCharacters?: number;
  /**
   * Whether to respect the robots.txt file of each website.
   */
  respectRobotsTxt?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * The web search API that a WebsearchPlugin uses, and the parameters of its searches.
 */
export interface WebsearchSearch {
  /**
   * The name of the Smarter Secret that contains the web search API's api key. The api key itself is never included in the manifest.
   */
  apiKey: string;
  /**
   * An ISO 3166-1 alpha-2 country code, e.g. us, to localize results.
   */
  country?: string | null;
  /**
   * By default, restrict results to those published within the last ['day', 'week', 'month', 'year']. The LLM can override this per search.
   */
  freshness?: ("day" | "week" | "month" | "year") | null;
  /**
   * The ISO 639-1 code of the language of the results, e.g. en.
   */
  language?: string | null;
  /**
   * The maximum number of results per search, 1 to 20.
   */
  maxResults?: number;
  /**
   * The web search API to use. One of: ['brave', 'tavily'].
   */
  provider: "brave" | "tavily";
  /**
   * Adult content filtering. One of: ['off', 'moderate', 'strict']
   */
  safeSearch?: "off" | "moderate" | "strict";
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
