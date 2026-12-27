/**
 * The manifest of an LLMHost: a model that Smarter runs on the platform's own Kubernetes cluster.
 *
 * See [LLMHost](https://docs.smarter.sh/smarter-resources/smarter-llmhost.html) in the Smarter documentation.
 */

/**
 * The manifest of an LLMHost: a model that Smarter runs on the platform's own Kubernetes cluster.
 */
export interface SAMLLMHost {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMLLMHostMetadata;
  spec: SAMLLMHostSpec;
  /**
   * What Smarter reports about the LLMHost. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMLLMHostStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the LLMHost.
 */
export interface SAMLLMHostMetadata {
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
 * The settings of the LLMHost.
 */
export interface SAMLLMHostSpec {
  /**
   * The LLMHostCompute that the LLMHost runs on, e.g. gpu_l4_1x. Defaults to the cheapest one that its resources fit.
   */
  compute?: string | null;
  engine: SAMLLMHostEngineConfig;
  healthCheck?: SAMLLMHostHealthCheck;
  model: SAMLLMHostModel;
  network?: SAMLLMHostNetwork;
  resources?: SAMLLMHostResources;
  scaling?: SAMLLMHostScaling;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  storage?: SAMLLMHostStorage;
  [k: string]: unknown | undefined;
}
/**
 * The inference server that runs the model.
 */
export interface SAMLLMHostEngineConfig {
  /**
   * The format of the API that the server offers. One of: ['openai_compatible', 'huggingface', 'ollama_native', 'custom'].
   */
  apiFormat?: "openai_compatible" | "huggingface" | "ollama_native" | "custom";
  /**
   * Additional command-line arguments for the server, passed to it unchanged.
   */
  args?: string[];
  /**
   * The command that replaces the image's entrypoint. Used with custom engines.
   */
  command?: string[] | null;
  /**
   * The largest context for which the server allocates memory, in tokens.
   */
  contextLength?: number | null;
  /**
   * The number format in which the weights are loaded, e.g. auto, bfloat16 or float16.
   */
  dtype?: string | null;
  /**
   * Additional environment variables for the server.
   */
  env?: {
    [k: string]: string | undefined;
  };
  /**
   * The fraction of the GPU's memory that the server may use, from 0 to 1.
   */
  gpuMemoryUtilization?: number | null;
  /**
   * The container image. Defaults to the engine's official image. Pin a version in production. Required for custom.
   */
  image?: string | null;
  /**
   * The number of requests that one replica serves at the same time.
   */
  maxConcurrentRequests?: number | null;
  /**
   * The inference server that runs the model. One of: ['vllm', 'tgi', 'sglang', 'llama_cpp', 'ollama', 'tei', 'custom'].
   */
  name: "vllm" | "tgi" | "sglang" | "llama_cpp" | "ollama" | "tei" | "custom";
  /**
   * The container port. Defaults to the engine's port. Required for custom.
   */
  port?: number | null;
  /**
   * The number of GPUs across which each replica splits the model.
   */
  tensorParallelSize?: number | null;
  /**
   * Whether to run Python code from the model's repository. Enable it only for repositories that you trust.
   */
  trustRemoteCode?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * The probes that decide when a replica is ready.
 */
export interface SAMLLMHostHealthCheck {
  /**
   * The HTTP health path. Defaults to the engine's, e.g. /health.
   */
  path?: string | null;
  /**
   * The number of seconds between probes.
   */
  periodSeconds?: number;
  /**
   * The time the server has to download and load the weights before it is restarted. Large models need more.
   */
  startupTimeoutSeconds?: number;
  [k: string]: unknown | undefined;
}
/**
 * The model to serve, and the source of its weights.
 */
export interface SAMLLMHostModel {
  /**
   * The architecture of the model, e.g. llama, qwen3 or gemma3.
   */
  architecture?: string | null;
  capabilities?: SAMLLMHostModelCapabilities;
  /**
   * The largest context that the model supports, in tokens.
   */
  contextWindow?: number | null;
  /**
   * The number of dimensions of the vectors that an embedding model returns.
   */
  embeddingDimensions?: number | null;
  /**
   * A single weights file within the repository, e.g. a GGUF file for llama_cpp. For ollama with a Hugging Face source, the quantization tag, e.g. Q4_K_M.
   */
  file?: string | null;
  /**
   * The license of the model's weights, e.g. apache-2.0.
   */
  license?: string | null;
  /**
   * The number of parameters of the model.
   */
  parameterCount?: number | null;
  /**
   * The precision of the weights. One of: ['none', 'fp32', 'fp16', 'bf16', 'fp8', 'mxfp4', 'int8', 'int4', 'gguf', 'awq', 'gptq'].
   */
  quantization?: "none" | "fp32" | "fp16" | "bf16" | "fp8" | "mxfp4" | "int8" | "int4" | "gguf" | "awq" | "gptq";
  /**
   * The model, in the source's terms: a Hugging Face repository id, e.g. Qwen/Qwen3-8B; an Ollama tag, e.g. llama3.1:8b; an S3 prefix, e.g. s3://bucket/models/qwen3; a URL; or, for pvc, a path within the volume.
   */
  repository: string;
  /**
   * A Hugging Face branch, tag or commit SHA. Pin a commit SHA for reproducible deployments. Defaults to main.
   */
  revision?: string | null;
  /**
   * The model name that clients send in their requests. Defaults to the LLMHost's name. Ollama always uses repository.
   */
  servedName?: string | null;
  /**
   * Where the weights come from. One of: ['huggingface', 'ollama', 's3', 'url', 'pvc'].
   */
  source?: "huggingface" | "ollama" | "s3" | "url" | "pvc";
  /**
   * The task that the model performs. One of: ['text-generation', 'embedding'].
   */
  task?: "text-generation" | "embedding";
  /**
   * The name of a Smarter Secret with a Hugging Face access token, for gated models, e.g. Llama and Gemma. You must also accept the model's license on huggingface.co.
   */
  tokenSecret?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The features that the model supports, such as tool calls or images. Informational.
 */
export interface SAMLLMHostModelCapabilities {
  /**
   * Whether the model supports tool calls. Some engines also require args, e.g. vLLM's --enable-auto-tool-choice and --tool-call-parser.
   */
  functionCalling?: boolean;
  /**
   * Whether the model reasons before it answers.
   */
  reasoning?: boolean;
  /**
   * Whether the model can stream its responses.
   */
  streaming?: boolean;
  /**
   * Whether the model accepts images.
   */
  vision?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * How clients reach the LLMHost.
 */
export interface SAMLLMHostNetwork {
  /**
   * Whether to permit an Ingress for an engine that does not authenticate requests, e.g. tgi or ollama. Anyone who knows the hostname can then use the model.
   */
  allowUnauthenticated?: boolean;
  /**
   * The name of a Smarter Secret with the API key that clients must send as a Bearer token. If omitted, Smarter generates one when the LLMHost is launched, and stores it in the Secret llmhost_<name>_api_key.
   */
  apiKeySecret?: string | null;
  /**
   * The Ingress hostname. Defaults to <name>.llmhost.<account number>.<environment API domain>.
   */
  hostname?: string | null;
  /**
   * Whether to create an Ingress, which makes the LLMHost reachable from outside the cluster.
   */
  ingress?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * The GPUs, CPU and memory of each replica.
 */
export interface SAMLLMHostResources {
  /**
   * The CPU request of each pod, e.g. 4 or 3500m.
   */
  cpu?: string | null;
  /**
   * The number of GPUs of each replica. With 0, the model runs on the CPU.
   */
  gpuCount?: number;
  /**
   * The Kubernetes extended resource that represents a GPU, e.g. nvidia.com/gpu.
   */
  gpuResource?: string;
  /**
   * The memory request and limit of each pod, e.g. 24Gi.
   */
  memory?: string | null;
  /**
   * Additional labels that a node must have for the pods to run on it.
   */
  nodeSelector?: {
    [k: string]: string | undefined;
  };
  /**
   * The Kubernetes service account of the pods, e.g. one whose IAM role can read an S3 model source.
   */
  serviceAccountName?: string | null;
  /**
   * The size of the shared memory volume, /dev/shm, of each pod.
   */
  shmSize?: string;
  /**
   * The Kubernetes tolerations of the pods. If gpuCount is more than 0, a toleration of the gpuResource taint is added.
   */
  tolerations?: {
    [k: string]: unknown | undefined;
  }[];
  /**
   * The GPU memory that the model requires, in GB. Informational.
   */
  vramRequiredGb?: number | null;
  [k: string]: unknown | undefined;
}
/**
 * The number of replicas that serve the model.
 */
export interface SAMLLMHostScaling {
  /**
   * The number of replicas. More than one requires the storage.accessMode ReadWriteMany or ReadOnlyMany.
   */
  replicas?: number;
  [k: string]: unknown | undefined;
}
/**
 * The volume that holds the model's weights.
 */
export interface SAMLLMHostStorage {
  /**
   * The access mode of the volume. One of: ['ReadWriteOnce', 'ReadWriteMany', 'ReadOnlyMany'].
   */
  accessMode?: "ReadWriteOnce" | "ReadWriteMany" | "ReadOnlyMany";
  /**
   * An existing PersistentVolumeClaim to mount, instead of creating one. Required when model.source is pvc.
   */
  existingClaim?: string | null;
  /**
   * Whether to keep the volume, and the weights on it, when the LLMHost is undeployed. The volume is always deleted with the LLMHost.
   */
  retain?: boolean;
  /**
   * The size of the volume that holds the model's weights, e.g. 50Gi.
   */
  size?: string;
  /**
   * The Kubernetes storage class of the volume. Defaults to the cluster's default class.
   */
  storageClass?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The state, address and cost of an LLMHost.
 *
 * Read only. Besides ownership, it reports the LLMHost's lifecycle state, where it can be
 * reached, and its accumulated cost, as of its most recent status check.
 */
export interface SAMLLMHostStatus {
  /**
   * The account number of the LLMHost's owner. Read only.
   */
  accountNumber: string;
  /**
   * The name of the Secret that holds the LLMHost's API key, if it has one. Read only.
   */
  apiKeySecret?: string | null;
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * When the LLMHost was last deployed. Read only.
   */
  deployedAt?: string | null;
  /**
   * The base URL at which programs in the cluster, such as LLMClients, reach the LLMHost. Read only.
   */
  endpoint?: string | null;
  /**
   * The estimated cost since deployedAt: uptimeHours, times replicas, times each replica's share of the price of its node. Read only.
   */
  estimatedCost?: number | string | null;
  /**
   * Whether the last health check succeeded. Read only.
   */
  healthy?: boolean | null;
  /**
   * The lifecycle state, e.g. pending, active or error. Read only.
   */
  hostStatus?: string | null;
  /**
   * When Smarter last checked the LLMHost's status. Read only.
   */
  lastCheckedAt?: string | null;
  /**
   * Why the LLMHost is in its state, e.g. a container error. Read only.
   */
  message?: string | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The base URL at which programs outside the cluster reach the LLMHost, if it has an Ingress. Read only.
   */
  publicUrl?: string | null;
  /**
   * The number of replicas that are ready. Read only.
   */
  readyReplicas?: number | null;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * The number of replicas that should be running. Read only.
   */
  replicas?: number | null;
  /**
   * The number of hours since deployedAt. Read only.
   */
  uptimeHours?: number | null;
  /**
   * The username of the LLMHost's owner. Read only.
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
