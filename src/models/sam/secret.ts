/**
 * A Secret manifest: a password, an API key or another credential that Smarter is to keep.
 *
 * See [Secret](https://docs.smarter.sh/smarter-resources/smarter-secret.html) in the Smarter documentation.
 */

/**
 * A Secret manifest: a password, an API key or another credential that Smarter is to keep.
 *
 * AI applications use other systems, and those systems ask who is calling. A Secret is the answer to that question,
 * kept in one safe place. It might be the API key of an organization's account with OpenAI, the password of its
 * sales database, or the access token of its CRM system.
 *
 * Other manifests refer to the Secret by its name and never contain the value, so they can be shared, and kept in a
 * Git repository. When the credential changes, only the Secret is updated, and every resource that refers to it uses
 * the new value.
 *
 * ```yaml
 * apiVersion: smarter.sh/v1
 * kind: Secret
 * metadata:
 *   name: sales_db_password
 *   description: The read-only user of the sales database.
 *   version: 1.0.0
 * spec:
 *   config:
 *     value: <the password>
 *     expiration_date: 2030-12-31
 * ```
 *
 * **Keep this manifest private**
 *
 * It is the one manifest that contains the credential in plain text. Smarter encrypts the value before it stores it,
 * but can't protect the file. Don't commit the file to a repository. Delete it, or remove the value, after `smarter
 * apply`.
 *
 * **Fields**
 *
 * - `metadata`: the name and the description of the Secret.
 * - `spec`: the credential, when it expires, and whether the administrators of the account may manage it.
 *
 * `smarter describe` returns the manifest with a status section, which says when the Secret was created, changed and
 * last read. `smarter apply` ignores that section.
 */
export interface SAMSecret {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMSecretMetadata;
  spec: SAMSecretSpec;
  /**
   * What Smarter reports about the Secret. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMSecretStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Secret.
 */
export interface SAMSecretMetadata {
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
   * The name of the Secret, in snake case, by which other manifests refer to it.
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
 * The settings of the Secret.
 */
export interface SAMSecretSpec {
  config: SAMSecretSpecConfig;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * The credential, and the date on which it expires.
 */
export interface SAMSecretSpecConfig {
  /**
   * When the credential expires, as a date or a time. A time without a time zone is in UTC.
   */
  expiration_date?: string | null;
  /**
   * The credential, in plain text. Smarter encrypts it, and masks it in every response.
   */
  value: string;
  [k: string]: unknown | undefined;
}
/**
 * What Smarter reports about a stored credential: its owner, its history, and what depends on it.
 *
 * `smarter describe` returns it as the `status` of the manifest. It helps to decide whether a credential is
 * still needed, and whether it can be deleted. It is read-only: a `status` in a manifest that a client applies is
 * ignored.
 *
 * **Fields**
 *
 * - `accountNumber` and `username`: the account and the user name of the Secret's owner.
 * - `last_accessed`: when the value was last read, or null if it never was. Describing the Secret reads the value,
 *   and therefore changes the time. Some of the platform's own reads aren't recorded.
 * - `created` and `modified`: when the Secret was created, and when it was last saved.
 * - `dependencies`: the resources that use the Secret, such as a Provider or a SqlConnection. The Secret can't be
 *   deleted with `smarter delete` while there are any.
 * - `recordLocator`: the Secret's identifier across Smarter's reports and logs.
 */
export interface SAMSecretStatus {
  /**
   * The account number of the Secret's owner. Read only.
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
   * When the credential was last read, or null if it never was. Read only.
   */
  last_accessed?: string | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * The username of the Secret's owner. Read only.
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
