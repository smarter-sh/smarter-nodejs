/**
 * The manifest of an API key, with which a program calls Smarter as the user who owns the key.
 *
 * See [AuthToken](https://docs.smarter.sh/smarter-resources/smarter-authtoken.html) in the Smarter documentation.
 */

/**
 * The manifest of an API key, with which a program calls Smarter as the user who owns the key.
 *
 * `smarter apply` creates or changes the key that a manifest describes, and `smarter describe` returns the
 * manifest of an existing key. For example, the following key works only from the network of a company's web servers:
 *
 * ```yaml
 * apiVersion: smarter.sh/v1
 * kind: AuthToken
 * metadata:
 *   name: website_chat
 *   description: The chat window of www.example.com
 *   version: 1.0.0
 * spec:
 *   config:
 *     username: jdoe
 *     isActive: true
 *     allowedNetworks:
 *       - 203.0.113.0/24
 * ```
 *
 * **The token is not in the manifest**
 *
 * The token is the secret that the program sends. Neither `smarter apply` nor `smarter describe` returns it, and
 * Smarter can't show it later. To get a key whose token you can use, issue it in the web console, which displays the
 * token once. You can then manage the key with a manifest of the same name.
 *
 * **Fields**
 *
 * - `metadata`: the key's name, and what it is for.
 * - `spec`: the key's owner, whether it is active, and from where it may be used.
 * - `status`: when the key was created, changed and last used. It is read-only, and absent from a manifest that is
 *   applied.
 */
export interface SAMAuthToken {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMAuthTokenMetadata;
  spec: SAMAuthTokenSpec;
  /**
   * What Smarter reports about the AuthToken. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMAuthTokenStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the AuthToken.
 */
export interface SAMAuthTokenMetadata {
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
 * The settings of the AuthToken.
 */
export interface SAMAuthTokenSpec {
  config: SAMAuthTokenSpecConfig;
  [k: string]: unknown | undefined;
}
/**
 * The owner of the API key, whether it works, and the networks from which it can be used.
 */
export interface SAMAuthTokenSpecConfig {
  /**
   * The networks, as CIDR ranges such as 203.0.113.0/24 or 2001:db8::/32, that the key may be used from. A request from any other address is refused with 403. Empty for anywhere.
   */
  allowedNetworks?: string[];
  /**
   * Whether the API key works. A request with an inactive key is refused.
   */
  isActive?: boolean;
  /**
   * The username of the key's owner. The key acts with the owner's permissions.
   */
  username: string;
  [k: string]: unknown | undefined;
}
/**
 * What Smarter reports about an API key: when it was created, changed and last used.
 *
 * `smarter describe` returns it in the manifest of the key. It is read-only: a status in a manifest that is applied
 * is ignored.
 *
 * **Fields**
 *
 * - `lastUsedAt`: when the key last authenticated a request, to within a minute, or null if it never did. A key that
 *   wasn't used for months can probably be deleted.
 * - `recordLocator`: identifies the key in Smarter's reports, budgets and journal. It contains the key's public id,
 *   not its token.
 * - `created` and `modified`: when the key was created, and when it last changed.
 * - `dependencies`: the LLMClients that list the key, which must be changed or deleted before the key can be.
 */
export interface SAMAuthTokenStatus {
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * When the API key was last used. Read only.
   */
  lastUsedAt?: string | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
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
