/**
 * The SAM type of the `MCPClient` kind, generated from the Smarter Project's JSON Schema.
 *
 * Do not edit: run `make sam-models`. See `src/models/sam/index.ts`.
 */

/**
 * Smarter API Manifest - MCPClient.
 */
export interface SAMMCPClient {
  /**
   * apiVersion[String]: Required. The API version of the AbstractSAMBase.
   */
  apiVersion: string;
  /**
   * kind[String]: Required. The kind of resource described by the manifest.
   */
  kind: string;
  metadata: SAMMCPClientMetadata;
  spec: SAMMCPClientSpec;
  /**
   * MCPClient.status[obj]: Optional, Read-only. Stateful status information about the MCPClient.
   */
  status?: SAMMCPClientStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * MCPClient.metadata[obj]: Required, the MCPClient metadata.
 */
export interface SAMMCPClientMetadata {
  /**
   * Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.
   */
  annotations?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * The description for this resource. Be brief. Keep it under 255 characters.
   */
  description: string | null;
  /**
   * The camelCase name of the manifest resource
   */
  name: string;
  /**
   * The tags of the manifest. Used for generic resource categorization and search. Example: ['tag1', 'tag2']
   */
  tags?: string[] | null;
  /**
   * The semantic version of the manifest. Example: 0.1.0
   */
  version: string | null;
  [k: string]: unknown | undefined;
}
/**
 * MCPClient.spec[obj]: Required, the MCPClient specification.
 */
export interface SAMMCPClientSpec {
  config: SAMMCPClientSpecConfig;
  [k: string]: unknown | undefined;
}
/**
 * MCPClient.spec.config[object]. The configuration for the MCPClient.
 */
export interface SAMMCPClientSpecConfig {
  /**
   * MCPClient.spec.config.allowedResources[list]: glob patterns of the resource URIs that the LLM may read, e.g. docs://example.com/* . Empty means none.
   */
  allowedResources?: string[] | null;
  /**
   * MCPClient.spec.config.allowedTools[list]: glob patterns of the tool names to offer the LLM, e.g. search_* . Empty means all of the tools that the server advertises.
   */
  allowedTools?: string[] | null;
  /**
   * MCPClient.spec.config.apiKeyHeader[str]: the HTTP header that carries an api_key credential.
   */
  apiKeyHeader?: string | null;
  /**
   * MCPClient.spec.config.authType[str]: how to authenticate with the MCP server. One of: ['none', 'api_key', 'bearer_token', 'oauth2']. oauth2 sends an OAuth access token as a bearer token: one that Smarter obtains and refreshes when the owner authorizes the MCPClient in the console, or one that the credentials Secret holds.
   */
  authType?: "none" | "api_key" | "bearer_token" | "oauth2";
  /**
   * MCPClient.spec.config.cacheTtl[int]: seconds to cache the MCP server's tools, instructions and capabilities, and the results of its read-only tools and resource reads. 0 disables caching.
   */
  cacheTtl?: number;
  /**
   * MCPClient.spec.config.confirmDestructive[bool]: also ask the user before each call of a tool that the server doesn't mark read-only (readOnlyHint), or marks destructive (destructiveHint). The hints come from the server, so they can only add tools to requireConfirmation, never remove one.
   */
  confirmDestructive?: boolean;
  /**
   * MCPClient.spec.config.credentials[str]: the name of the Smarter Secret containing the credential. Required unless authType is none.
   */
  credentials?: string | null;
  /**
   * MCPClient.spec.config.endpointUrl[str]: the https URL of the MCP server's endpoint.
   */
  endpointUrl: string;
  /**
   * MCPClient.spec.config.headers[dict]: optional, non-secret HTTP headers to send to the MCP server. Credentials belong in a Smarter Secret, via credentials.
   */
  headers?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * MCPClient.spec.config.includeInstructions[bool]: add the MCP server's instructions to the system prompt.
   */
  includeInstructions?: boolean;
  /**
   * MCPClient.spec.config.isActive[bool]: whether LLMClients use this MCPClient.
   */
  isActive?: boolean;
  /**
   * MCPClient.spec.config.oauth[object]: for authType oauth2, how Smarter authorizes the MCPClient when its owner chooses Authorize in the console. Optional: without it, Smarter registers itself and requests the scopes that the server asks for.
   */
  oauth?: SAMMCPClientOAuthConfig | null;
  /**
   * MCPClient.spec.config.pinTools[bool]: offer the LLM a tool, and the server's instructions, only in a definition that was approved. The first definitions that Smarter reads are approved on sight; a tool whose description, schema or hints change later, or a new tool, waits for the owner's approval.
   */
  pinTools?: boolean;
  /**
   * MCPClient.spec.config.priority[int]: the order in which an LLMClient's MCPClients are offered to the LLM. Lower runs first.
   */
  priority?: number;
  /**
   * MCPClient.spec.config.requireConfirmation[list]: glob patterns of the tool names that run only after the user allows each call, e.g. create_* . Smarter pauses the prompt and asks; a denied call never runs.
   */
  requireConfirmation?: string[] | null;
  /**
   * MCPClient.spec.config.timeout[int]: seconds to wait for the MCP server to connect and respond.
   */
  timeout?: number;
  /**
   * MCPClient.spec.config.transport[str]: the MCP transport. One of: ['http', 'sse']. http is Streamable HTTP, and sse is the legacy HTTP+SSE transport.
   */
  transport?: "http" | "sse";
  [k: string]: unknown | undefined;
}
/**
 * Smarter API MCPClient Manifest MCPClient.spec.config.oauth: how Smarter authorizes an oauth2 MCPClient.
 *
 * The console's Authorize action runs the MCP authorization specification's flow: OAuth 2.1 with PKCE, the
 * server's protected resource metadata (RFC 9728) and its authorization server's metadata (RFC 8414), and tokens
 * bound to the server (RFC 8707). Smarter registers itself as a client (RFC 7591) unless ``clientId`` is set. See
 * :mod:`smarter.apps.mcpclient.oauth`.
 */
export interface SAMMCPClientOAuthConfig {
  /**
   * MCPClient.spec.config.oauth.clientId[str]: the client id that the authorization server issued to Smarter, for a server without Dynamic Client Registration. By default, Smarter registers itself.
   */
  clientId?: string | null;
  /**
   * MCPClient.spec.config.oauth.clientSecret[str]: the name of the Smarter Secret that holds clientId's client secret, if it has one.
   */
  clientSecret?: string | null;
  /**
   * MCPClient.spec.config.oauth.scope[str]: the scopes to request, separated by spaces. By default, those that the MCP server asks for.
   */
  scope?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * Smarter API MCPClient Manifest - Status class.
 *
 * Read only. Besides ownership, it reports the result of the last connection to the MCP server.
 */
export interface SAMMCPClientStatus {
  /**
   * MCPClient.status.account_number: The account owner of this MCPClient. Read only.
   */
  accountNumber: string;
  /**
   * MCPClient.status.connectionStatus: the result of the last connection to the MCP server: unconfigured, connected, disconnected or error. Read only.
   */
  connectionStatus?: string | null;
  /**
   * The date in which this resource was created. Read only.
   */
  created: string;
  /**
   * dependencies[List]: The resources that depend on this resource, and that must be deleted, or stop referring to it, before it can be deleted. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * MCPClient.status.lastConnected: when Smarter last connected to the MCP server. Read only.
   */
  lastConnected?: string | null;
  /**
   * MCPClient.status.lastError: the error of the last failed connection, if any. Read only.
   */
  lastError?: string | null;
  /**
   * The date in which this resource was most recently changed. Read only.
   */
  modified: string;
  /**
   * MCPClient.status.protocolVersion: the MCP protocol version negotiated with the server. Read only.
   */
  protocolVersion?: string | null;
  /**
   * recordLocator[String]: An optional identifier used to locate the resource record associated with this manifest. Read only.
   */
  recordLocator: string;
  /**
   * MCPClient.status.serverName: the name that the MCP server reported. Read only.
   */
  serverName?: string | null;
  /**
   * MCPClient.status.serverVersion: the version that the MCP server reported. Read only.
   */
  serverVersion?: string | null;
  /**
   * MCPClient.status.tools: the names of the MCP server's tools that this MCPClient offers the LLM, as of the last connection. Read only.
   */
  tools?: string[] | null;
  /**
   * MCPClient.status.username: The Smarter user who created this MCPClient. Read only.
   */
  username: string;
  [k: string]: unknown | undefined;
}
/**
 * A resource that depends on the resource that a manifest describes.
 */
export interface SAMDependency {
  /**
   * kind[String]: The SAM kind of the resource that depends on this resource, e.g. LLMClient. Read only.
   */
  kind: string;
  /**
   * name[String]: The name of the resource that depends on this resource. Read only.
   */
  name: string;
  [k: string]: unknown | undefined;
}
