/**
 * The manifest of a Database: a MariaDB database that Smarter creates and backs up for one application.
 *
 * See [Database](https://docs.smarter.sh/smarter-resources/smarter-database.html) in the Smarter documentation.
 */

/**
 * The manifest of a Database: a MariaDB database that Smarter creates and backs up for one application.
 */
export interface SAMDatabase {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMDatabaseMetadata;
  spec: SAMDatabaseSpec;
  /**
   * What Smarter reports about the Database. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMDatabaseStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Database.
 */
export interface SAMDatabaseMetadata {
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
 * The settings of the Database.
 */
export interface SAMDatabaseSpec {
  config: SAMDatabaseSpecConfig;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * The size limit and the lifecycle of the Database.
 */
export interface SAMDatabaseSpecConfig {
  lifecycle: SAMStorageLifecycle;
  /**
   * The largest size that the database may reach, in megabytes. The platform sets the default and the upper limit. Example: 500.
   */
  limitMb?: number | null;
  [k: string]: unknown | undefined;
}
/**
 * When Smarter deletes the data.
 */
export interface SAMStorageLifecycle {
  /**
   * Delete the data after this many days in which nobody used it, at least 60. Each use starts the count again. Example: 180.
   */
  deleteAfterDaysUnused?: number | null;
  /**
   * Delete the data on this date, e.g. when a course ends. Example: 2027-06-30.
   */
  deleteOn?: string | null;
  /**
   * Set to true to keep the data until someone deletes the resource.
   */
  keepForever?: boolean | null;
  [k: string]: unknown | undefined;
}
/**
 * The state, size and address of a Database.
 *
 * Read only. It includes the name of the Secret that holds the owner's password, but never a password itself.
 */
export interface SAMDatabaseStatus {
  /**
   * The account number of the resource's owner. Read only.
   */
  accountNumber: string;
  /**
   * The name of the SqlConnection through which SqlPlugins use the database. Read only.
   */
  connection?: string | null;
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The name of the database on its server. Read only.
   */
  databaseName?: string | null;
  /**
   * The date on which the lifecycle deletes the data, or empty if it never does. Read only.
   */
  deletesOn?: string | null;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * The hostname of the database server. Read only.
   */
  hostname?: string | null;
  /**
   * Whether the limit is reached, so that no data can be added until some is deleted. Read only.
   */
  isFull?: boolean;
  /**
   * When the data was last used. Read only.
   */
  lastUsedAt?: string | null;
  /**
   * The largest size that the data may reach, in bytes. Read only.
   */
  limitBytes: number;
  /**
   * When the size of the data was last measured. Read only.
   */
  measuredAt?: string | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The name of the Secret that holds the password of the owner's login. Read only.
   */
  ownerPasswordSecret?: string | null;
  /**
   * The username of the owner's own login, which has every privilege on this database. Read only.
   */
  ownerUsername?: string | null;
  /**
   * sizeBytes as a percentage of limitBytes. Read only.
   */
  percentUsed?: number;
  /**
   * The port of the database server. Read only.
   */
  port?: number | null;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * The SQL scripts that changed the database, in order. Read only.
   */
  scripts?: SAMDatabaseStatusScript[];
  /**
   * The size of the data when it was last measured, in bytes. Read only.
   */
  sizeBytes?: number;
  /**
   * The state of the resource: pending, ready, failed, or deleted once its lifecycle has ended. Read only.
   */
  state: string;
  /**
   * Why the resource can't be used, or empty if it can. Read only.
   */
  stateReason?: string | null;
  /**
   * The username of the resource's owner. Read only.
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
/**
 * A numbered SQL script that defines or changes the structure of the database.
 *
 * Read only.
 */
export interface SAMDatabaseStatusScript {
  /**
   * The error with which the script failed, if it did. Read only.
   */
  error?: string | null;
  /**
   * When the script finished. Read only.
   */
  finishedAt?: string | null;
  /**
   * The name of the script, which says what it changes. Read only.
   */
  name: string;
  /**
   * The position of the script in the order in which the scripts run. Read only.
   */
  number: number;
  /**
   * The state of the script: proposed, approved, running, done or failed. Read only.
   */
  status: string;
  [k: string]: unknown | undefined;
}
