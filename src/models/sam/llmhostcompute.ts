/**
 * The manifest of an LLMHostCompute: a type of Kubernetes node on which LLMHosts run.
 *
 * See [LLMHostCompute](https://docs.smarter.sh/smarter-resources/smarter-llmhost.html) in the Smarter documentation.
 */

/**
 * The manifest of an LLMHostCompute: a type of Kubernetes node on which LLMHosts run.
 */
export interface SAMLLMHostCompute {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMLLMHostComputeMetadata;
  spec: SAMLLMHostComputeSpec;
  /**
   * What Smarter reports about the LLMHostCompute. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMLLMHostComputeStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the LLMHostCompute.
 */
export interface SAMLLMHostComputeMetadata {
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
 * The settings of the LLMHostCompute.
 */
export interface SAMLLMHostComputeSpec {
  cost?: SAMLLMHostComputeCost;
  node: SAMLLMHostComputeNode;
  nodeGroup?: SAMLLMHostComputeNodeGroup;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * The price of a node, from which Smarter estimates the cost of each LLMHost.
 */
export interface SAMLLMHostComputeCost {
  /**
   * The ISO 4217 code of the price's currency, e.g. USD.
   */
  currency?: string;
  /**
   * The price of one node per hour, e.g. its on-demand price.
   */
  perHour?: number | string | null;
  [k: string]: unknown | undefined;
}
/**
 * The instance type of each node, and its CPUs, memory and GPUs.
 */
export interface SAMLLMHostComputeNode {
  /**
   * The EKS AMI type of the node, e.g. AL2023_x86_64_NVIDIA. Defaults to the NVIDIA type for a node with GPUs, and otherwise to the standard one.
   */
  amiType?: string | null;
  /**
   * The purchase option of the instances: ON_DEMAND or SPOT.
   */
  capacityType?: string;
  /**
   * The number of vCPUs of the node.
   */
  cpu: number;
  /**
   * The size of the node's root volume, in GiB, which holds the container images. The model weights are on the LLMHosts' own volumes.
   */
  diskSizeGb?: number;
  /**
   * The GPUs of the node. Omitted for a node without GPUs.
   */
  gpu?: SAMLLMHostComputeGpu | null;
  /**
   * The cloud's instance type, e.g. g6.2xlarge.
   */
  instanceType: string;
  /**
   * The memory of the node, in GiB.
   */
  memoryGb: number;
  [k: string]: unknown | undefined;
}
/**
 * The GPUs of a node.
 */
export interface SAMLLMHostComputeGpu {
  /**
   * The number of GPUs of each node.
   */
  count: number;
  /**
   * The memory of one GPU, in GB.
   */
  memoryGb: number;
  /**
   * The Kubernetes extended resource that advertises the GPUs.
   */
  resource?: string;
  /**
   * The GPU model, e.g. L4, A10G, H100-80GB.
   */
  type: string;
  [k: string]: unknown | undefined;
}
/**
 * The node group that Smarter creates for the nodes, and its limits.
 */
export interface SAMLLMHostComputeNodeGroup {
  /**
   * The largest number of nodes to which Smarter scales the node group.
   */
  maxNodes?: number;
  /**
   * The node group's subnets. Defaults to the platform's. One subnet keeps the nodes in one availability zone, with the LLMHosts' model volumes.
   */
  subnetIds?: string[];
  [k: string]: unknown | undefined;
}
/**
 * The state of the node group of an LLMHostCompute.
 *
 * Read only. Besides ownership, it reports the node group, as of its most recent reconcile.
 */
export interface SAMLLMHostComputeStatus {
  /**
   * The account number of the LLMHostCompute's owner. Read only.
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
   * The number of nodes that the node group should have. Read only.
   */
  desiredNodes?: number | null;
  /**
   * When Smarter last updated the node group. Read only.
   */
  lastReconciledAt?: string | null;
  /**
   * The LLMHosts that run on this compute. Read only.
   */
  llmhosts?: number | null;
  /**
   * The outcome of the last time that Smarter updated the node group. Read only.
   */
  message?: string | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The name of the node group in the cloud. Read only.
   */
  nodeGroupName?: string | null;
  /**
   * The state of the node group, e.g. absent, CREATING or ACTIVE. Read only.
   */
  nodeGroupStatus?: string | null;
  /**
   * The number of nodes that have joined the cluster. Read only.
   */
  readyNodes?: number | null;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * The username of the LLMHostCompute's owner. Read only.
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
