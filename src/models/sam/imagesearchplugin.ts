/**
 * The manifest of an ImageSearchPlugin: a tool that searches the web for images.
 *
 * See [ImageSearchPlugin](https://docs.smarter.sh/smarter-resources/llmtool/plugin/image-search.html) in the Smarter documentation.
 */

/**
 * The manifest of an ImageSearchPlugin: a tool that searches the web for images.
 */
export interface SAMImageSearchPlugin {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMPluginCommonMetadata;
  spec: SAMImageSearchPluginSpec;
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
 * The settings of the ImageSearchPlugin.
 */
export interface SAMImageSearchPluginSpec {
  imageSearchData?: ImageSearchData;
  prompt: SAMPluginCommonSpecPrompt;
  selector: SAMPluginCommonSpecSelector;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * The API key, parameters, filters and cache lifetime of the image search.
 */
export interface ImageSearchData {
  /**
   * The name of the Smarter Secret that contains a Brave Search API key. The api key itself is never included in the manifest.
   */
  apiKey?: string;
  /**
   * The number of seconds for which search results are cached. 0 disables the cache.
   */
  cacheTtl?: number;
  filters?: ImageSearchFilters;
  /**
   * Whether the LLM may set every Brave Image Search API parameter in each tool call: count (up to 20), country, search_lang, safesearch and spellcheck. searchParams are then the defaults. If false, the LLM may only lower the count.
   */
  llmSearchParams?: boolean;
  /**
   * Optional search terms appended to every query that the LLM sends, e.g. 'black and white photograph'. The LLM always supplies the query itself, e.g. 'formula 1 race cars', so that Brave searches for 'formula 1 race cars black and white photograph'.
   */
  queryTerms?: string | null;
  searchParams?: ImageSearchParams;
  /**
   * The number of seconds to wait for each web request, from 1 to 60.
   */
  timeout?: number;
  /**
   * Only return image urls that respond to a request with HTTP 200, and not with a web page. Urls are always https.
   */
  validateUrls?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * The rules by which Smarter discards images from the search results.
 */
export interface ImageSearchFilters {
  /**
   * If not empty, only images from web pages on these domains, and their subdomains.
   */
  allowedDomains?: string[] | null;
  /**
   * Never images on these domains, nor from web pages on them, including their subdomains.
   */
  blockedDomains?: string[] | null;
  /**
   * Only images of these file types, separated by '|', e.g. jpg|png. Any of: ['jpg', 'png', 'gif', 'svg', 'webp', 'avif', 'bmp', 'ico']
   */
  fileType?: string | null;
  /**
   * Only images at least this many pixels high. Images whose height Brave does not report are skipped.
   */
  minHeight?: number | null;
  /**
   * Only images at least this many pixels wide. Images whose width Brave does not report are skipped.
   */
  minWidth?: number | null;
  [k: string]: unknown | undefined;
}
/**
 * The parameters of each request to the Brave Image Search API.
 */
export interface ImageSearchParams {
  /**
   * The largest number of images that one search returns, from 1 to 20.
   */
  count?: number;
  /**
   * The two-letter code of the country whose results are preferred, e.g. us, or all for worldwide results.
   */
  country?: string | null;
  /**
   * Adult content filtering. One of: ['off', 'strict']
   */
  safesearch?: "off" | "strict";
  /**
   * Prefer images from content in this language, e.g. en or pt-br.
   */
  searchLang?: string | null;
  /**
   * Whether Brave may correct the spelling of the query.
   */
  spellcheck?: boolean;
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
