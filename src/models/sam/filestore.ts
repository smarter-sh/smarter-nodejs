/**
 * The manifest of a FileStore: a private folder in which an application keeps its files.
 *
 * See [FileStore](https://docs.smarter.sh/smarter-resources/smarter-file-store.html) in the Smarter documentation.
 */

/**
 * The manifest of a FileStore: a private folder in which an application keeps its files.
 */
export interface SAMFileStore {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMFileStoreMetadata;
  spec: SAMFileStoreSpec;
  /**
   * What Smarter reports about the FileStore. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMFileStoreStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the FileStore.
 */
export interface SAMFileStoreMetadata {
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
 * The settings of the FileStore.
 */
export interface SAMFileStoreSpec {
  config: SAMFileStoreSpecConfig;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * The size limit and the lifecycle of the FileStore.
 */
export interface SAMFileStoreSpecConfig {
  lifecycle: SAMStorageLifecycle;
  /**
   * How many megabytes it may hold. Optional. The platform sets the default and the largest limit. Example: 500.
   */
  limitMb?: number | null;
  [k: string]: unknown | undefined;
}
/**
 * When Smarter deletes the files.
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
 * The state and size of a FileStore, and when its files will be deleted.
 *
 * Read only.
 */
export interface SAMFileStoreStatus {
  /**
   * The account number of the resource's owner. Read only.
   */
  accountNumber: string;
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The date on which the lifecycle deletes the data, or empty if it never does. Read only.
   */
  deletesOn?: string | null;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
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
   * sizeBytes as a percentage of limitBytes. Read only.
   */
  percentUsed?: number;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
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
