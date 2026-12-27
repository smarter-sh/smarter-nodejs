/**
 * The manifest of a Vectorsearch: a tool that searches a Vectorstore's documents by meaning.
 *
 * See [Vectorsearch](https://docs.smarter.sh/smarter-resources/smarter-vectorsearch.html) in the Smarter documentation.
 */

/**
 * How passages are chosen: by similarity, by similarity above a threshold, or by maximal marginal relevance (mmr), which avoids near-duplicates.
 */
export type VectorsearchSearchType = "similarity" | "similarity_score_threshold" | "mmr";

/**
 * The manifest of a Vectorsearch: a tool that searches a Vectorstore's documents by meaning.
 */
export interface SAMVectorsearch {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMVectorsearchMetadata;
  spec: SAMVectorsearchSpec;
  /**
   * What Smarter reports about the Vectorsearch. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMVectorsearchStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Vectorsearch.
 */
export interface SAMVectorsearchMetadata {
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
 * The settings of the Vectorsearch.
 */
export interface SAMVectorsearchSpec {
  config: SAMVectorsearchSpecConfig;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * The Vectorstore to search, and which of its passages to return.
 */
export interface SAMVectorsearchSpecConfig {
  /**
   * The name of the Secret that holds the credential for the Vectorstore, if it requires one.
   */
  auth_secret_name?: string | null;
  /**
   * The number of passages to fetch before they are re-ranked for diversity. Only with the search_type mmr.
   */
  fetch_k?: number | null;
  /**
   * Whether the Vectorsearch can be used.
   */
  is_enabled?: boolean;
  /**
   * The number of passages that a search returns.
   */
  k?: number;
  /**
   * The balance between diversity and relevance, from 0, the most diverse, to 1, the most relevant. Only with the search_type mmr.
   */
  lambda_mult?: number | null;
  /**
   * The metadata that a passage must have to be returned, e.g. {'source': 'faq'}.
   */
  metadata_filter?: {
    [k: string]: unknown | undefined;
  } | null;
  /**
   * The lowest relevance score at which a passage is returned. Only with the search_type similarity_score_threshold.
   */
  score_threshold?: number | null;
  search_type?: VectorsearchSearchType;
  /**
   * The name of the Vectorstore to search.
   */
  vectorstore_name: string;
  [k: string]: unknown | undefined;
}
/**
 * The owner of a Vectorsearch, as `smarter describe` reports it.
 */
export interface SAMVectorsearchStatus {
  /**
   * The account number of the Vectorsearch's owner. Read only.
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
   * The username of the Vectorsearch's owner. Read only.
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
