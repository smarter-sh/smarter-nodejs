/**
 * The manifest of an account: a group of users who belong together, whatever the group is in the real world.
 *
 * See [Account](https://docs.smarter.sh/smarter-resources/smarter-account.html) in the Smarter documentation.
 */

/**
 * The manifest of an account: a group of users who belong together, whatever the group is in the real world.
 *
 * An account can stand for a company, a department, a class section, a research lab, or a client of a consultancy.
 * Users belong to it, own resources in it, and share budgets and reports within it. Accounts form a tree, for example
 * with a university above its departments, so a manifest for each of them describes the whole organization.
 *
 * `smarter apply` creates or changes the account that a manifest describes, and `smarter describe` returns the
 * manifest of an existing one. Only a superuser may do either. For example:
 *
 * ```yaml
 * apiVersion: smarter.sh/v1
 * kind: Account
 * metadata:
 *   name: biology_101
 *   description: Biology 101, Section 2
 *   version: 1.0.0
 * spec:
 *   config:
 *     companyName: Biology 101, Section 2
 *     parent: "1234-5678-9012"
 *     hasStudents: true
 * ```
 *
 * **Fields**
 *
 * - `metadata`: the account's name and, optionally, its number.
 * - `spec`: its contact details, its place in the tree, and what it shares.
 * - `status`: what Smarter reports about it, such as when it was created. It is read-only, and ignored in a manifest
 *   that is applied.
 *
 * The users of the account are not in its manifest: each has a User manifest, which lists the accounts to which the
 * person belongs. A manifest can't delete an account, because the kind has no `delete` command.
 */
export interface SAMAccount {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMAccountMetadata;
  spec: SAMAccountSpec;
  /**
   * What Smarter reports about the Account. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMAccountStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Account.
 */
export interface SAMAccountMetadata {
  /**
   * The 12-digit number of the Smarter Account, in the format '####-####-####'. Applying a manifest that creates the account gives it this number, so that an organization's accounts have the same numbers on every platform; omitted, a new account gets a random one. It never changes: a manifest whose number differs from its existing account's is refused.
   */
  accountNumber?: string | null;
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
 * The settings of the Account.
 */
export interface SAMAccountSpec {
  config: SAMAccountSpecConfig;
  [k: string]: unknown | undefined;
}
/**
 * The account's contact details, its place in the tree of accounts, and what it shares.
 */
export interface SAMAccountSpecConfig {
  /**
   * The street address of the organization.
   */
  address1?: string | null;
  /**
   * The second line of the street address, e.g. a suite or floor.
   */
  address2?: string | null;
  /**
   * The city of the organization's address.
   */
  city?: string | null;
  /**
   * The legal name of the organization, for invoices and correspondence.
   */
  companyName: string;
  /**
   * The two-letter ISO 3166 code of the organization's country. Defaults to US.
   */
  country?: string;
  /**
   * The ISO 4217 code of the organization's currency. Defaults to USD.
   */
  currency?: string;
  /**
   * Whether this Account is a course's, whose users are students. Each of them is emailed an API key when they are added, and has at most one active key. Omitted means no.
   */
  hasStudents?: boolean;
  /**
   * The BCP 47 tag of the organization's language. Defaults to en-US.
   */
  language?: string;
  /**
   * The account number of the Account above this one in its organization, e.g. a department's company. Omitted means directly under the Smarter account, the root of the account tree.
   */
  parent?: string | null;
  /**
   * The organization's main telephone number.
   */
  phoneNumber?: string | null;
  /**
   * The postal code of the organization's address.
   */
  postalCode?: string | null;
  /**
   * The account number of this Account or one of its ancestors, whose whole subtree may read this account's resources, e.g. an IT department that shares its Secrets and Connections with its company. Omitted means that the account shares nothing.
   */
  shareScope?: string | null;
  /**
   * The state or province of the organization's address.
   */
  state?: string | null;
  /**
   * The IANA name of the organization's time zone. Defaults to America/New_York.
   */
  timezone?: string;
  /**
   * Whether this Account, and every one under it, may use what accounts outside its own subtree share. The Smarter account's resources, e.g. its Providers, are always shared. Omitted means yes.
   */
  useSharedResources?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * What Smarter reports about an account: when it was created and changed, and who belongs to it.
 *
 * `smarter describe` returns it in the manifest of the account. It is read-only: a status in a manifest that is
 * applied is ignored.
 *
 * **Fields**
 *
 * - `adminAccount`: the username of the account's administrator, the one with the lowest id if it has several. It is
 *   null if the account has no administrator.
 * - `recordLocator`: identifies the account in Smarter's reports and budgets.
 * - `created` and `modified`: when the account was created, and when it last changed.
 * - `dependencies`: the users who belong to the account.
 */
export interface SAMAccountStatus {
  /**
   * The username of the account's administrator. Read only.
   */
  adminAccount?: string | null;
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
