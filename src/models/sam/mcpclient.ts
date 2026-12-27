/**
 * The manifest of an MCPClient: a connection to a remote MCP server, whose tools an LLM can call.
 *
 * See [MCPClient](https://docs.smarter.sh/smarter-resources/smarter-mcpclient.html) in the Smarter documentation.
 */

/**
 * The manifest of an MCPClient: a connection to a remote MCP server, whose tools an LLM can call.
 */
export interface SAMMCPClient {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMMCPClientMetadata;
  spec: SAMMCPClientSpec;
  /**
   * What Smarter reports about the MCPClient. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMMCPClientStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the MCPClient.
 */
export interface SAMMCPClientMetadata {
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
 * The settings of the MCPClient.
 */
export interface SAMMCPClientSpec {
  config: SAMMCPClientSpecConfig;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * The address of the MCP server, the credential for it, and which of its tools are offered to the LLM.
 */
export interface SAMMCPClientSpecConfig {
  /**
   * Glob patterns of the resource URIs that the LLM may read, e.g. docs://example.com/* . Empty means none.
   */
  allowedResources?: string[] | null;
  /**
   * Glob patterns of the tool names to offer the LLM, e.g. search_* . Empty means all of the tools that the server advertises.
   */
  allowedTools?: string[] | null;
  /**
   * The HTTP header that carries the API key. Only with an api_key credential.
   */
  apiKeyHeader?: string | null;
  /**
   * How to authenticate with the MCP server. One of: ['none', 'api_key', 'bearer_token', 'oauth2']. oauth2 sends an OAuth access token as a bearer token: one that Smarter obtains and refreshes when the owner authorizes the MCPClient in the console, or one that the credentials Secret holds.
   */
  authType?: "none" | "api_key" | "bearer_token" | "oauth2";
  /**
   * Seconds to cache the MCP server's tools, instructions and capabilities, and the results of its read-only tools and resource reads. 0 disables caching.
   */
  cacheTtl?: number;
  /**
   * Also ask the user before each call of a tool that the server doesn't mark read-only (readOnlyHint), or marks destructive (destructiveHint). The hints come from the server, so they can only add tools to requireConfirmation, never remove one.
   */
  confirmDestructive?: boolean;
  /**
   * The name of the Smarter Secret containing the credential. Required unless authType is none.
   */
  credentials?: string | null;
  /**
   * The https URL of the MCP server's endpoint.
   */
  endpointUrl: string;
  /**
   * Additional HTTP headers to send to the MCP server. They are not encrypted, so a credential belongs in a Secret, which credentials names.
   */
  headers?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * Whether to add the MCP server's own instructions to the system prompt.
   */
  includeInstructions?: boolean;
  /**
   * Whether the tools of the MCP server are offered to LLMClients.
   */
  isActive?: boolean;
  /**
   * For authType oauth2, how Smarter authorizes the MCPClient when its owner chooses Authorize in the console. Optional: without it, Smarter registers itself and requests the scopes that the server asks for.
   */
  oauth?: SAMMCPClientOAuthConfig | null;
  /**
   * Offer the LLM a tool, and the server's instructions, only in a definition that was approved. The first definitions that Smarter reads are approved on sight; a tool whose description, schema or hints change later, or a new tool, waits for the owner's approval.
   */
  pinTools?: boolean;
  /**
   * The position of the MCPClient in the order in which an LLMClient's MCPClients are offered to the LLM. Lower numbers come first.
   */
  priority?: number;
  /**
   * Glob patterns of the tool names whose every call waits for an approver of the LLMClient's account, e.g. delete_* . The prompt waits until an approver allows or denies the call in the web console, or the request expires; a denied call never runs. The LLMClient's spec.config.approval says who the approvers are.
   */
  requireApproval?: string[] | null;
  /**
   * Glob patterns of the tool names that run only after the user allows each call, e.g. create_* . Smarter pauses the prompt and asks; a denied call never runs.
   */
  requireConfirmation?: string[] | null;
  /**
   * Tell the MCP server who the chat's signed-in user is, with the X-Smarter-User-ID header of each tool call and resource read. The server's tools are then offered to the LLM only in authenticated sessions. Turn it on only for a server that you trust with your users' ids.
   */
  sendUserId?: boolean;
  /**
   * The number of seconds to wait for the MCP server to connect and respond.
   */
  timeout?: number;
  /**
   * The MCP transport. One of: ['http', 'sse']. http is Streamable HTTP, and sse is the legacy HTTP+SSE transport.
   */
  transport?: "http" | "sse";
  [k: string]: unknown | undefined;
}
/**
 * The OAuth settings with which Smarter obtains access to an MCP server.
 *
 * The console's Authorize action runs the MCP authorization specification's flow: OAuth 2.1 with PKCE, the
 * server's protected resource metadata (RFC 9728) and its authorization server's metadata (RFC 8414), and tokens
 * bound to the server (RFC 8707). Smarter registers itself as a client (RFC 7591) unless `clientId` is set. See
 * `oauth`.
 */
export interface SAMMCPClientOAuthConfig {
  /**
   * The client id that the authorization server issued to Smarter, for a server without Dynamic Client Registration. By default, Smarter registers itself.
   */
  clientId?: string | null;
  /**
   * The name of the Smarter Secret that holds clientId's client secret, if it has one.
   */
  clientSecret?: string | null;
  /**
   * The scopes to request, separated by spaces. By default, those that the MCP server asks for.
   */
  scope?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The owner of an MCPClient, and the result of its last connection to the MCP server.
 *
 * Read only. Besides ownership, it reports the result of the last connection to the MCP server.
 */
export interface SAMMCPClientStatus {
  /**
   * The account number of the MCPClient's owner. Read only.
   */
  accountNumber: string;
  /**
   * The result of the last connection to the MCP server: unconfigured, connected, disconnected or error. Read only.
   */
  connectionStatus?: string | null;
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * When Smarter last connected to the MCP server. Read only.
   */
  lastConnected?: string | null;
  /**
   * The error of the last failed connection, if any. Read only.
   */
  lastError?: string | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The MCP protocol version negotiated with the server. Read only.
   */
  protocolVersion?: string | null;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * The name that the MCP server gave for itself. Read only.
   */
  serverName?: string | null;
  /**
   * The version that the MCP server gave for itself. Read only.
   */
  serverVersion?: string | null;
  /**
   * The names of the MCP server's tools that this MCPClient offers the LLM, as of the last connection. Read only.
   */
  tools?: string[] | null;
  /**
   * The username of the MCPClient's owner. Read only.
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
