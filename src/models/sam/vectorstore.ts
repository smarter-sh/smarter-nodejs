/**
 * The manifest of a Vectorstore: a vector database of documents, which an LLM can search by meaning.
 *
 * See [Vectorstore](https://docs.smarter.sh/smarter-resources/smarter-vectorstore.html) in the Smarter documentation.
 */

/**
 * The manifest of a Vectorstore: a vector database of documents, which an LLM can search by meaning.
 */
export interface SAMVectorstore {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMVectorstoreMetadata;
  spec: SAMVectorstoreSpec;
  /**
   * What Smarter reports about the Vectorstore. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMVectorstoreStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Vectorstore.
 */
export interface SAMVectorstoreMetadata {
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
 * The settings of the Vectorstore.
 */
export interface SAMVectorstoreSpec {
  /**
   * The vector database: qdrant or pinecone.
   */
  backend: "qdrant" | "pinecone";
  /**
   * The name of the ApiConnection with the URL and API key of the cloud service, e.g. https://api.pinecone.io or the URL of a Qdrant Cloud cluster. Only with managed hosting.
   */
  connection?: string | null;
  embeddings: SAMVectorstoreEmbeddings;
  /**
   * Where the database runs: self_hosted, on the platform's Kubernetes cluster (qdrant only), or managed, at a cloud service that Smarter reaches through the ApiConnection in connection.
   */
  hosting?: "self_hosted" | "managed";
  index: SAMVectorstoreIndex;
  /**
   * Whether the Vectorstore can be used.
   */
  isActive?: boolean;
  maintenance?: SAMVectorstoreMaintenance;
  /**
   * The cloud and region of the index. Only with the pinecone backend.
   */
  pinecone?: SAMVectorstorePinecone | null;
  /**
   * The resources of the Qdrant server. Only with self_hosted hosting.
   */
  selfHosted?: SAMVectorstoreSelfHosted | null;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * How documents and queries are split into chunks and converted to vectors.
 */
export interface SAMVectorstoreEmbeddings {
  /**
   * The number of chunks in each request to the embeddings API, and in each write to the database.
   */
  batchSize?: number;
  /**
   * The number of characters that consecutive chunks have in common.
   */
  chunkOverlap?: number;
  /**
   * The number of characters in each chunk of a document.
   */
  chunkSize?: number;
  /**
   * The number of dimensions to request from a model that supports several, e.g. text-embedding-3-small. It must equal index.dimension.
   */
  dimensions?: number | null;
  /**
   * The embeddings model, e.g. text-embedding-3-small.
   */
  model: string;
  /**
   * The name of a Provider with an OpenAI-compatible embeddings API, e.g. openai.
   */
  provider: string;
  [k: string]: unknown | undefined;
}
/**
 * The index, or collection, that holds the vectors.
 */
export interface SAMVectorstoreIndex {
  /**
   * Whether Smarter refuses to destroy the database.
   */
  deletionProtection?: boolean;
  /**
   * The number of dimensions of each vector, which the embeddings model determines.
   */
  dimension: number;
  /**
   * How the similarity of two vectors is measured: cosine, euclidean or dotproduct.
   */
  metric?: "cosine" | "euclidean" | "dotproduct";
  /**
   * The index or collection's name, in lowercase letters, digits and hyphens. Defaults to the manifest's name, with the account number for a managed service.
   */
  name?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The snapshots that Smarter takes of the database.
 */
export interface SAMVectorstoreMaintenance {
  /**
   * The number of hours between snapshots.
   */
  snapshotIntervalHours?: number;
  /**
   * The number of snapshots to keep. Older ones are deleted.
   */
  snapshotRetention?: number;
  /**
   * Whether to take snapshots of a Qdrant database, or backups of a Pinecone one.
   */
  snapshots?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * The cloud and region in which Pinecone runs a serverless index.
 */
export interface SAMVectorstorePinecone {
  /**
   * The cloud in which the index runs: aws, gcp or azure.
   */
  cloud?: "aws" | "gcp" | "azure";
  /**
   * The cloud region in which the index runs, e.g. us-east-1.
   */
  region?: string;
  [k: string]: unknown | undefined;
}
/**
 * The resources of the Qdrant server that Smarter runs on Kubernetes.
 */
export interface SAMVectorstoreSelfHosted {
  /**
   * The CPU request of the server, e.g. 500m.
   */
  cpu?: string;
  /**
   * The container image of the Qdrant server.
   */
  image?: string;
  /**
   * The memory request of the server, e.g. 1Gi.
   */
  memory?: string;
  /**
   * The size of the volume that holds the vectors, e.g. 10Gi.
   */
  storage?: string;
  /**
   * The Kubernetes storage class of the volume. Defaults to the cluster's default class.
   */
  storageClass?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The state, address and contents of a Vectorstore.
 *
 * Read only.
 */
export interface SAMVectorstoreStatus {
  /**
   * The account number of the Vectorstore's owner. Read only.
   */
  accountNumber: string;
  /**
   * The name of the Secret that holds the API key of a self-hosted database. Read only.
   */
  apiKeySecret?: string | null;
  /**
   * The number of times that the last deploy has checked the database. Read only.
   */
  attempt?: number | null;
  /**
   * The requirements that the database must meet to be ready, as of the last deploy or check. Read only.
   */
  conditions?: SAMVectorstoreCondition[];
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * When the Vectorstore was deployed. Read only.
   */
  deployedAt?: string | null;
  /**
   * The number of documents that have been loaded. Read only.
   */
  documentCount?: number;
  /**
   * The URL of the database. Read only.
   */
  endpoint?: string | null;
  /**
   * The name of the Pinecone index or Qdrant collection. Read only.
   */
  indexName?: string | null;
  /**
   * When Smarter last checked the database. Read only.
   */
  lastCheckedAt?: string | null;
  /**
   * The last error of the last deploy, even if a later attempt succeeded. Read only.
   */
  lastError?: string | null;
  /**
   * When maintenance last ran. Read only.
   */
  lastMaintenanceAt?: string | null;
  /**
   * When the last snapshot was taken. Read only.
   */
  lastSnapshotAt?: string | null;
  /**
   * The number of checks after which a deploy fails. Read only.
   */
  maxAttempts?: number | null;
  /**
   * What a deploy in progress is waiting for, or why the last one failed. Read only.
   */
  message?: string | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * When a deploy in progress checks the database again. Read only.
   */
  nextRetryAt?: string | null;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * The number of snapshots or backups that are kept. Read only.
   */
  snapshotCount?: number;
  /**
   * The username of the Vectorstore's owner. Read only.
   */
  username: string;
  /**
   * The number of vectors in the database at lastCheckedAt. Read only.
   */
  vectorCount?: number;
  /**
   * The state of the Vectorstore: pending, provisioning, ready, stopped, failed or deleting. Read only.
   */
  vectorstoreStatus: string;
  [k: string]: unknown | undefined;
}
/**
 * One of the things that a Vectorstore's database needs before it is ready, and whether it has it.
 *
 * A deploy has several independent points of failure, e.g. a refused api key, a volume that isn't
 * bound, or a server whose image can't be pulled. Each is a condition, as in Kubernetes: its
 * `status` is `True` when it is met, `False` when it isn't, and `Unknown` before it is
 * checked. A Pinecone or Qdrant Cloud Vectorstore has the conditions `Credentials` and `Index`,
 * and a self-hosted one also `Volume` and `Server`.
 *
 * Read only.
 */
export interface SAMVectorstoreCondition {
  /**
   * When the status last changed.
   */
  lastTransitionTime?: string | null;
  /**
   * The reason for the status, as a sentence.
   */
  message?: string;
  /**
   * The reason for the status, as one word, e.g. Bound or ImagePullBackOff.
   */
  reason?: string;
  /**
   * Whether the requirement is met: True, False, or Unknown until it is checked.
   */
  status: "True" | "False" | "Unknown";
  /**
   * The requirement that the condition describes: Credentials, Volume, Server or Index.
   */
  type: "Credentials" | "Volume" | "Server" | "Index";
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
