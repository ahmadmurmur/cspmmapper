# Aws Policies - Prisma Cloud Reference

This document consolidates 457 security policies.

---

## Policy Summary

| Policy Name | Checkov ID | Severity |
|-------------|------------|----------|
| Autoscaling groups did not supply tags to launch configurati... | CKV_AWS_153 | LOW |
| AWS Elastic Load Balancer v2 with deletion protection featur... | CKV_AWS_150 | LOW |
| Domain Name System Security Extensions (DNSSEC) signing is n... |  | HIGH |
| Domain Name System (DNS) query logging is not enabled for Am... |  | LOW |
| AWS IAM policy allows full administrative privileges |  | MEDIUM |
| AWS API Gateway endpoints without client certificate authent... |  | LOW |
| AWS OpenSearch Fine-grained access control is disabled |  | LOW |
| AWS API gateway request parameter is not validated |  | LOW |
| AWS CloudFront distribution is using insecure SSL protocols ... |  | MEDIUM |
| AWS EMR cluster is not configured with security configuratio... |  | INFO |
| The AWS Managed IAMFullAccess IAM policy should not be used |  | HIGH |
| AWS Secret Manager Automatic Key Rotation is not enabled |  | LOW |
| AWS Neptune cluster deletion protection is disabled |  | INFO |
| AWS Elasticsearch domain has Dedicated master set to disable... |  | LOW |
| AWS RDS instance with copy tags to snapshots disabled |  | INFO |
| An S3 bucket must have a lifecycle configuration |  | MEDIUM |
| S3 buckets do not have event notifications enabled |  | LOW |
| AWS Network Firewall is not configured with logging configur... |  | INFO |
| A Policy is not Defined for KMS Key |  | MEDIUM |
| AWS SageMaker notebook instance IAM policy is overly permiss... |  | MEDIUM |
| AWS RDS database instance not configured with encryption in ... |  | MEDIUM |
| AWS API Gateway method lacking authorization or API keys |  | MEDIUM |
| AWS ACM Certificate with wildcard domain name |  | LOW |
| AWS CloudFront origin protocol policy does not enforce HTTPS... |  | MEDIUM |
| AWS SQS queue encryption using default KMS key instead of CM... |  | INFO |
| AWS Load Balancers do not use strong ciphers |  | LOW |
| AWS Lambda function URL having overly permissive cross-origi... |  | MEDIUM |
| Comprehend Entity Recognizer's model is not encrypted by KMS... | CKV_AWS_267 | HIGH |
| Comprehend Entity Recognizer's volume is not encrypted by KM... | CKV_AWS_268 | HIGH |
| Connect Instance Kinesis Video Stream Storage Config is not ... | CKV_AWS_269 | MEDIUM |
| The Connect Instance S3 Storage Configuration utilizes Custo... | CKV_AWS_270 | HIGH |
| DynamoDB table replica does not use CMK KMS encryption | CKV_AWS_271 | HIGH |
| AWS Lambda function is not configured to validate code-signi... | CKV_AWS_272 | HIGH |
| Access is not controlled through Single Sign-On (SSO) | CKV_AWS_273 | LOW |
| AWS AdministratorAccess policy is used by IAM roles, users, ... | CKV_AWS_274 | HIGH |
| IAM policy uses the AWS AdministratorAccess policy | CKV_AWS_275 | HIGH |
| Data Trace is not enabled in the API Gateway Method Settings | CKV_AWS_276 | LOW |
| MemoryDB snapshot is not encrypted by KMS using a customer m... | CKV_AWS_278 | HIGH |
| Neptune snapshot is not securely encrypted | CKV_AWS_279 | HIGH |
| Neptune snapshot is encrypted by KMS using a customer manage... | CKV_AWS_280 | HIGH |
| RedShift snapshot copy is not encrypted by KMS using a custo... | CKV_AWS_281 | HIGH |
| Redshift Serverless namespace is not encrypted by KMS using ... | CKV_AWS_282 | HIGH |
| IAM Policy Document Allows All or Any AWS Principal Permissi... | CKV_AWS_283 | HIGH |
| State machine does not have X-ray tracing enabled | CKV_AWS_284 | LOW |
| Execution history logging is not enabled on the State Machin... | CKV_AWS_285 | MEDIUM |
| AWS IAM Policy permission may cause privilege escalation | CKV_AWS_286 | MEDIUM |
| IAM policies allow exposure of credentials | CKV_AWS_287 | HIGH |
| IAM policies allow data exfiltration | CKV_AWS_288 | HIGH |
| IAM policies allow permissions management or resource exposu... | CKV_AWS_289 | HIGH |
| IAM policies allow write access without constraints | CKV_AWS_290 | HIGH |
| MSK nodes are not private | CKV_AWS_291 | HIGH |
| DocDB Global Cluster is not encrypted at rest | CKV_AWS_292 | HIGH |
| AWS database instances do not have deletion protection enabl... | CKV_AWS_293 | MEDIUM |
| CloudTrail Event Data Store does not use Customer Managed Ke... | CKV_AWS_294 | INFO |
| DataSync Location Object Storage exposes secrets | CKV_AWS_295 | HIGH |
| DMS endpoint is not using a Customer Managed Key (CMK) | CKV_AWS_296 | HIGH |
| EventBridge Scheduler Schedule is not using a Customer Manag... | CKV_AWS_297 | HIGH |
| The DMS S3 does not use a Customer Managed Key (CMK) | CKV_AWS_298 | HIGH |
| S3 lifecycle configuration does not set a period for abortin... | CKV_AWS_300 | MEDIUM |
| AWS Lambda Function resource-based policy is overly permissi... | CKV_AWS_301 | LOW |
| AWS RDS snapshots are accessible to public | CKV_AWS_302 | MEDIUM |
| AWS SSM documents are public | CKV_AWS_303 | MEDIUM |
| Secrets Manager secrets are not rotated within 90 days | CKV_AWS_304 | HIGH |
| AWS CloudFront distributions does not have a default root ob... | CKV_AWS_305 | MEDIUM |
| AWS SageMaker notebook instance is not placed in VPC | CKV_AWS_306 | INFO |
| AWS SageMaker notebook instance with root access enabled | CKV_AWS_307 | INFO |
| API Gateway method setting is not set to encrypted caching | CKV_AWS_308 | HIGH |
| Authorization type for API GatewayV2 routes is not specified | CKV_AWS_309 | MEDIUM |
| CloudFront distributions do not have origin failover configu... | CKV_AWS_310 | MEDIUM |
| CodeBuild S3 logs are not encrypted | CKV_AWS_311 | HIGH |
| Elastic Beanstalk environments do not have enhanced health r... | CKV_AWS_312 | HIGH |
| RDS cluster is not configured to copy tags to snapshots | CKV_AWS_313 | LOW |
| AWS CodeBuild project not configured with logging configurat... | CKV_AWS_314 | INFO |
| EC2 Auto Scaling groups are not utilizing EC2 launch templat... | CKV_AWS_315 | MEDIUM |
| AWS CodeBuild project environment privileged mode is enabled | CKV_AWS_316 | MEDIUM |
| Elasticsearch Domain Audit Logging is disabled | CKV_AWS_317 | MEDIUM |
| Elasticsearch domains are not configured with a minimum of t... | CKV_AWS_318 | MEDIUM |
| CloudWatch alarm actions are not enabled | CKV_AWS_319 | MEDIUM |
| Redshift clusters are not using the default database name. | CKV_AWS_320 | MEDIUM |
| Redshift clusters are not using enhanced VPC routing | CKV_AWS_321 | MEDIUM |
| AWS ElastiCache Redis cluster automatic version upgrade disa... | CKV_AWS_322 | INFO |
| ElastiCache cluster is using the default subnet group | CKV_AWS_323 | LOW |
| RDS Cluster log capture is disabled | CKV_AWS_324 | MEDIUM |
| RDS Cluster audit logging for MySQL engine is disabled | CKV_AWS_325 | LOW |
| RDS Aurora Clusters do not have backtracking enabled | CKV_AWS_326 | MEDIUM |
| AWS RDS DB cluster is encrypted using default KMS key instea... | CKV_AWS_327 | INFO |
| ALB is not configured with the defensive or strictest desync... | CKV_AWS_328 | HIGH |
| EFS Access Points are not enforcing a root directory | CKV_AWS_329 | HIGH |
| User identity should be enforced by EFS access points | CKV_AWS_330 | MEDIUM |
| AWS Transit Gateway auto accept vpc attachment is enabled | CKV_AWS_331 | LOW |
| ECS Fargate services are not ensured to run on the latest Fa... | CKV_AWS_332 | MEDIUM |
| AWS ECS services have automatic public IP address assignment... | CKV_AWS_333 | LOW |
| AWS ECS task definition elevated privileges enabled | CKV_AWS_334 | MEDIUM |
| ECS task definitions have their own unique process namespace... | CKV_AWS_335 | MEDIUM |
| AWS ECS task definition is not configured with read-only acc... | CKV_AWS_336 | INFO |
| SSM parameters are not utilizing KMS CMK. | CKV_AWS_337 | HIGH |
| AWS CloudWatch log groups retention set to less than 365 day... | CKV_AWS_338 | INFO |
| EKS clusters are not running on a supported Kubernetes versi... | CKV_AWS_339 | HIGH |
| AWS Elastic Beanstalk environment managed platform updates a... | CKV_AWS_340 | INFO |
| AWS Auto Scaling group launch configuration configured with ... | CKV_AWS_341 | MEDIUM |
| WAF rule does not have any actions | CKV_AWS_342 | LOW |
| Amazon Redshift clusters do not have automatic snapshots ena... | CKV_AWS_343 | HIGH |
| Network firewalls do not have deletion protection enabled | CKV_AWS_344 | HIGH |
| Network firewall encryption does not use a CMK | CKV_AWS_345 | HIGH |
| Network Firewall Policy does not define an encryption config... | CKV_AWS_346 | HIGH |
| Neptune is not encrypted with KMS using a customer managed K... | CKV_AWS_347 | HIGH |
| AWS Access key enabled on root account | CKV_AWS_348 | HIGH |
| AWS EMR cluster is not enabled with local disk encryption | CKV_AWS_349 | LOW |
| Security configuration of the EMR Cluster does not ensure th... | CKV_AWS_350 | HIGH |
| AWS EMR cluster is not enabled with data encryption in trans... | CKV_AWS_351 | LOW |
| NACL ingress allows all ports | CKV_AWS_352 | HIGH |
| RDS instances have performance insights disabled | CKV_AWS_353 | LOW |
| RDS Performance Insights are not encrypted using KMS CMKs | CKV_AWS_354 | HIGH |
| IAM policy document allows all resources with restricted act... | CKV_AWS_355 | HIGH |
| Data source IAM policy document allows all resources with re... | CKV_AWS_356 | HIGH |
| Transfer server does not force secure protocols. | CKV_AWS_357 | HIGH |
| AWS Neptune Cluster not configured with IAM authentication | CKV_AWS_359 | LOW |
| AWS DocumentDB clusters have backup retention period less th... | CKV_AWS_360 | LOW |
| AWS Neptune DB clusters have backup retention period less th... | CKV_AWS_361 | INFO |
| Clusters of Neptune DB do not replicate tags to snapshots | CKV_AWS_362 | LOW |
| Runtime of Lambda is deprecated | CKV_AWS_363 | MEDIUM |
| Permissions delegated to AWS services for AWS Lambda functio... | CKV_AWS_364 | HIGH |
| TLS not enforced in SES configuration set | CKV_AWS_365 | MEDIUM |
| AWS Cognito identity pool allows unauthenticated guest acces... | CKV_AWS_366 | MEDIUM |
| AWS Sagemaker data quality job not encrypting model artifact... | CKV_AWS_367 | LOW |
| AWS Sagemaker Data Quality Job not using KMS to encrypt data... | CKV_AWS_368 | LOW |
| AWS Sagemaker Data Quality Job not encrypting communications... | CKV_AWS_369 | LOW |
| AWS SageMaker model does not use network isolation | CKV_AWS_370 | MEDIUM |
| AWS SageMaker Notebook Instance allows for IMDSv1 | CKV_AWS_371 | MEDIUM |
| AWS SageMaker Flow Definition does not use KMS for output co... | CKV_AWS_372 | LOW |
| Bedrock Agent not encrypted with Customer Master Key (CMK) | CKV_AWS_373 | MEDIUM |
| AWS CloudFront web distribution with geo restriction disable... | CKV_AWS_374 | LOW |
| AWS S3 bucket has global view ACL permissions enabled | CKV_AWS_375 | LOW |
| AWS Elastic Load Balancer with listener TLS/SSL is not confi... | CKV_AWS_376 | LOW |
| Route 53 domains do not have transfer lock protection | CKV_AWS_377 | LOW |
| AWS Load Balancer uses HTTP protocol | CKV_AWS_378 | MEDIUM |
| AWS S3 bucket not configured with secure data transport poli... | CKV_AWS_379 | MEDIUM |
| AWS Transfer Server not using latest Security Policy | CKV_AWS_380 | LOW |
| AWS CodeGuru Reviewer repository association does not use a ... | CKV_AWS_381 | LOW |
| AWS Security Group allows unrestricted egress traffic | CKV_AWS_382 | LOW |
| AWS Bedrock agent is not associated with Bedrock guardrails | CKV_AWS_383 | LOW |
| Hard-coded secrets found in Parameter Store values | CKV_AWS_384 | MEDIUM |
| Potential WhoAMI name confusion attack exposure | CKV_AWS_386 | LOW |
| AWS SQS queue access policy is overly permissive | CKV_AWS_387 | INFO |
| AWS DynamoDB encrypted using AWS owned CMK instead of AWS ma... | CKV_AWS_119 | INFO |
| AWS Image Builder component not encrypted using Customer Man... | CKV_AWS_180 | LOW |
| AWS S3 Object Copy not encrypted using Customer Managed Key | CKV_AWS_181 | LOW |
| AWS Doc DB not encrypted using Customer Managed Key | CKV_AWS_182 | LOW |
| AWS EBS Snapshot Copy not encrypted using Customer Managed K... | CKV_AWS_183 | LOW |
| AWS Elastic File System (EFS) is not encrypted using Custome... | CKV_AWS_184 | LOW |
| AWS Kinesis streams encryption is using default KMS keys ins... | CKV_AWS_185 | LOW |
| AWS S3 bucket Object not encrypted using Customer Managed Ke... | CKV_AWS_186 | LOW |
| AWS Sagemaker domain not encrypted using Customer Managed Ke... | CKV_AWS_187 | LOW |
| AWS EBS Volume not encrypted using Customer Managed Key | CKV_AWS_189 | LOW |
| AWS lustre file system not configured with CMK key | CKV_AWS_190 | LOW |
| AWS Elasticache replication group not configured with CMK ke... | CKV_AWS_191 | LOW |
| AWS S3 bucket access control lists (ACLs) in use |  |  |
| AWS Kinesis streams are not encrypted using Server Side Encr... | CKV_AWS_43 | LOW |
| AWS DAX cluster not configured with encryption at rest | CKV_AWS_47 | INFO |
| ECR image tags are not immutable | CKV_AWS_51 | LOW |
| AWS resources that support tags do not have Tags |  | LOW |
| AWS CloudFront web distribution with AWS Web Application Fir... | CKV_AWS_68 | INFO |
| DocumentDB is not encrypted at rest | CKV_AWS_74 | MEDIUM |
| Athena Database is not encrypted at rest | CKV_AWS_77 | MEDIUM |
| CodeBuild project encryption is disabled | CKV_AWS_78 | MEDIUM |
| AWS EC2 instance not configured with Instance Metadata Servi... | CKV_AWS_79 | HIGH |
| AWS MSK cluster encryption in transit is not enabled | CKV_AWS_81 | MEDIUM |
| Athena workgroup does not prevent disabling encryption | CKV_AWS_82 | MEDIUM |
| Glue Data Catalog encryption is not enabled | CKV_AWS_94 | HIGH |
| Not all data stored in Aurora is securely encrypted at rest | CKV_AWS_96 | HIGH |
| EFS volumes in ECS task definitions do not have encryption i... | CKV_AWS_97 | HIGH |
| AWS SageMaker endpoint data encryption at rest not configure... | CKV_AWS_98 | HIGH |
| AWS Glue security configuration encryption is not enabled | CKV_AWS_99 | HIGH |
| Neptune cluster instance is publicly available | CKV_AWS_102 | HIGH |
| AWS Load Balancer is not using TLS 1.2 | CKV_AWS_103 | HIGH |
| AWS CloudFront attached WAFv2 WebACL is not configured with ... |  | MEDIUM |
| AWS Kinesis Video Stream not encrypted using Customer Manage... | CKV_AWS_177 | LOW |
| AWS FSX Windows filesystem not encrypted using Customer Mana... | CKV_AWS_179 | LOW |
| AWS IAM policy documents do not allow * (asterisk) as a stat... | CKV_AWS_49 | HIGH |
| AWS IAM role allows all services or principals to be assumed | CKV_AWS_60 | HIGH |
| AWS IAM policy allows all principals used by any AWS service... | CKV_AWS_61 | HIGH |
| SQS policy allows all actions | CKV_AWS_72 | INFO |
| AWS IAM policies that allow full \"*-*\" administrative priv... | CKV_AWS_62 |  |
| AWS EKS cluster security group overly permissive to all traf... | CKV_AWS_38 | LOW |
| AWS EKS cluster endpoint access publicly enabled | CKV_AWS_39 | LOW |
| AWS EKS cluster does not have secrets encryption enabled | CKV_AWS_58 | MEDIUM |
| AWS EKS control plane logging disabled | CKV_AWS_37 | INFO |
| AWS EKS node group have implicit SSH access from 0.0.0.0/0 | CKV_AWS_100 | HIGH |
| Amazon MQ Broker logging is not enabled | CKV_AWS_48 | MEDIUM |
| AWS ECS cluster with container insights feature disabled | CKV_AWS_65 | LOW |
| AWS Redshift database does not have audit logging enabled | CKV_AWS_71 | INFO |
| AWS Elastic Load Balancer v2 (ELBv2) with access log disable... | CKV_AWS_91 | INFO |
| AWS Elastic Load Balancer (Classic) with access log disabled | CKV_AWS_92 | INFO |
| Neptune logging is not enabled | CKV_AWS_101 | HIGH |
| AWS API Gateway V2 has Access Logging is disabled | CKV_AWS_95 |  |
| AWS WAF Web Access Control Lists logging is disabled | CKV_AWS_176 | LOW |
| AWS RDS Postgres Cluster does not have query logging enabled |  | INFO |
| AWS WAF2 does not have a Logging Configuration |  | LOW |
| DocDB TLS is disabled | CKV_AWS_90 | MEDIUM |
| Deletion protection disabled for load balancer | CKV_AWS_113 | MEDIUM |
| AWS CloudFront web distribution using insecure TLS version | CKV_AWS_174 | LOW |
| AWS WAF does not have associated rules | CKV_AWS_175 | LOW |
| AWS CloudFront distribution does not have a strict security ... |  | LOW |
| MWAA environment is publicly accessible |  | HIGH |
| AWS S3 Buckets has block public access setting disabled | CKV_AWS_53 | MEDIUM |
| AWS S3 Bucket BlockPublicPolicy is not set to True | CKV_AWS_54 | MEDIUM |
| AWS S3 bucket IgnorePublicAcls is not set to True | CKV_AWS_55 | MEDIUM |
| AWS S3 bucket RestrictPublicBucket is not set to True | CKV_AWS_56 | MEDIUM |
| AWS S3 bucket policy overly permissive to any principal | CKV_AWS_70 | MEDIUM |
| S3 bucket policy allows lockout all but root user | CKV_AWS_93 | MEDIUM |
| EC2 user data exposes secrets | CKV_AWS_46 | HIGH |
| Lambda function's environment variables expose secrets | CKV_AWS_45 | MEDIUM |
| AWS access keys and secrets are hard coded in infrastructure | CKV_AWS_41 | HIGH |
| AWS Lambda functions with tracing not enabled | CKV_AWS_50 | LOW |
| AWS Lambda encryption settings environmental variable is not... | CKV_AWS_173 | LOW |
| AWS QLDB ledger has deletion protection is disabled | CKV_AWS_172 | LOW |
| AWS Elasticsearch domain Encryption for data at rest is disa... | CKV_AWS_5 | LOW |
| AWS Elasticsearch does not have node-to-node encryption enab... | CKV_AWS_6 | MEDIUM |
| AWS Elasticsearch domain is not configured with HTTPS | CKV_AWS_83 | MEDIUM |
| AWS Elasticsearch domain logging is not enabled | CKV_AWS_84 | MEDIUM |
| Alibaba Cloud MongoDB is not deployed inside a VPC | CKV_ALI_41 | LOW |
| AWS EC2 Instance IAM Role not enabled |  | INFO |
| IAM User has access to the console |  | MEDIUM |
| AWS API Gateway caching is disabled | CKV_AWS_120 | LOW |
| API Gateway stage does not have logging level defined approp... |  | LOW |
| AWS ACM certificate does not enable Create before Destroy | CKV_AWS_233 | LOW |
| AWS ACM certificates does not have logging preference | CKV_AWS_234 | LOW |
| AWS all data stored in the Elasticsearch domain is not encry... | CKV_AWS_247 | LOW |
| AWS AMI copying does not use a Customer Managed Key (CMK) | CKV_AWS_236 | LOW |
| AWS AMI launch permissions are not limited | CKV_AWS_205 | LOW |
| AWS AMIs are not encrypted by Key Management Service (KMS) u... | CKV_AWS_204 | LOW |
| AWS API deployments do not enable Create before Destroy | CKV_AWS_217 | LOW |
| AWS API Gateway Domain does not use a modern security policy | CKV_AWS_206 | LOW |
| Ensure AWS API gateway enables Create before Destroy | CKV_AWS_237 | LOW |
| AWS API Gateway method settings do not enable caching | CKV_AWS_225 | LOW |
| AWS App Flow connector profile does not use Customer Managed... | CKV_AWS_264 | LOW |
| AWS App Flow flow does not use Customer Managed Keys (CMKs) | CKV_AWS_263 | LOW |
| AWS Appsync API Cache is not encrypted at rest | CKV_AWS_214 | LOW |
| AWS Appsync API Cache is not encrypted in transit | CKV_AWS_215 | LOW |
| AWS AppSync has field-level logging disabled | CKV_AWS_194 | INFO |
| AWS AppSync is not protected by WAF |  | LOW |
| AWS AppSync's logging is disabled | CKV_AWS_193 | LOW |
| AWS Lambda function URL AuthType set to NONE | CKV_AWS_258 | MEDIUM |
| AWS Batch Job is defined as a privileged container | CKV_AWS_210 | LOW |
| AWS Cloudfront Distribution with S3 have Origin Access set t... |  | LOW |
| AWS Cloudfront distribution is disabled | CKV_AWS_216 | LOW |
| AWS CloudFront web distribution with default SSL certificate |  | LOW |
| AWS CloudFront response header policy does not enforce Stric... | CKV_AWS_259 | LOW |
| AWS Cloudsearch does not use HTTPs | CKV_AWS_220 | LOW |
| AWS Cloudsearch does not use the latest (Transport Layer Sec... | CKV_AWS_218 | LOW |
| AWS CloudTrail does not define an SNS Topic | CKV_AWS_252 | LOW |
| AWS CloudTrail logging is disabled | CKV_AWS_251 | INFO |
| AWS cluster logging is not enabled or client to container co... | CKV_AWS_224 | LOW |
| AWS Code Artifact Domain is not encrypted by KMS using a Cus... | CKV_AWS_221 | LOW |
| AWS Codecommit branch changes has less than 2 approvals | CKV_AWS_257 | LOW |
| AWS Codecommit is not associated with an approval rule |  | LOW |
| AWS CodePipeline artifactStore is not encrypted by Key Manag... | CKV_AWS_219 | LOW |
| AWS Config must record all possible resources |  | INFO |
| AWS Config Recording is disabled |  | INFO |
| AWS copied AMIs are not encrypted | CKV_AWS_235 | LOW |
| AWS Database Migration Service endpoint do not have SSL conf... |  | LOW |
| AWS DAX cluster endpoint does not use TLS (Transport Layer S... | CKV_AWS_239 | LOW |
| AWS DB instance does not get all minor upgrades automaticall... | CKV_AWS_226 | LOW |
| AWS DLM cross-region events are not encrypted with a Custome... | CKV_AWS_254 | LOW |
| AWS DLM cross-region events are not encrypted | CKV_AWS_253 | LOW |
| AWS DLM cross-region schedules are not encrypted using a Cus... | CKV_AWS_256 | LOW |
| AWS DLM-cross region schedules are not encrypted | CKV_AWS_255 | LOW |
| AWS DMS replication instance automatic version upgrade disab... | CKV_AWS_222 | LOW |
| AWS EBS Volume is not encrypted by Key Management Service (K... | CKV_AWS_212 | LOW |
| AWS ECS Cluster does not enable logging of ECS Exec | CKV_AWS_223 | LOW |
| AWS ElastiCache Redis cluster with Multi-AZ Automatic Failov... |  | INFO |
| AWS Elasticache security groups are not defined | CKV_AWS_196 | LOW |
| AWS Elasticsearch uses the default security group | CKV_AWS_248 | LOW |
| AWS Elasticsearch domain does not use an updated TLS policy | CKV_AWS_228 | LOW |
| AWS ELB Policy uses some unsecure protocols | CKV_AWS_213 | LOW |
| AWS FSX openzfs is not encrypted by AWS' Key Management Serv... | CKV_AWS_203 | LOW |
| AWS Glue component is not associated with a security configu... | CKV_AWS_195 | LOW |
| AWS GuardDuty detector is not enabled | CKV_AWS_238 | INFO |
| AWS Image Builder Distribution Configuration is not encrypti... | CKV_AWS_199 | LOW |
| AWS Image Recipe EBS Disk are not encrypted using a Customer... | CKV_AWS_200 | LOW |
| AWS Kendra index Server side encryption does not use Custome... | CKV_AWS_262 | LOW |
| AWS HTTP and HTTPS target groups do not define health check | CKV_AWS_261 | LOW |
| AWS Key Management Service (KMS) key is disabled | CKV_AWS_227 | LOW |
| AWS Keyspace Table does not use Customer Managed Keys (CMKs) | CKV_AWS_265 | LOW |
| AWS Kinesis Firehose Delivery Streams are not encrypted with... | CKV_AWS_241 | LOW |
| AWS Kinesis Firehose's delivery stream is not encrypted | CKV_AWS_240 | LOW |
| AWS MemoryDB data is not encrypted in transit | CKV_AWS_202 | LOW |
| AWS MemoryDB is not encrypted at rest by AWS' Key Management... | CKV_AWS_201 | LOW |
| AWS MQBroker audit logging is disabled | CKV_AWS_197 | LOW |
| AWS MQ Broker is not encrypted by Customer Managed Key (CMK) | CKV_AWS_209 | LOW |
| AWS MQBroker version is not up to date | CKV_AWS_208 | LOW |
| AWS MQBroker's minor version updates are disabled | CKV_AWS_207 | LOW |
| AWS MWAA environment has scheduler logs disabled | CKV_AWS_242 | LOW |
| AWS MWAA environment has webserver logs disabled | CKV_AWS_244 | LOW |
| AWS MWAA environment has worker logs disabled | CKV_AWS_243 | LOW |
| AWS NACL allows ingress from 0.0.0.0/0 to port 20 | CKV_AWS_230 | LOW |
| AWS NACL allows ingress from 0.0.0.0/0 to port 21 | CKV_AWS_229 | LOW |
| AWS NACL allows ingress from 0.0.0.0/0 to port 22 | CKV_AWS_232 | LOW |
| AWS NACL allows ingress from 0.0.0.0/0 to port 3389 | CKV_AWS_231 | LOW |
| AWS NAT Gateways are not utilized for the default route |  | LOW |
| AWS RDS Cluster activity streams are not encrypted by Key Ma... | CKV_AWS_246 | LOW |
| AWS RDS DB snapshot does not use Customer Managed Keys (CMKs... | CKV_AWS_266 | LOW |
| AWS RDS PostgreSQL exposed to local file read vulnerability | CKV_AWS_250 | MEDIUM |
| AWS RDS security groups are not defined | CKV_AWS_198 | LOW |
| AWS RDS does not use a modern CaCert | CKV_AWS_211 | LOW |
| AWS replicated backups are not encrypted at rest by Key Mana... | CKV_AWS_245 | LOW |
| AWS route table with VPC peering overly permissive to all tr... |  | LOW |
| AWS Security Group allows all traffic on all ports | CKV_AWS_277 | MEDIUM |
| AWS security groups allow ingress from 0.0.0.0/0 to port 80 | CKV_AWS_260 | LOW |
| AWS SSM Parameter is not encrypted |  | LOW |
| AWS Terraform sends SSM secrets to untrusted domains over HT... |  | LOW |
| Backup Vault is not encrypted at rest using KMS CMK | CKV_AWS_166 | MEDIUM |
| AWS CloudTrail trail logs is not integrated with CloudWatch ... |  | INFO |
| DocDB does not have audit logs enabled | CKV_AWS_104 | LOW |
| Dynamodb point in time recovery is not enabled for global ta... | CKV_AWS_165 | MEDIUM |
| AWS EBS volume region with encryption is disabled | CKV_AWS_106 | LOW |
| AWS EMR cluster is not configured with SSE KMS for data at r... | CKV_AWS_171 | LOW |
| AWS fx ontap file system not encrypted using Customer Manage... | CKV_AWS_178 | LOW |
| Glacier Vault access policy is public and not restricted to ... | CKV_AWS_167 | MEDIUM |
| GuardDuty is not enabled to specific org/region |  | LOW |
| Credentials exposure actions return credentials in an API re... | CKV_AWS_107 | LOW |
| Data exfiltration allowed without resource constraints | CKV_AWS_108 | LOW |
| Resource exposure allows modification of policies and expose... | CKV_AWS_109 | LOW |
| Write access allowed without constraint | CKV_AWS_111 | LOW |
| IAM policies allow privilege escalation | CKV_AWS_110 | MEDIUM |
| AWS KMS Key policy overly permissive | CKV_AWS_33 | MEDIUM |
| Default VPC is planned to be provisioned | CKV_AWS_148 | LOW |
| AWS Postgres RDS have Query Logging disabled |  | LOW |
| AWS Postgres RDS have Query Logging disabled |  | LOW |
| AWS provisioned resources are manually modified |  | HIGH |
| Public API gateway not configured with AWS Web Application F... |  | MEDIUM |
| AWS Application Load Balancer (ALB) not configured with AWS ... |  | LOW |
| QLDB ledger permissions mode is not set to STANDARD | CKV_AWS_170 | MEDIUM |
| AWS RDS cluster not configured with IAM authentication | CKV_AWS_162 | LOW |
| RDS database does not have IAM authentication enabled | CKV_AWS_161 | MEDIUM |
| Redshift is deployed outside of a VPC | CKV_AWS_154 | LOW |
| AWS Redshift does not have require_ssl configured | CKV_AWS_105 | LOW |
| Route53 A Record does not have Attached Resource |  | MEDIUM |
| AWS S3 buckets are accessible to any authenticated user |  | MEDIUM |
| Session Manager data is not encrypted in transit | CKV_AWS_112 | MEDIUM |
| Deletion protection disabled for load balancer | CKV_AWS_113 | MEDIUM |
| SNS topic policy is public and access is not restricted to s... | CKV_AWS_169 | MEDIUM |
| SQS queue policy is public and access is not restricted to s... | CKV_AWS_168 | HIGH |
| ALB does not drop HTTP headers | CKV_AWS_131 | MEDIUM |
| ALB does not redirect HTTP requests into HTTPS ones |  | LOW |
| Not all EIP addresses allocated to a VPC are attached to EC2... |  | LOW |
| Not all IAM users are members of at least one IAM group |  | LOW |
| AWS Network ACL is not in use |  | INFO |
| AWS ElastiCache Redis cluster is not configured with automat... | CKV_AWS_134 | INFO |
| Amazon EMR clusters' security groups are open to the world |  | LOW |
| AWS Redshift cluster is publicly accessible | CKV_AWS_87 | LOW |
| IAM authentication for Amazon RDS clusters is disabled | CKV_AWS_128 | LOW |
| Athena Workgroup is not encrypted | CKV_AWS_159 | MEDIUM |
| Auto scaling groups associated with a load balancer do not u... |  | LOW |
| AWS DynamoDB table Auto Scaling not enabled |  | INFO |
| AWS Lambda function is not configured for a DLQ | CKV_AWS_116 | LOW |
| AWS Lambda function is not configured for function-level con... | CKV_AWS_115 | LOW |
| AWS Lambda Function is not assigned to access within VPC | CKV_AWS_117 | LOW |
| AWS CloudFormation stack configured without SNS topic | CKV_AWS_124 | LOW |
| AWS CloudWatch Log groups encrypted using default encryption... | CKV_AWS_158 | LOW |
| CodeBuild projects are not encrypted | CKV_AWS_147 | MEDIUM |
| AWS EC2 instance detailed monitoring disabled | CKV_AWS_126 | MEDIUM |
| AWS SageMaker notebook instance configured with direct inter... | CKV_AWS_122 | LOW |
| EBS does not have an AWS Backup backup plan |  | LOW |
| EC2 EBS is not optimized | CKV_AWS_135 | LOW |
| Unencrypted ECR repositories | CKV_AWS_136 | LOW |
| Amazon EFS does not have an AWS Backup backup plan |  | LOW |
| Elastic load balancers do not use SSL Certificates provided ... | CKV_AWS_127 | HIGH |
| AWS Elasticsearch is not configured inside a VPC | CKV_AWS_137 | LOW |
| AWS Elastic Load Balancer (Classic) with cross-zone load bal... | CKV_AWS_138 | LOW |
| AWS EMR cluster is not configured with Kerberos Authenticati... | CKV_AWS_114 | LOW |
| AWS Amazon RDS instances Enhanced Monitoring is disabled | CKV_AWS_118 | LOW |
| AWS IAM group not in use |  | INFO |
| AWS Elastic Load Balancer v2 (ELBv2) with cross-zone load ba... | CKV_AWS_152 | INFO |
| Not only encrypted EBS volumes are attached to EC2 instances |  | LOW |
| AWS RDS cluster delete protection is disabled | CKV_AWS_139 | INFO |
| RDS clusters do not have an AWS Backup backup plan |  | LOW |
| AWS RDS DB snapshot is not encrypted | CKV_AWS_146 | LOW |
| Unencrypted RDS global clusters | CKV_AWS_140 | LOW |
| AWS RDS instance without Automatic Backup setting | CKV_AWS_133 | LOW |
| AWS Redshift Cluster not encrypted using Customer Managed Ke... | CKV_AWS_142 | INFO |
| Redshift clusters version upgrade is not default | CKV_AWS_141 | LOW |
| Respective logs of Amazon RDS are disabled | CKV_AWS_129 | LOW |
| S3 bucket cross-region replication disabled | CKV_AWS_144 | LOW |
| S3 bucket lock configuration disabled | CKV_AWS_143 | LOW |
| S3 buckets are not encrypted with KMS | CKV_AWS_145 | LOW |
| AWS Secrets Manager secret not encrypted by Customer Managed... | CKV_AWS_149 | LOW |
| Security Groups are not attached to EC2 instances or ENIs |  | LOW |
| Timestream database is not encrypted with KMS CMK | CKV_AWS_160 | MEDIUM |
| VPC endpoint service is not configured for manual acceptance | CKV_AWS_123 | LOW |
| Workspace root volumes are not encrypted | CKV_AWS_156 | MEDIUM |
| Workspace user volumes are not encrypted | CKV_AWS_155 | MEDIUM |
| AWS Execution Role ARN and Task Role ARN are different in EC... | CKV_AWS_249 | LOW |
| AWS Execution Role ARN and Task Role ARN are different in EC... | CKV_AWS_249 | LOW |
| AWS Transfer Server is publicly exposed | CKV_AWS_164 | MEDIUM |
| AWS VPC subnets should not allow automatic public IP assignm... | CKV_AWS_130 | LOW |
| WAF enables message lookup in Log4j2 | CKV_AWS_192 | HIGH |
| AWS ElastiCache Redis cluster with in-transit encryption dis... | CKV_AWS_30 | LOW |
| AWS ElastiCache Redis cluster with Redis AUTH feature disabl... | CKV_AWS_31 | LOW |
| AWS EC2 Auto Scaling Launch Configuration is not using encry... | CKV_AWS_8 | INFO |
| AWS SageMaker notebook instance not configured with data enc... | CKV_AWS_22 | LOW |
| AWS SNS topic has SSE disabled | CKV_AWS_26 | MEDIUM |
| AWS SQS Queue not configured with server side encryption | CKV_AWS_27 | LOW |
| AWS Elastic File System (EFS) with encryption for data at re... | CKV_AWS_42 | LOW |
| Neptune storage is not securely encrypted | CKV_AWS_44 | MEDIUM |
| AWS Redshift instances are not encrypted | CKV_AWS_64 | LOW |
| AWS EBS volumes are not encrypted | CKV_AWS_3 | HIGH |
| AWS RDS DB cluster encryption is disabled | CKV_AWS_16 | LOW |
| DynamoDB PITR is disabled | CKV_AWS_28 | HIGH |
| Not all data stored in the EBS snapshot is securely encrypte... |  | MEDIUM |
| RDS instances do not have Multi-AZ enabled | CKV_AWS_157 | LOW |
| ECR image scan on push is not enabled | CKV_AWS_163 | HIGH |
| AWS ElastiCache Redis cluster with encryption for data at re... | CKV_AWS_29 | LOW |
| AWS IAM password policy does allow password reuse | CKV_AWS_13 | HIGH |
| AWS IAM password policy does not expire in 90 days | CKV_AWS_9 | INFO |
| AWS IAM policy attached to users | CKV_AWS_40 | LOW |
| AWS IAM policies that allow full administrative privileges a... | CKV_AWS_1 | LOW |
| AWS GitHub Actions OIDC authorization policies allow for uns... | CKV_AWS_358 | HIGH |
| AWS IAM policy documents allow * (asterisk) as a statement's... | CKV_AWS_63 | HIGH |
| AWS IAM password policy does not have an uppercase character | CKV_AWS_15 | INFO |
| AWS IAM password policy does not have a lowercase character | CKV_AWS_11 | INFO |
| AWS IAM password policy does not have a symbol | CKV_AWS_14 | INFO |
| AWS IAM password policy does not have a number | CKV_AWS_12 | LOW |
| AWS IAM password policy does not have a minimum of 14 charac... | CKV_AWS_10 | INFO |
| AWS CloudTrail is not enabled with multi trail and not captu... | CKV_AWS_67 | INFO |
| AWS CloudWatch Log groups not configured with definite reten... | CKV_AWS_66 | LOW |
| API Gateway does not have X-Ray tracing enabled | CKV_AWS_73 | LOW |
| Global Accelerator does not have Flow logs enabled | CKV_AWS_75 | LOW |
| API Gateway does not have access logging enabled | CKV_AWS_76 | LOW |
| Amazon MSK cluster logging is not enabled | CKV_AWS_80 | MEDIUM |
| AWS DocumentDB logging is not enabled | CKV_AWS_85 | MEDIUM |
| AWS CloudTrail log validation is not enabled in all regions | CKV_AWS_36 | LOW |
| AWS CloudFront distribution with access logging disabled | CKV_AWS_86 | INFO |
| AWS config is not enabled in all regions | CKV_AWS_121 | MEDIUM |
| AWS CloudTrail logs are not encrypted using Customer Master ... | CKV_AWS_35 | INFO |
| AWS Customer Master Key (CMK) rotation is not enabled | CKV_AWS_7 | INFO |
| AWS VPC Flow Logs not enabled |  | INFO |
| AWS Security Group allows all traffic on SSH port (22) | CKV_AWS_24 | INFO |
| AWS Security Group allows all traffic on RDP port (3389) | CKV_AWS_25 | INFO |
| AWS Elastic Load Balancer v2 (ELBv2) listener that allow con... | CKV_AWS_2 | MEDIUM |
| Not every Security Group rule has a description | CKV_AWS_23 | LOW |
| AWS CloudFront viewer protocol policy is not configured with... | CKV_AWS_34 | MEDIUM |
| AWS Default Security Group does not restrict all traffic |  | LOW |
| AWS Private ECR repository policy is overly permissive | CKV_AWS_32 | MEDIUM |
| AWS MQ is publicly accessible | CKV_AWS_69 | LOW |
| AWS EC2 instances with public IP and associated with securit... | CKV_AWS_88 | HIGH |
| AWS DMS replication instance is publicly accessible | CKV_AWS_89 | LOW |
| AWS RDS database instance is publicly accessible | CKV_AWS_17 | MEDIUM |
| AWS API gateway methods are publicly accessible | CKV_AWS_59 | LOW |
| AWS Redshift cluster instance with public access setting ena... | CKV_AWS_87 | MEDIUM |
| AWS S3 bucket ACL grants READ permission to everyone | CKV_AWS_20 | HIGH |
| AWS Access logging not enabled on S3 buckets | CKV_AWS_18 | INFO |
| AWS S3 buckets do not have server side encryption | CKV_AWS_19 | LOW |
| AWS S3 Object Versioning is disabled | CKV_AWS_21 | LOW |
| AWS S3 Bucket has an ACL defined which allows public WRITE a... | CKV_AWS_57 | HIGH |
| Bucket ACL grants WRITE permission to AWS users |  | CRITICAL |
| S3 Bucket does not have public access blocks |  | LOW |

---

## Detailed Policy Descriptions

---

## Autoscaling groups did not supply tags to launch configurations

**Prisma Cloud Policy ID:** 660b9b45-f88a-476f-a1f8-292f9e284bd6

**Checkov ID:** CKV_AWS_153

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This rule detects whether autoscaling groups supply tags to their launch configurations. Tags provide several benefits: they enable tag-based access control through conditions in your IAM policies, they aid in identifying and organizing AWS resources, and they allow for resource-level permissions in your Amazon EC2 Auto Scaling identity-based policies. By tagging resources, you can apply the same tag across different AWS services to indicate related resources, and gain fine-grained control over which resources users can manage.

### Fix - Buildtime


*Terraform* 

* *Resource:* aws_autoscaling_group
* *Arguments:* launch_configuration, tags

To mitigate this issue, ensure that the `aws_autoscaling_group` resource includes the `tag` or `tags` attribute with appropriate key-value pairs.

[source,go]
----
resource "aws_autoscaling_group" "example" {
    ...
+  tags = concat(
    [
      {
        "key"                 = "interpolation1"
        "value"               = "value3"
        "propagate_at_launch" = true
      },
      ...
    ]
)
}
----


---

## AWS Elastic Load Balancer v2 with deletion protection feature disabled

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_AWS_150

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that the Load Balancer on an AWS cloud network has enabled deletion protection. The absence of this protection can be harmful because it puts the system at the risk of accidental or unintended deletion, leading to disruption of network services and possibly loss of data.

### Fix - Buildtime

*Terraform*

To fix the issue highlighted by the mentioned policy, you should enable the deletion protection for your load balancer in AWS.

[source,go]
----
resource "aws_elb" "example" {
  name               = "example"
  availability_zones = ["us-west-2a", "us-west-2b", "us-west-2c"]

  listener {
    instance_port     = 80
    instance_protocol = "http"
    lb_port           = 80
    lb_protocol       = "http"
  }

  enable_deletion_protection = true
}
----

With the given secure code, the `enable_deletion_protection = true` ensures that the deletion protection is enabled for the load balancer. Thus, AWS prevents the load balancer from being deleted accidentally, which makes the infrastructure secure.



---

## Domain Name System Security Extensions (DNSSEC) signing is not enabled for Amazon Route 53 public hosted zones

**Prisma Cloud Policy ID:** efa67a51-0df1-4f77-9939-a2d286f3ee34

**Checkov ID:** 

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects when Domain Name System Security Extensions (DNSSEC) signing is not enabled for Amazon Route 53 public hosted zones.

### Fix - Buildtime
                
*Terraform*
                
* *Resource:* aws_route53_zone, aws_route53_hosted_zone_dnssec, aws_route53_key_signing_key, aws_route53_zone_association


[source,go]
----
# Define a Route 53 public hosted zone
resource "aws_route53_zone" "example" {
  name = "example.com"
}

# Enable DNSSEC for the hosted zone
resource "aws_route53_hosted_zone_dnssec" "example" {
  hosted_zone_id = aws_route53_zone.example.zone_id
}

# Optionally, define a key signing key (KSK) for DNSSEC
resource "aws_route53_key_signing_key" "example" {
  hosted_zone_id         = aws_route53_zone.example.zone_id
  name                   = "example-key"
  key_management_service_arn = "arn:aws:kms:us-west-2:123456789012:key/your-kms-key-id" # Replace with your KMS key ARN
  status                 = "ACTIVE"
}
----

By including both the aws_route53_hosted_zone_dnssec and aws_route53_key_signing_key resources and not associating the zone with a VPC, this configuration will securely sign the hosted zone.


---

## Domain Name System (DNS) query logging is not enabled for Amazon Route 53 hosted zones

**Prisma Cloud Policy ID:** 0557479f-7689-425f-96a5-1d5fe01cf9a3

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects if DNS query logging is not enabled for Amazon Route 53 hosted zones.

### Fix - Buildtime
                
*Terraform*
                
* *Resource:* aws_route53_query_logging_config, aws_route53_zone
* *Arguments:* query_logging_config and zone_id

To fix this issue, enable DNS query logging for the Route 53 hosted zones in your Terraform code. 
You can do this by adding the `query_logging_config` argument along with the corresponding `zone_id` argument to the `aws_route53_zone` resource block in your Terraform code.

Secure code example:

[source,go]
----
resource "aws_route53_query_logging_config" "example" {
  name         = "example-logging-config"
  record_type  = "QUERY_LOGGING"
  cloudwatch_logs_group_arn = aws_cloudwatch_log_group.example.arn
}

resource "aws_route53_zone" "example" {
  name = "example.com."
  query_logging_config {
    id    = aws_route53_query_logging_config.example.id
    region = "us-east-1"
  }
}

resource "aws_cloudwatch_log_group" "example" {
  name = "example-logs"
}
----

The above code enables DNS query logging for a Route 53 hosted zone by creating a `aws_route53_query_logging_config` resource and associating it with the corresponding `aws_route53_zone` resource. The `aws_cloudwatch_log_group` resource is created as well, providing a destination for the logged DNS queries.

This configuration ensures that DNS query logging is enabled for the specified Route 53 hosted zone.

---

## AWS IAM policy allows full administrative privileges

**Prisma Cloud Policy ID:** d9b86448-11a2-f9d4-74a5-f6fc590caeef

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects if an AWS IAM policy allows full IAM privileges. Granting full IAM privileges can lead to unauthorized access, privilege escalation, and potential security breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_policy, aws_iam_role_policy, aws_iam_group_policy, aws_iam_user_policy
* *Arguments:* statement

To fix this issue, review the IAM policy and remove any explicit Allow actions for IAM. Limit the IAM policy to only the necessary permissions required for the specific role or group.

Secure code example:

[source,go]
----
data "aws_iam_policy_document" "example" {
  statement {
    effect = "Allow"
    actions = [
      "s3:Get*",
      "s3:List*",
    ]
    resources = ["arn:aws:s3:::my-bucket/*"]
  }
}
----

The above code is secure because it only allows the necessary actions ("s3:Get*" and "s3:List*") on a specific S3 bucket.

---

## AWS API Gateway endpoints without client certificate authentication

**Prisma Cloud Policy ID:** 82493c0b-f4d0-4a82-a5b5-a85df8e78e19

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects AWS API Gateway endpoints that do not use client certificate authentication. Client certificate authentication provides an additional layer of security by requiring clients to present a valid certificate issued by a trusted Certificate Authority (CA) in order to authenticate and establish a secure connection with the API Gateway endpoint.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_api_gateway_stage
* *Arguments:* client_certificate_id

To fix the issue, the `client_certificate_id` argument should be provided in the `aws_api_gateway_stage` resource. This argument allows you to specify the identifier of the ClientCertificate resource that represents the client certificate to use for authentication.

Secure code example:

[source,terraform]
----
resource "aws_api_gateway_stage" "example" {
  stage_name        = "prod"
  rest_api_id       = aws_api_gateway_rest_api.example.id
  deployment_id     = aws_api_gateway_deployment.example.id
+ client_certificate_id = aws_api_gateway_client_certificate.example.id
}

resource "aws_api_gateway_client_certificate" "example" {
  certificate_body = filebase64("client_certificate.pem")
  certificate_chain = filebase64("certificate_chain.pem")
  private_key = filebase64("private_key.pem")
}
----

In the above code example, the `aws_api_gateway_stage` resource includes the `client_certificate_id` argument which references the `aws_api_gateway_client_certificate` resource. This ensures that client certificate authentication is enabled for the API Gateway endpoint.

By providing a valid client certificate, clients must present this certificate and undergo a mutual authentication process to establish a secure connection with the API Gateway endpoint, enhancing the overall security of the system.

---

## AWS OpenSearch Fine-grained access control is disabled

**Prisma Cloud Policy ID:** 45987be9-259e-4940-ae03-351c68b8d3d8

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects AWS ElasticSearch/OpenSearch domains that do not have fine-grained access control enabled. Fine-grained access control allows you to manage access to specific domain actions based on user roles and permissions.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_opensearch_domain, aws_elasticsearch_domain
* *Arguments:* advanced_security_options.internal_user_database_enabled, advanced_security_options.enabled

To fix the issue, set the `fine_grained_access_control_enabled` argument to `true` in the `aws_elasticsearch_domain` resource.

Secure code example:

[source,go]
----
resource "aws_elasticsearch_domain" "example" {
  // other arguments
  advanced_security_options {
+   enabled                        = true
+   internal_user_database_enabled = true
  }
}
----

Enabling `internal_user_database_enabled` ensures that AWS ElasticSearch/OpenSearch domains have fine-grained access control enabled, providing more granular control over user roles and permissions.

---

## AWS API gateway request parameter is not validated

**Prisma Cloud Policy ID:** fccd881f-26d1-485d-a742-3602afe72035

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether the AWS API Gateway has request validation enabled. Request validation is crucial for ensuring that the input parameters of each request to the API Gateway are properly validated, which helps prevent security vulnerabilities such as injection attacks and data breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_api_gateway_method
* *Arguments:* request_validator_id

To fix this issue, add the request_validator_id argument to the aws_api_gateway_method resource in your Terraform code. This argument configures request validation settings for the API Gateway method. Make sure to specify the required input parameters and their validation requirements.

Secure code example:

[source,go]
----
resource "aws_api_gateway_method" "MyDemoMethod" {
  rest_api_id   = aws_api_gateway_rest_api.MyDemoAPI.id
  resource_id   = aws_api_gateway_resource.MyDemoResource.id
  http_method   = "GET"
  authorization = "NONE"
+ request_validator_id = example.id
}
----

The above code is secure based on the policy because it configures the request_validator_id argument in the aws_api_gateway_method resource.

---

## AWS CloudFront distribution is using insecure SSL protocols for HTTPS communication

**Prisma Cloud Policy ID:** 39df6f76-fc34-4660-97a1-fc967e3abe33

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects AWS CloudFront distributions that are not configured to use secure SSL protocols for HTTPS communication.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_cloudfront_distribution
* *Arguments:* origin.custom_origin_config.origin_ssl_protocols

[source,go]
----
resource "aws_cloudfront_distribution" "example" {
  # ... other configuration ...

  origin {
    domain_name = "my-origin.example.com"
    origin_id   = "myOriginID"

    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "https-only"
+      origin_ssl_protocols   = ["TLSv1", "TLSv1.1", "TLSv1.2"]

      # ... other configuration ...
    }
  }

  # ... other configuration ...
----

In the provided Terraform example, the aws_cloudfront_distribution resource is configured to exclude SSLv3 from the origin_ssl_protocols, adhering to the Checkov policy by specifying only secure TLS versions such as TLSv1, TLSv1.1, and TLSv1.2. To further enhance security, the viewer_certificate is set with a minimum protocol version of TLSv1.2_2019, aligning with best security practices and ensuring that both the origin communication and the viewer connection utilize secure SSL protocols. It is important to tailor additional Terraform configurations to your specific requirements and to always prefer the latest supported TLS versions for optimal security.

---

## AWS EMR cluster is not configured with security configuration

**Prisma Cloud Policy ID:** fdb20dde-b829-4385-b6b8-eb29f6379e8c

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects if an AWS EMR cluster is not configured with a security configuration. The security configuration of an EMR cluster determines things like encryption settings and security group rules. If such a configuration is not set, the cluster may be vulnerable to attacks or data breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_emr_cluster
* *Arguments:* security_configuration

To fix the issue, name a valid security configuration in the `security_configuration` argument of the `aws_emr_cluster` resource. 

Secure code example:

[source,go]
----
resource "aws_emr_cluster" "example" {
  ...
  security_configuration = aws_emr_security_configuration.example.name
  ...
}
----

The above code is secure because it names a valid security configuration for the AWS EMR cluster, reducing its vulnerability to attacks or data breaches.

---

## The AWS Managed IAMFullAccess IAM policy should not be used

**Prisma Cloud Policy ID:** be77aed1-710b-4659-824f-ae52ef592669

**Checkov ID:** 

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects situations where the AWS Managed IAMFullAccess IAM policy is being used. The IAMFullAccess policy grants full permissions to manage all aspects of IAM, which can be a security threat if not managed correctly.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_role_policy_attachment
* *Arguments:* policy_arn

To fix, it's recommended to replace IAMFullAccess with more granular, least privilege policies that limit scope of permissions. Remove policy_arn = "arn:aws:iam::aws:policy/IAMFullAccess" and replace it with the ARN of the least privilege policy.

Secure code example:

[source,go]
----
resource "aws_iam_role_policy_attachment" "example" {
  role       = "example"
  policy_arn = "arn:aws:iam::aws:policy/AnotherIAMPolicyWithLeastPrivilege"
}
----

In this fixed example, we attach a policy with least-privilege to the IAM role, effectively reducing the potential security risk associated with the FULLACCESS permissions.


---

## AWS Secret Manager Automatic Key Rotation is not enabled

**Prisma Cloud Policy ID:** fd6a6fc7-8c83-4b3c-b239-7fbdd42abc42

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether rotation is enabled for Secrets in AWS Secrets Manager. Enabling rotation for secrets helps reduce the risk of unauthorized access to the secrets.

### Fix - Buildtime
                
*Terraform*

* *Resource:* aws_secretsmanager_secret
* *Arguments:* aws_secretsmanager_secret_rotation


[source,go]
----
resource "aws_secretsmanager_secret" "example" {
  name       = "example-secret"
  # Other necessary configurations
}

+resource "aws_secretsmanager_secret_rotation" "example" {
+  secret_id           = aws_secretsmanager_secret.example.id
+  rotation_lambda_arn = aws_lambda_function.example.arn
+  rotation_rules {
+    automatically_after_days = 30
+  }
+  # Other necessary configurations
+}
----

In this Terraform example, an aws_secretsmanager_secret resource is declared to create a new secret in AWS Secrets Manager, and an aws_secretsmanager_secret_rotation resource is configured to enable automatic rotation for that secret. The aws_secretsmanager_secret_rotation resource references the secret by its ID and specifies a Lambda function ARN that will handle the rotation logic, with rotation rules stating how frequently the secret should be rotated (e.g., every 30 days). To satisfy the policy, the example assumes that the Lambda function and necessary IAM roles and policies are correctly set up to perform the rotation, which are essential components for enabling and executing automatic rotation.


---

## AWS Neptune cluster deletion protection is disabled

**Prisma Cloud Policy ID:** fd9b71b1-a601-4c6b-b6f2-a8290ece5680

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy ensures that AWS Neptune clusters have deletion protection enabled. Deletion Protection safeguards against accidental deletion of AWS resources, allowing for greater data protection and security.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_neptune_cluster
* *Arguments:* deletion_protection

To fix this issue, you need to set the 'deletion_protection' parameter to 'true' in the AWS Neptune cluster settings.

Secure code example:

[source,go]
----
resource "aws_neptune_cluster" "example" {
  cluster_identifier      = "example"
+ deletion_protection     = true
}
----

The above code is secure as it has deletion protection enabled, which prevents accidental removal of AWS resources. 



---

## AWS Elasticsearch domain has Dedicated master set to disabled

**Prisma Cloud Policy ID:** 5727a110-89e3-4f9f-befa-6ed9d2f474a1

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks if Elasticsearch/OpenSearch clusters are configured with a dedicated master node. Having a dedicated master node for Elasticsearch/OpenSearch clusters helps ensure that the clusterâ€™s state and health status is managed properly and prevents the cluster from becoming unstable in case of failures.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_opensearch_domain, aws_elasticsearch_domain
* *Arguments:* cluster_config.dedicated_master_enabled

To fix the issue, ensure the 'dedicated_master_enabled' configuration is set to 'true' inside the 'cluster_config' block of the Elasticsearch or OpenSearch domain resource.

Secure code example:

[source,go]
----
resource "aws_elasticsearch_domain" "example" {
  domain_name = "example"

  cluster_config {
    instance_count = 5
+   dedicated_master_enabled = true
    dedicated_master_type = "m3.medium.elasticsearch"
  }
}
----

The above code is secure as it enables a dedicated master node in the Elasticsearch/OpenSearch domain, which provides better control and stability over the cluster's state and health status.



---

## AWS RDS instance with copy tags to snapshots disabled

**Prisma Cloud Policy ID:** 1f524c07-3254-45a0-8ad7-03e29242c499

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy ensures that tags are copied when creating snapshots of an Amazon RDS database instance. Tags are metadata that you can assign to AWS resources. They enable you to categorize resources in different ways, for example, by purpose, owner, or environment. When tags are copied to snapshots, it provides continuity and orderliness in managing resources, especially when using cost allocation reports.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_db_instance
* *Arguments:* copy_tags_to_snapshot

The issue can be fixed by setting the `copy_tags_to_snapshot` attribute to true in the database instance resource block of the Terraform file. 

Secure code example:

[source,go]
----
resource "aws_db_instance" "mysql" {
  name                      = "mydb"
  engine                    = "mysql"
  instance_class            = "db.t3.micro"
  allocated_storage         = "20"
  tags                      = {Name = "mydb"}
+ copy_tags_to_snapshot     = true
}
----

With `copy_tags_to_snapshot` set as true, all the tags assigned to the database instance will be copied onto any automated or manual snapshots of the database when the snapshots are created. This enables easy resource management and efficient cost allocation tracking.


---

## An S3 bucket must have a lifecycle configuration

**Prisma Cloud Policy ID:** 1909f7a4-9e19-4606-a40a-1ec9937d14f2

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether an S3 bucket in AWS has a lifecycle configuration or not. A lifecycle configuration on an S3 bucket helps to manage objects so they can be automatically transitioned to other storage classes or expire after a certain period. This is crucial for cost effective data management and storage optimization.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_s3_bucket
* *Arguments:* lifecycle_rule

To fix the issue, it is needed to configure a lifecycle_rule under the respective S3 bucket in your terraform file specifying the id, status, prefix, transition, and expiration.

[source,go]
----
resource "aws_s3_bucket" "bucket" {
  bucket = "bucket"
  acl    = "privateâ€

  lifecycle_rule {
    id      = "expire"
    status  = "Enabled"
    prefix  = "logs/"
    transition {
      days          = 30
      storage_class = "STANDARD_IA"
    }
    expiration {
      days = 90
    }
  }
}
----

The above code defines a lifecycle configuration rule for the S3 bucket "bucket". The rule "expire" applies to objects with keys beginning with "logs/", transitions those objects to the STANDARD_IA storage class after 30 days, and then expires the objects 90 days after creation. This helps to reduce costs and ensure correct object lifecycle management.


---

## S3 buckets do not have event notifications enabled

**Prisma Cloud Policy ID:** b2539159-2b53-4482-bd48-3727f05e9481

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects if the S3 bucket event notifications are not enabled in AWS settings.

### Fix - Buildtime
                
*Terraform*
                
* *Resource:* aws_s3_bucket, aws_s3_bucket_notification
* *Arguments:* queue, lambda_function, topic

The issue can be fixed by enabling event notifications for the S3 bucket. You can do it by using the `aws_s3_bucket_notification` resource where you can specify the type of destination (Amazon SQS, Amazon SNS, or AWS Lambda) where you want Amazon S3 to publish the event.

Secure code example:

[source,go]
----
resource "aws_s3_bucket" "bucket" {
  bucket = "bucket"
}

resource "aws_sns_topic" "bucket_notifications" {
  name = "bucket-notifications"
}

resource "aws_s3_bucket_notification" "bucket_notification" {
  bucket = aws_s3_bucket.bucket.id

  topic {
    topic_arn     = aws_sns_topic.bucket_notifications.arn
    events        = ["s3:ObjectCreated:*"]
    filter_prefix = "logs/"
  }
}
----

The above code is secure as it enables event notifications for the S3 bucket and specifies Amazon SNS as the destination where Amazon S3 will publish the event.


---

## AWS Network Firewall is not configured with logging configuration

**Prisma Cloud Policy ID:** 126f8616-26bd-4601-bed7-0099342c8621

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects if the logging configuration is not defined for AWS Network Firewall. Logging is essential for monitoring and troubleshooting. If logging is not enabled, troubleshooting and security investigations will be hindered.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_networkfirewall_firewall_policy, aws_networkfirewall_logging_configuration
* *Arguments:* firewall_policy_arn


[source,go]
----
provider "aws" {
  region = "us-east-1"
}

resource "aws_networkfirewall_firewall" "example_firewall" {
  name = "example-firewall"

  firewall_policy_arn = aws_networkfirewall_firewall_policy.example_policy.arn
  vpc_id              = "vpc-12345678"
  subnet_mapping {
    subnet_id = "subnet-12345678"
  }

  // Other necessary firewall configurations
}

resource "aws_networkfirewall_firewall_policy" "example_policy" {
  // Define your firewall policy configuration
}

resource "aws_networkfirewall_logging_configuration" "example_logging" {
  firewall_arn = aws_networkfirewall_firewall.example_firewall.arn
  logging_configuration {
    log_destination_config {
      log_destination_type = "S3"
      log_destination = {
        bucketName = "your-logging-bucket"
      }
      log_type = "ALERT"
    }
    // You can define additional logging configuration if needed
  }
}

# Make sure to define the S3 bucket and any necessary permissions as well.

----

This Terraform configuration ensures that the AWS Network Firewall logs are being captured and stored.


---

## A Policy is not Defined for KMS Key

**Prisma Cloud Policy ID:** 23a308a5-49b3-4cb6-aab9-ef6b5e8b866f

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

This policy is designed to detect situations where the KMS key policy is undefined within your AWS environment. KMS keys are essential for data encryption and it's crucial to monitor and manage the policies that define their use to ensure data security is maintained.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_kms_key
* *Arguments:* policy

The policy argument should be specified to define the KMS key policy. 

Secure code example:

[source,hcl]
----
resource "aws_kms_key" "example" {
  description = "KMS key for example"
  policy      = <<POLICY
  {
    "Version": "2012-10-17",
    "Id": "default",
    "Statement": [
      {
        "Sid": "DefaultAllow",
        "Effect": "Allow",
        "Principal": {
          "AWS": "arn:aws:iam::123456789012:root"
        },
        "Action": "kms:*",
        "Resource": "*"
      }
    ]
  }
POLICY
}
----

The above code is secure because it defines a valid key policy for the KMS key, ensuring that access and usage are managed according to the organization's requirements.



---

## AWS SageMaker notebook instance IAM policy is overly permissive

**Prisma Cloud Policy ID:** 7e7337ea-9656-4078-875b-4fafed35b77d

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

This policy checks whether IAM policies for SageMaker Notebook Instances are overly permissive. Overly permissive IAM policies can grant unauthorized access, potentially leading to data breaches or loss. This includes unauthorized users modifying configurations or deleting resources. This policy enforces least privilege, ensuring users only have necessary permissions for their tasks, strengthening your security posture.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sagemaker_notebook_instance, aws_iam_role
* *Arguments:* policy

Ensure the IAM role attached to the SageMaker notebook does not have an Allow statement with Action = "*".

[source,go]
----
resource "aws_iam_role" "example_role_restricted" {
  name = "example_role_restricted"
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
-        Action = "*"
+        Action = "s3:ListBucket"
        Resource = "arn:aws:s3:::example-bucket"
      }
    ]
  })
  assume_role_policy = ""
}

resource "aws_sagemaker_notebook_instance" "example" {
  ...
  role_arn = aws_iam_role.example_role_restricted.arn
}
----

*CloudFormation*

* *Resource:* AWS::SageMaker::NotebookInstance, AWS::IAM::Role
* *Arguments:* AssumeRolePolicyDocument

Ensure the IAM role attached to the SageMaker notebook does not have an Allow statement with Action = "*" in your CloudFormation template.

[source,yaml]
----
Resources:
  Example:
    Type: AWS::SageMaker::NotebookInstance
    Properties:
      ...
      RoleArn: !GetAtt ExampleRole.Arn

  ExampleRole:
    Type: AWS::IAM::Role
    Properties:
      AssumeRolePolicyDocument:
        Version: '2012-10-17'
        Statement:
          - Effect: Allow
            Principal:
              Service: sagemaker.amazonaws.com
-            Action: *
+            Action: sts:AssumeRole
----



---

## AWS RDS database instance not configured with encryption in transit

**Prisma Cloud Policy ID:** a95b30ca-281f-4ff9-b7c4-1f5543086f7c

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,Terraform Plan, CloudFormation

### Description

This policy detects whether an Amazon RDS database instance is not configured to use data-in-transit encryption, potentially exposing sensitive data to unauthorized access through unencrypted data transmission between the database and other services or clients. A lack of encryption in transit increases the risk of data interception and unauthorized access, leading to potential data breaches. Implementing encryption in transit is crucial for maintaining data integrity and confidentiality in cloud environments."

### Fix - Buildtime

Configure the following database types to enforce secure connections by configuring the relevant Terraform settings.

* Postgres and SQLserver: rds.force_ssl set to 1
* MariaDB and MySQL: require_secure_transport set to 1
* DB2: db2comm set to SSL

*Terraform*

* *Resource:* aws_db_instance, aws_db_parameter_group
* *Arguments:* parameter



This example shows how to configure an Amazon RDS instance to enforce encryption in transit.

[source,go]
----
resource "aws_db_instance" "example" {
  # ... other configurations ...

  # Ensure the RDS instance is configured with encryption in transit
  parameter {
    name  = "rds.force_ssl"
    value = "1"
  }
}
----

*CloudFormation*

* *Resource:* AWS::RDS::DBInstance, AWS::RDS::DBParameterGroup
* *Arguments:* Parameters


This example shows how to configure SSL enforcement for a DB2 instance using an AWS RDS DBParameterGroup in a CloudFormation template.

[source,yaml]
----
Resources:
  DB2PassParam:
    Type: "AWS::RDS::DBParameterGroup"
    Properties:
      Description: "My DB2 parameter group"
      Family: "1db2-ae1"
      Parameters:
        db2comm: "SSL"
----



---

## AWS API Gateway method lacking authorization or API keys

**Prisma Cloud Policy ID:** 508ce0ec-a6ba-4e34-a721-e9633b10296a

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

This policy detects whether an API Gateway method is missing authorization or an API key. It is crucial to implement these security measures to ensure that only authenticated and authorized users can access the API. Without such controls, APIs could be exposed to unauthorized access and potential misuse, leading to data breaches, unauthorized data modifications, and other security vulnerabilities. Proper authorization mechanisms and API keys help safeguard sensitive information and maintain the integrity of the API.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_api_gateway_method, aws_api_gateway_rest_api
* *Arguments:* authorization, api_key_required

In this example, the Terraform configuration defines an API Gateway method and configures it for secure access using AWS IAM authentication and an API key.


[source,go]
----
resource "aws_api_gateway_method" "example" {
  ...

  # Ensure that authorization is set
  authorization = "AWS_IAM"
  
  # Optionally, you can also indicate that an API key is required
  api_key_required = true
}
----


---

## AWS ACM Certificate with wildcard domain name

**Prisma Cloud Policy ID:** 4f729fe3-3c9d-4255-81da-ae2f6fe0c34b

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform, Terraform Plan, CloudFormation

### Description

This policy detects whether an AWS ACM (AWS Certificate Manager) certificate's domain name contains wildcard entries. Wildcards in domain names (for example, *.example.com) can be problematic because they allow the certificate to secure every subdomain under a given domain. While convenient, this poses a significant security risk; if any subdomain gets compromised, the same certificate could potentially be exploited to conduct attacks across all other subdomains. Avoiding wildcard certificates adds a layer of security by ensuring that each subdomain has its own distinct certificate, thereby isolating risks.

### Fix - Buildtime

Specify individual subdomains in the Subject Alternative Names attribute instead of using a wildcard domain (for example, `*.example.com`). List subdomains such as `blog.example.com` and `api.example.com`.

*Terraform*

* *Resource:* aws_acm_certificate
* *Arguments:* subject_alternative_names

This example shows how to configure an AWS ACM certificate by specifying individual subdomains in the `subject_alternative_names` attribute rather than using a wildcard domain.

[source,go]
----
resource "aws_acm_certificate" "example" {
  ...

  subject_alternative_names = [
-    "*.example.com",
    "blog.example.com",
    "api.example.com"
  ]
}
----


*CloudFormation*

* *Resource:* AWS::CertificateManager::Certificate
* *Arguments:* SubjectAlternativeNames

In this example, an AWS ACM certificate is configured with specific subdomains listed in the SubjectAlternativeNames attribute, rather than using a wildcard domain.

[source,yaml]
----
  ExamplePass2Certificate:
    Type: "AWS::CertificateManager::Certificate"
    Properties:
      DomainName: "example.com"
      ValidationMethod: "DNS"
      SubjectAlternativeNames:
-        - "*.example.com"
        - "blog.example.com"
        - "api.example.com"
----



---

## AWS CloudFront origin protocol policy does not enforce HTTPS-only

**Prisma Cloud Policy ID:** 366ac171-3066-46d3-a32f-df80b0a9fe56

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform, Terraform Plan, CloudFormation

### Description

This policy detects whether the AWS CloudFront distribution is configured to use HTTPS as the only allowed protocol for communication between CloudFront and its origin. Enforcing HTTPS-only ensures that data transmitted over the network is encrypted. Using HTTPS helps protect sensitive information, maintain data integrity, and secure communication channels. If this configuration is not enforced, data could be sent using unencrypted HTTP, which is vulnerable to interception and eavesdropping by malicious actors.

### Fix - Buildtime

Ensure that the origin protocol policy in your AWS CloudFront distribution is set to enforce HTTPS-only.

*Terraform*

* *Resource:* aws_cloudfront_distribution
* *Arguments:* origin

In this example, an AWS CloudFront distribution is configured to enforce HTTPS-only communication between CloudFront and the origin by setting the `origin_protocol_policy` attribute to `https-only` in the custom_origin_config block.


[source,go]
----
resource "aws_cloudfront_distribution" "example" {
  ...

  origin {
    ...

    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "https-only"
    }
  }
}
----


*CloudFormation*

* *Resource:* AWS::CloudFront::Distribution
* *Arguments:* DistributionConfig.Origins.CustomOriginConfig.OriginProtocolPolicy

In this example, the origin protocol policy in your AWS CloudFront distribution enforces HTTPS-only communication by configuring the `OriginProtocolPolicy` attribute to `https-only`.

[source,yaml]
----
 ExamplePassHttpsOnlyDistribution:
    Type: "AWS::CloudFront::Distribution"
    Properties:
      DistributionConfig:
        Enabled: true
        Origins:
          - DomainName: "example.data.mediastore.amazonaws.com"  # contains important domain name
            Id: "custom-origin-example"
            CustomOriginConfig:
              OriginProtocolPolicy: "https-only"  # HTTPS only
              ...
----


---

## AWS SQS queue encryption using default KMS key instead of CMK

**Prisma Cloud Policy ID:** 45f307ff-288c-4f87-92ec-bee6d0318b27

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether AWS Simple Queue Service (SQS) queues are encrypted with default AWS-managed keys instead of customer-managed keys (CMKs). 

Using a customer-managed key (CMK) is recommended over default AWS-managed keys as CMKs provide enhanced security and greater control. With CMKs, users can define key policies, manage usage permissions, and monitor access controls and key rotations. By ensuring SQS queues use CMKs, organizations can enforce stricter access control and auditing, improving the security of data stored in and transmitted through SQS. In contrast, relying on AWS-managed keys shifts these controls to AWS, potentially broadening access and reducing user oversight.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sqs_queue
* *Arguments:* kms_master_key_id

Specify the `kms_master_key_id` attribute in your `aws_sqs_queue` resource to ensure AWS SQS uses a Customer Managed Key (CMK) for AWS SQS encryption instead of the default AWS-managed keys. Provide the ARN of the CMK you intend to use for encryption in this attribute.

This example shows how to modify an SQS queue resource in Terraform to use a CMK for encryption.


[source,go]
----
resource "aws_sqs_queue" "example" {
   ...
+  kms_master_key_id = aws_kms_key.example.arn
   ...
}
----


---

## AWS Load Balancers do not use strong ciphers

**Prisma Cloud Policy ID:** 

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The policy is checking whether AWS Load Balancers are configured to use strong encryption ciphers for secure communication. Using weak or outdated encryption ciphers can expose data to interception or manipulation during transmission, making it easier for attackers to exploit vulnerabilities and compromise sensitive information. By ensuring that only strong ciphers are used, organizations can enhance the security of their network traffic, protect customer data, and comply with industry security standards and regulations.

### Fix - Buildtime

*Terraform*

To ensure that AWS Load Balancers use strong ciphers, configure the `ssl_policy` argument. Select a pre-defined policy that enforces the use of strong encryption methods.

[source,go]
----
resource "aws_lb" "example" {
   ...
+   ssl_policy = "ELBSecurityPolicy-TLS-1-2-2017-01"
   ...
}
----



---

## AWS Lambda function URL having overly permissive cross-origin resource sharing permissions

**Prisma Cloud Policy ID:** 7bf83882-02ad-4f79-803c-ed4588e166cd

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

AWS Lambda functions with overly permissive CORS configurations expose sensitive data and functionality to unauthorized access. Improperly configured CORS settings, specifically using wildcard characters in 'allowOrigins', enable any origin to invoke the function.

Lambda functions act as crucial components in serverless architectures. Misconfiguration of CORS settings allows malicious actors to send unauthorized requests, potentially leading to data breaches, denial-of-service attacks, or exploitation of the function's logic via cross-site scripting. This undermines the security of your application and its associated data.

The impact of this misconfiguration is significant, potentially resulting in unauthorized data access, application logic manipulation, and service disruption. Restricting CORS configuration to specific origins and HTTP methods ensures that only legitimate clients can interact with the Lambda function, mitigating these risks.

To remediate, configure Lambda function CORS settings to explicitly list allowed origins ('allowOrigins') and HTTP methods ('allowMethods'). Avoid using wildcard characters. Regularly review and update these settings as your application's access needs change. Employ least privilege principles in configuring your Lambda function's access control.

### Fix - Buildtime

*Terraform*

To ensure that no open CORS policy is applied to your S3 buckets, configure the `cors_rule`. Set appropriate allowed origins, allowed methods, and other parameters to restrict access as necessary.

[source,go]
----
resource "aws_lambda_function" "example" {
  ...
}

resource "aws_lambda_function_url" "example" {
  function_name = aws_lambda_function.invalid_lambda_function.example
  cors {
-    allow_origins = ["*"]
-    allow_methods = ["*"]
+    allow_origins = ["https://example.com"]
+    allow_methods = ["GET", "POST"]
  }
  authorization_type = "AWS_IAM"
}
----

*CloudFormation*

To ensure that no open CORS policy is applied to your S3 buckets, configure the `cors_rule`. Set appropriate allowed origins, allowed methods, and other parameters to restrict access as necessary.

[source,yaml]
----
  Example:
    Type: AWS::Lambda::Function
    Properties:
      ...

  Example:
    Type: AWS::Lambda::Url
    Properties:
      FunctionName: !Ref Example
      Cors:
        AllowOrigins:
-          - "*"
+          - https://example.com
        AllowMethods:
-          - "*"
+          - GET
      ServiceToken: "arn:aws:lambda:us-west-2:123456789012:function:dummy-token"
----


---

## Comprehend Entity Recognizer's model is not encrypted by KMS using a customer managed Key (CMK)

**Prisma Cloud Policy ID:** 0fbde6f9-78ad-41c7-8be7-9bc589c66320

**Checkov ID:** CKV_AWS_267

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is assessing whether the Amazon Comprehend Entity Recognizer's model is encrypted using a Key Management Service (KMS) with a Customer Managed Key (CMK). An unencrypted model may be exposed to certain threats such as unauthorized access or potential data breaches. By using a KMS with a CMK, users have more control and oversight over who can use or manage their keys, enabling a higher level of data protection. Therefore, failing to use CMKs in this context could lead to vulnerabilities in data security and compliance risks.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_comprehend_entity_recognizer
* *Arguments:* model_kms_key_id

To fix this issue, you need to configure the AWS Comprehend Entity Recognizer model with a KMS key. The KMS key must be a customer managed key, not the default AWS key. Specify the key ARN in the `model_kms_key_id` field in the resource block for the Comprehend Entity Recognizer.

[source,go]
----
resource "aws_kms_key" "key" {
  description             = "Customer Managed Key for Comprehend Entity Recognizer"
  deletion_window_in_days = 10
}

resource "aws_comprehend_entity_recognizer" "entity_recognizer" {
    name = "test-entity-recognizer"
    data_access_role_arn = aws_iam_role.role.arn
    input_data_config {
        data_format = "ONE_DOC_PER_LINE"
        entity_types {
            type = "TEST_ENTITY_TYPE"
        }
        s3_uri = aws_s3_bucket_object.test.bucket
    }
    model_kms_key_id = aws_kms_key.key.arn
}
----
The code above creates a new Customer Managed Key (CMK) and uses it to secure the Comprehend data. The `model_kms_key_id` field specifies the ARN of the KMS key that is used to encrypt the Comprehend Entity Recognizer model. This ensures that your data is encrypted with a key that you manage, providing an additional level of control over data encryption and decryption. This provides better security compared to using the default AWS-managed key.



---

## Comprehend Entity Recognizer's volume is not encrypted by KMS using a customer managed Key (CMK)

**Prisma Cloud Policy ID:** 6b4b54a6-fdf4-45fe-900b-eef13fee6304

**Checkov ID:** CKV_AWS_268

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks for encryption settings in AWS (Amazon Web Services) cloud infrastructure. In particular, it focuses on verifying if Elastic File System (EFS) data at rest is protected through encryption. 

Encryption is vital for data security because it converts data into a format that can't be read without a decryption key. Failures to encrypt data at rest can lead to data breaches and unauthorized access, which may violate data privacy laws and regulations, and potentially harm the business' reputation and customer trust. Thus, it is crucial to maintain appropriate encryption measures.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_comprehend_entity_recognizer
* *Arguments:* volume_kms_key_id

Ensure you configure the `volume_kms_key_id` attribute within the `aws_comprehend_entity_recognizer` resource block. This ID should point to the Amazon Resource Name (ARN) of the KMS Key that will be used to encrypt your log group.

[source,go]
----
resource "aws_comprehend_entity_recognizer" "example" {
  name = "example"
  ...
  volume_kms_key_id = "arn:aws:kms:us-east-1:123456789012:key/abcd1234-a123-456a-a12b-a123b4cd56ef"
}
----



---

## Connect Instance Kinesis Video Stream Storage Config is not using CMK for encryption

**Prisma Cloud Policy ID:** e435fe0d-9592-4fd5-a4a7-11148c55f2d5

**Checkov ID:** CKV_AWS_269

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy pertains to Amazon Connect instances leveraging Kinesis Video Stream Storage and checks if the Customer Master Key (CMK) is used for encryption. If the CMK is not utilized, the security of the stored video streams can be compromised. CMK allows for stringent access control and monitoring, providing an additional layer of security. Without it, unauthorized individuals can gain access to the video streams, raising potential confidentiality and privacy issues.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_connect_instance_storage_config
* *Arguments:* storage_config.kinesis_video_stream_config.encryption_config.key_id

To fix the issue, you should make sure that the AWS Connect Instance Kinesis Video Stream Storage is configured to use a CMK (Customer Master Key) for encryption.

[source,go]
----
resource "aws_connect_instance_storage_config" "pass" {
  instance_id   = aws_connect_instance.pass.id
  resource_type = "MEDIA_STREAMS"

  storage_config {
    kinesis_video_stream_config {
      prefix                 = "pass"
      retention_period_hours = 3

      encryption_config {
        encryption_type = "KMS"
+       key_id          = aws_kms_key.test.arn
      }
    }
    storage_type = "KINESIS_VIDEO_STREAM"
  }
}
----


---

## The Connect Instance S3 Storage Configuration utilizes Customer Managed Key.

**Prisma Cloud Policy ID:** cf6967e2-c450-4d5a-aa84-86d68ca68930

**Checkov ID:** CKV_AWS_270

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether an Amazon Connect instance uses a Customer Master Key (CMK) for its S3 storage configuration. It underscores the importance of encrypting data at rest to prevent unauthorized access to sensitive information. The use of a CMK allows more granular control over the cryptographic keys, including the ability to create, rotate, disable, and define access permissions and usage. Thus, it significantly enhances the data security posture. If the policy check fails, it indicates that the Amazon Connect instance's S3 storage is either not encrypted or using default encryption, which presents a potential security risk.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_connect_instance_storage_config
* *Arguments:* storage_config.s3_config.encryption_config.key_id

You should configure the 'key_id' service to use AWS Key Management Service (AWS KMS), this will allow control over who can use the master key and decrypt messages. 

[source, go]
----
resource "aws_connect_instance_storage_config" "pass" {
  instance_id   = aws_connect_instance.pass.id
  resource_type = "CHAT_TRANSCRIPTS"

  storage_config {
    s3_config {
      bucket_name   = aws_s3_bucket.pass.id
      bucket_prefix = "pass"

      encryption_config {
        encryption_type = "KMS"
+       key_id          = aws_kms_key.example.arn
      }
    }
    storage_type = "S3"
  }
}
----



---

## DynamoDB table replica does not use CMK KMS encryption

**Prisma Cloud Policy ID:** 406c6932-46e8-49fc-90c3-69026ea857e9

**Checkov ID:** CKV_AWS_271

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is ensuring that the replica of a DynamoDB table is encrypted using a Customer Managed Key (CMK) under Key Management Service (KMS). It's crucial since it affirms that a user has direct control over the cryptographic keys used for encryption, which gives them granular control over who can use the keys and for what. If the unique keys are not managed by the user, it can lead to unauthorized access or breaches, posing significant security risks.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_dynamodb_table_replica
* *Arguments:* kms_key_arn

To fix this issue, you should ensure that DynamoDB global tables use a Customer Managed Key (CMK) for encryption rather than the default Amazon Managed Key. This can be done by specifying the `aws_kms_key_id` property.

[source,hcl]
----
resource "aws_dynamodb_table_replica" "pass" {
  provider         = "aws.alt"
  global_table_arn = aws_dynamodb_table.pass.arn
  kms_key_arn = aws_kms_key.test.arn

  tags = {
    Name = "taggy"
  }
}
----



---

## AWS Lambda function is not configured to validate code-signing

**Prisma Cloud Policy ID:** b4e32eaa-9cf9-4fa1-9d34-ecf08b711b19

**Checkov ID:** CKV_AWS_272

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy ensures that an AWS Lambda function has been properly configured to validate code-signing. If not correctly set up, it could mean that your AWS Lambda function is running code that has not been authenticated. This lack of validation raises a significant security concern, as your service could be running code that has been tampered with or injected with malicious code. This could lead to unauthorized access, data leaks, or compromise of the service. Therefore, it is vital to check and ensure that Lambda functions are enforced to validate code-signing for security.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_lambda_function
* *Arguments:* code_signing_config_arn

To address the issue, you need to enable the code-signing configuration for your AWS Lambda function. Code-signing adds an extra layer of security to your application by ensuring that the deployed code is not tampered with.

Example:

[source,go]
----
resource "aws_lambda_function" "example" {
  function_name = "example"
  s3_bucket     = aws_signer_signing_job.job.signed_object[0].s3[0].bucket
  s3_key        = aws_signer_signing_job.this.signed_object[0].s3[0].key
  handler       = "exports.test"
  runtime       = "nodejs12.x"

+ code_signing_config_arn = aws_lambda_code_signing_config.example.arn
}

resource "aws_lambda_code_signing_config" "example" {
  allowed_publishers {
    signing_profile_version_arns = [aws_signer_signing_profile.example.version_arn]
  }

  policies {
    untrusted_artifact_on_deployment = "Enforce"
  }
}
----

In the above code, `aws_lambda_function` is configured with the `code_signing_config_arn` attribute.


---

## Access is not controlled through Single Sign-On (SSO)

**Prisma Cloud Policy ID:** a9550a9c-9a97-44e4-8358-0c90759621b4

**Checkov ID:** CKV_AWS_273

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is designed to ensure that access to AWS resources is managed through Single Sign-On (SSO) instead of directly created AWS IAM users. Relying on IAM for user management can lead to various risks such as weak password policies or inadequate re-certification policies, which can potentially expose your AWS environment to security breaches. On the contrary, managing access through SSO allows for more consistent application of security policies across all users and reduces the chance of unauthorized access.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_user


[source, go]
----
resource "aws_iam_user" "bad" {
  name = "example"
  path = "/system/"

  tags = {
    tag-key = "tag-value"
  }
}
----



---

## AWS AdministratorAccess policy is used by IAM roles, users, or groups

**Prisma Cloud Policy ID:** 371f33a3-412b-4a21-b53e-030b4b49cbc2

**Checkov ID:** CKV_AWS_274

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking for any IAM roles, users, and groups that are using the AWS AdministratorAccess policy. This is a security best-practice policy to avoid granting excessive permissions to users, roles, or groups. The AWS AdministratorAccess policy provides full access to all AWS resources, which could lead to misuse or abuse either knowingly or unknowlingly. In certain cases, it could increase the risk of data breaches or security compromises. Therefore, it's advised to have granular control over user permissions and grant only the necessary rights to fulfill tasks, adhering to the principle of least privilege.

### Fix - Buildtime

*Terraform*

* *Resource:* "aws_iam_role", "aws_iam_policy_attachment", "aws_iam_role_policy_attachment" "aws_iam_user_policy_attachment", "aws_iam_group_policy_attachment", "aws_ssoadmin_managed_policy_attachment"
* *Arguments:* managed_policy_arns, policy_arn, managed_policy_arn

To fix this issue, provide specific, least privilege IAM policies to your IAM roles, users, and groups instead of using the `AdministratorAccess` policy. You can do this by defining an IAM policy and attaching it to the necessary resources.



---

## IAM policy uses the AWS AdministratorAccess policy

**Prisma Cloud Policy ID:** 8c9d1fe8-a2ff-403c-9887-f344a13b92ca

**Checkov ID:** CKV_AWS_275

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is designed to monitor for any use of the AWS AdministratorAccess policy within your infrastructure. The AdministratorAccess policy in Amazon Web Services (AWS) provides complete, unrestricted access to all resources in an AWS account. It's a built-in managed policy that attaches to an identity (user, group of users, or role) to determine what actions the identity can and cannot perform.

Granting AdministratorAccess policy is generally a bad practice for security reasons. It can lead to a variety of security risks, including misconfigurations or compromise leading to unauthorized access or data breaches. By overprovisioning permissions, it increases the potential attack surface for malicious users. 

The principle of least privilege (POLP), an important computer security concept, advises that every module must be able to access only the information and resources that are necessary for its legitimate purpose. In other words, users should have the minimum levels of access necessary to complete their job functions. 

It is always advisable to assign granular permissions, creating custom policies with specific access permissions rather than using AWS AdministratorAccess policy. This way, it significantly reduces the risk of accidental exposure or illicit activities.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_policy
* *Arguments:* name

To fix this issue, define least privilege access as per the necessity of the role or user. Instead of using the `AdministratorAccess` policy, use a more restricted managed policy or create a custom policy that only gives the permissions necessary for required tasks.




---

## Data Trace is not enabled in the API Gateway Method Settings

**Prisma Cloud Policy ID:** 1fcb5470-a851-496d-b615-98877fcec4c4

**Checkov ID:** CKV_AWS_276

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy verifies that Data Trace is not enabled in the settings for API Gateway Methods on AWS. If Data Trace is enabled, it could pose a security risk as it allows verbose logging of all data between the client and server. This includes potentially sensitive information like API keys and personal data. Enabling Data Trace can also incur unnecessary costs and hamper performance due to increased logging activities, making it desirable to keep it off.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_api_gateway_method_settings
* *Arguments:* settings.data_trace_enabled

To fix this issue, you need to ensure that 'dataTraceEnabled' is set to false in your AWS API Gateway Method Settings. The dataTraceEnabled field provides detailed information about request or response HTTP headers, status codes, and timings which can be very information-intensive. Therefore, it's recommended to disable it so as to not overload your system with too much data.

[source,go]
----
resource "aws_api_gateway_method_settings" "example" {
  rest_api_id = aws_api_gateway_rest_api.example.id
  stage_name  = aws_api_gateway_deployment.example.stage_name
  method_path = "*/*"
  
  settings {
    metrics_enabled = false
    logging_level   = "OFF"
    data_trace_enabled = false
  }
}
----

The above code is considered secure because it explicitly sets 'dataTraceEnabled' to false in AWS API Gateway Method Settings. This ensures that no extensive, potentially overwhelming, data is traced and logged.



---

## MemoryDB snapshot is not encrypted by KMS using a customer managed Key (CMK)

**Prisma Cloud Policy ID:** 1ebbda07-b7a0-4130-a1ae-b38f764930d4

**Checkov ID:** CKV_AWS_278

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking if MemoryDB snapshots are encrypted by KMS using a Customer Managed Key (CMK). MemoryDB snapshots store data from your in-memory databases, which may contain sensitive information. If not encrypted, the data in the snapshots can become vulnerable to unauthorized access or breaches. The AWS Key Management Service (KMS) provides a way to encrypt this data, and specifically, it should use a Customer Managed Key (CMK) which gives users more flexibility and control over their data encryption.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_memorydb_snapshot
* *Arguments:* kms_key_arn

To fix this issue, you need to ensure that MemoryDB snapshots are encrypted using a KMS customer managed key. Here's how you can modify your Terraform code:

[source,go]
----
resource "aws_memorydb_snapshot" "pass" {
  cluster_name = "sato"
  name                     = "pike"
+ kms_key_arn              = aws_kms_key.example.arn
}
----



---

## Neptune snapshot is not securely encrypted

**Prisma Cloud Policy ID:** d7e4115f-f986-4775-be32-2646b4c72575

**Checkov ID:** CKV_AWS_279

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that snapshots of Neptune, Amazon's managed graph database service, are securely encrypted. Having encryption activated, particularly for sensitive data, is critical for security reasons and confidentiality. Without encryption, your database snapshots could be vulnerable to unauthorized access or potential attacks, which might lead to data leaks or breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_neptune_cluster_snapshot
* *Arguments:* storage_encrypted

To fix this issue, you need to ensure that your Neptune snapshot is encrypted. The `aws_db_cluster_snapshot` resource in your Terraform configuration needs to have the `storage_encrypted` argument set to `true`. 

[source,hcl]
----
resource "aws_neptune_cluster" "default" {
  cluster_identifier  = "neptune-cluster-demo"
  engine              = "neptune"
  ...
  storage_encrypted = true
}

resource "aws_neptune_cluster_snapshot" "snapshot" {
  cluster_identifier          = aws_neptune_cluster.default.id
  db_cluster_snapshot_identifier = "neptune-cluster-snapshot"
}
----

By setting the `storage_encrypted` argument to `true`, you're ensuring that your Neptune snapshot is encrypted at rest using Amazon's Key Management Service (KMS). This means that the snapshot and any data associated with it cannot be accessed unless the appropriate key is provided, protecting it from unauthorized use or exposure.



---

## Neptune snapshot is encrypted by KMS using a customer managed Key (CMK)

**Prisma Cloud Policy ID:** e3156909-bfa2-4972-9e75-cfa27c667abb

**Checkov ID:** CKV_AWS_280

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Neptune snapshots are encrypted using a Customer Managed Key (CMK). This is important because Neptune snapshots can contain sensitive data, and encryption helps protect this data from unauthorized access. Specifically, using a Customer Managed Key gives you full control and autonomy over the key management, including its rotation, enabling auditing, and defining the permissions who can use this key. Unencrypted snapshots, or snapshots encrypted with less secure options, can compromise data security, potentially leading to data breaches. Hence, not adhering to this policy can pose significant data security risks.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_neptune_cluster_snapshot
* *Arguments:* kms_key_id

To fix this issue, you need to ensure that Neptune snapshots are encrypted using a KMS CMK. Use the `kms_key_id` argument in the `aws_neptune_cluster_snapshot` resource to specify the CMK.

[source,go]
----
resource "aws_kms_key" "key" {
  description             = "Key for encrypting Neptune snapshots"
  deletion_window_in_days = 7
}

resource "aws_neptune_cluster_snapshot" "snapshot" {
  cluster_identifier = aws_neptune_cluster.default.id
  snapshot_identifier = "neptune-snapshot-${aws_neptune_cluster.default.id}"
  kms_key_id = aws_kms_key.key.arn  //specify the CMK here
}
----

This code is secure because it ensures that Neptune snapshots are encrypted with the specified AWS Key Management Service (KMS) customer managed key (CMK). Encryption of sensitive data at rest adds another layer of security and makes it harder for unauthorized individuals to access your data.



---

## RedShift snapshot copy is not encrypted by KMS using a customer managed Key (CMK).

**Prisma Cloud Policy ID:** 299ed98f-120c-428f-a905-65bd129fdc35

**Checkov ID:** CKV_AWS_281

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that RedShift snapshot copies are encrypted using a Key Management Service (KMS), specifically through a Customer Managed Key (CMK). Non-encrypted or poorly encrypted RedShift snapshot data might expose sensitive information that can lead to data breaches or non-compliance with legal and regulatory mandates. Thus, it's crucial to enforce robust encryption using a Customer Managed Key (CMK) for enhanced security.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_redshift_snapshot_copy_grant
* *Arguments:* kms_key_id

To resolve this issue, you should add the 'KMS Key Id' argument (`kms_key_id`) to your `aws_redshift_snapshot_copy_grant` resources and point it to an existing KMS Key. This will ensure that your RedShift snapshot copies are encrypted with a KMS key that is managed by you. For instance:

[source,go]
----
resource "aws_redshift_snapshot_copy_grant" "pass" {
  snapshot_copy_grant_name = "my-grant"
+ kms_key_id               = aws_kms_key.test.arn
}
----

In this code, the 'aws_redshift_cluster' resource includes 'kms_key_id', which is set to the ARN of 'aws_kms_key.mykey'. This means that this KMS key is now used to encrypt snapshot copies of the RedShift cluster. 


---

## Redshift Serverless namespace is not encrypted by KMS using a customer managed key (CMK)

**Prisma Cloud Policy ID:** c1962537-be4f-4d56-adc8-25a72869c1f4

**Checkov ID:** CKV_AWS_282

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that a Redshift Serverless namespace in AWS is encrypted using a customer managed key (CMK) provided by Key Management Service (KMS). This is crucial because encryption adds an additional layer of security to protect data. A customer-managed key offers more flexibility and control over the cryptographic keys, including the ability to implement key rotation, disable, or delete a key. If Redshift Serverless namespaces are not encrypted by a CMK, it implies that default AWS managed keys are being used or data is not encrypted, which can increase the risk of unauthorized data access or breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_redshiftserverless_namespace
* *Arguments:* kms_key_id

To fix this issue, you need to ensure that your Redshift Serverless namespace is using encryption by a customer-managed key.

[source,go]
----
resource "aws_redshiftserverless_namespace" "pass" {
  namespace_name = "test-pass-namespace"
+ kms_key_id = aws_kms_key.example.arn
}
----



---

## IAM Policy Document Allows All or Any AWS Principal Permissions to Resources

**Prisma Cloud Policy ID:** 03ced766-24f6-42c5-a1b2-5da797b74faf

**Checkov ID:** CKV_AWS_283

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that no Identity and Access Management (IAM) policy documents are allowing "ALL" or any AWS principal permissions to the resource. This is potentially harmful because it signifies that there are overly permissive policies in place. If all AWS principals have permission, it means any entity in AWS can potentially access or modify the resource, which can lead to unintended access, data leaks, or security breaches. Any security best practices recommend least privilege approach - the permission should only be given to the required and authorized entities.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_policy_document
* *Arguments:* statement

To fix this issue, you need to specify the principals in your IAM policy, instead of using wildcard "*". Additionally, regulate the actions that can be performed by each principal, instead of allowing all actions.

[source,go]
----
resource "aws_iam_policy" "example" {
  name        = "example_policy"
  path        = "/"
  description = "An example policy"

  policy = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Action": [
        "s3:ListBucket"
      ],
      "Effect": "Allow",
      "Resource": "arn:aws:s3:::example_bucket",
      "Principal": {
        "AWS": [
          "arn:aws:iam::ACCOUNT_ID:root"
        ]
      }
    }
  ]
}
EOF
}
----

The above code is secure because it illustrates best practices for IAM policy creation. Rather than using a wildcard "*", which would allow all principals to access the policy, specific principals are listed. Furthermore, the permitted actions are listed, rather than allowing all actions.



---

## State machine does not have X-ray tracing enabled

**Prisma Cloud Policy ID:** 116667a3-152d-405a-8560-77d50c784109

**Checkov ID:** CKV_AWS_284

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to make sure that X-Ray tracing is enabled for the State Machine in Amazon Web Services (AWS). X-Ray tracing provides insight into the behavior of your applications. By enabling this feature, you can analyze your applications' performance and troubleshoot issues that could potentially affect the user experience. If X-Ray tracing is not enabled, you may lack the necessary visibility into your applications' operations, which could make it difficult to identify and resolve issues quickly and effectively. This could potentially lead to prolonged downtimes and may negatively impact your service's reliability and your users' satisfaction.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sfn_state_machine
* *Arguments:* tracing_configuration.enabled

To fix the issue, you need to enable X-Ray tracing for your State Machine. You can do this by setting the `tracing_configuration` block in your AWS Step Function (State Machine) resource to `enabled = true`.

The fixed code would look like this:

[source,go]
----
resource "aws_sfn_state_machine" "sfn_state_machine" {
  name     = "sfn_state_machine"
  role_arn = aws_iam_role.role.arn

  definition = <<EOF
  { /* Step Function definition */ }
EOF
  tracing_configuration {
    enabled = true
  }
}
----

The above code is secure because it enables X-Ray tracing for the State Machine. This allows you to trace the execution of the State Machine, which is important for debugging and latency analysis. It also helps in identifying performance bottlenecks, which can be critical in optimizing your application.



---

## Execution history logging is not enabled on the State Machine

**Prisma Cloud Policy ID:** 2e6b0e13-c0f2-4a33-a3bc-57bb8b2ea6f4

**Checkov ID:** CKV_AWS_285

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying whether execution history logging is activated for the State Machine in an AWS environment. If not activated, it could lead to critical issues. Logging provides extensive visibility into the behavior of a state machine, allowing one to view execution history, debug errors, and understand which states were traversed in the course of an execution. In the absence of logging, debugging could become very difficult due to lack of information on the application's activities. It is a best practice in security and compliance to enable logging and continuously monitor these logs.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sfn_state_machine
* *Arguments:* logging_configuration.include_execution_data

To fix this issue, you need to enable execution history logging for the AWS ATM state machine. This can be achieved by adding the `logging_configuration` block to the AWS step function resource, and setting `level` to `ALL`.

[source,hcl]
----
resource "aws_sfn_state_machine" "sfn_state_machine" {
  name     = "sfn_state_machine"
 
  // ...

  logging_configuration {
    level              = "ALL"
    include_execution_data = true
  }
}
----

The above code ensures that execution history logging is enabled for the State Machine. Enabling logging at `ALL` level will log everything, including execution started, step succeeded, step failed, etc. This doesn't just help in auditing and debugging, but also improves the overall security of your application. Having `include_execution_data` set to true will include input and output details for each execution step, which could be crucial for debugging purposes.



---

## AWS IAM Policy permission may cause privilege escalation

**Prisma Cloud Policy ID:** 6abcb8b7-f34a-4d8d-8228-486f9e284cda

**Checkov ID:** CKV_AWS_286

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Privilege escalation is when a user obtains rights or permissions beyond what they ought to have. If an IAM policy enables privilege escalation, it means that a user or service with lower levels of access could potentially gain higher-level privileges. 

For instance, a user with read-only access could exploit vulnerabilities to get administrative access. This is bad because it increases the risk of unintended or malicious activities, potentially leading to data loss, corruption, or unauthorized access. Therefore, it's critical that IAM policies are designed not to allow privilege escalation, thus reducing the possibility of such breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_policy
* *Arguments:* policy

To fix this issue, you need to specify the actions which the IAM policy allows explicitly, and avoid using wildcards (*) which may grant more permissions than necessary. 

Also, avoid granting permissions to IAM actions that can change the permissions of IAM roles, as it results in privilege escalation. IAM actions that can cause privilege escalation include: iam:AddUserToGroup, iam:AttachUserPolicy, iam:AttachRolePolicy, iam:AttachGroupPolicy, iam:PutUserPolicy, iam:PutRolePolicy, iam:PutGroupPolicy, etc.

[source,go]
----
resource "aws_iam_policy" "example" {
  name        = "example"
  path        = "/"
  description = "A test policy"

  policy = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Action": [
        "s3:ListAllMyBuckets",
        "s3:GetBucketLocation"
      ],
      "Effect": "Allow",
      "Resource": "arn:aws:s3:::*"
    }
  ]
}
EOF
}
----

In this secure Terraform code, the IAM policy explicitly allows only "s3:ListAllMyBuckets" and "s3:GetBucketLocation" actions. It doesn't include IAM actions that could lead to privilege escalation. The resource is also specified, thereby limiting the scope of resources this policy has access to. In addition, there are no wildcards used in the `Action` block, that could potentially allow other undesired permissions. As such, it significantly reduces the risk of privilege escalation and restricts the permissions to only what is necessary.



---

## IAM policies allow exposure of credentials

**Prisma Cloud Policy ID:** 867b0aa4-ef27-41c7-b9c6-678e9cd177c2

**Checkov ID:** CKV_AWS_287

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is used to verify if Identity and Access Management (IAM) policies are configured in a way that prevents the exposure of credentials. This is paramount for security as exposure of credentials could allow unauthorized users access to sensitive resources and operations. This includes viewing, modifying or deleting data, which can expose the organization to a range of risks, from data breaches to the potential shut down of systems. Therefore, it's crucial to ensure IAM policies are correctly configured to prevent credentials exposure.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_policy
* *Arguments:* policy

To fix this issue, you need to review and ensure that the IAM policies do not allow the exposure of credentials. IAM Policies should enforce the least privileges principle.

[source,hcl]
----
resource "aws_iam_policy" "example" {
  name        = "example"
  path        = "/"
  description = "An example policy"

  policy = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Action": [
        "ec2:Describe*"
      ],
      "Effect": "Allow",
      "Resource": "*"
    }
  ]
}
EOF
}

resource "aws_iam_role_policy_attachment" "test-attach" {
  role       = aws_iam_role.test_role.name
  policy_arn = aws_iam_policy.example.arn
}
----

The provided Terraform code fixes the identified issue as it strictly follows the least privilege principle, it only provides the resources required permissions to perform "Describe" operations within EC2, and it does not allow any write operations which can possibly change the configuration of the resource leading to potential credentials exposure.



---

## IAM policies allow data exfiltration

**Prisma Cloud Policy ID:** 598373bb-20ac-418e-879d-06addb6e567b

**Checkov ID:** CKV_AWS_288

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Identity and Access Management (IAM) policies do not permit data exfiltration. It is part of the IAM category of policies. Data exfiltration, or data theft, is a security breach that occurs when an organization's data is copied, transferred or retrieved from a computer or server without authorization. If an IAM policy allows data exfiltration, it could lead to serious security incidents and potential loss of sensitive data to unauthorized individuals or organizations. Therefore, it's extremely important to ensure that IAM policies are robustly designed to prevent data exfiltration.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_policy
* *Arguments:* policy

To fix this issue, you need to limit the permissions of your IAM policies to prevent data exfiltration. You should deny any actions that allow the read or write of data to AWS services outside of the ones required. More detail can be found here: https://cloudsplaining.readthedocs.io/en/latest/glossary/data-exfiltration/

[source,go]
----
resource "aws_iam_policy" "restrict_exfil" {
  name        = "prevent_data_exfil"
  path        = "/"
  description = "IAM policy to prevent data exfiltration"
  policy      = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "DenyAllOutsideTraffic",
      "Effect": "Deny",
      "NotAction": [
        "s3:GetObject",
        "dynamodb:GetItem",
        "kms:Decrypt"
      ],
      "Resource": "*"
    }
  ]
}
EOF
}
----


---

## IAM policies allow permissions management or resource exposure without constraints

**Prisma Cloud Policy ID:** 208d02c2-a308-4c46-ba76-c206241fbcbd

**Checkov ID:** CKV_AWS_289

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that IAM (Identity and Access Management) permissions don't allow unfettered management of permissions or exposure of resources without any limitations or safeguards. 

The risk associated with not adhering to this policy is quite high. If IAM policies allow unconstrained permissions management or unrestricted resource exposure, it creates an opportunity for unauthorized access or manipulation of critical resources, potentially leading to data breaches or compromising the security of the system. Therefore, it's crucial to apply constraints or conditions to manage who can do what and prevent unnecessary exposure of resources.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_policy
* *Arguments:* policy

To fix this issue, you need to ensure that your IAM policies are correctly scoped and that resource exposure and permissions management are conducted with constraints. Avoiding overly permissive policies decreases the potential attack surface should any entity with those permissions be compromised.

[source,hcl]
----
# Sample IAM Policy
resource "aws_iam_policy" "my_custom_policy" {
  name   = "my_custom_policy"
  description = "A custom policy with only necessary permissions"
  
  policy = jsonencode(
    {
      "Version": "2012-10-17",
      "Statement": [
        {
          "Action": [
            "s3:ListBucket"
          ],
          "Effect": "Allow",
          "Resource": "arn:aws:s3:::my_bucket"
        }
      ]
    }
  )
}
----

The above Terraform code creates a custom IAM policy, named "my_custom_policy". The policy uses the 'jsonencode' function to clearly define permitted actions. In this case, only 's3:ListBucket' operation is permitted and the resource to which these permissions apply is limited to 'arn:aws:s3:::my_bucket'. This significantly reduces the attack surface as only one specific resource is exposed with limited permissions.



---

## IAM policies allow write access without constraints

**Prisma Cloud Policy ID:** 0462cd2d-9645-4a40-b00a-1a243b1b0714

**Checkov ID:** CKV_AWS_290

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is designed to determine whether IAM (Identity and Access Management) policies within your AWS (Amazon Web Services) environment allow write access without any imposed restrictions. The violation of this policy could be potentially dangerous as the absence of constraints means that an entity with write access is capable of making unlimited changes. This can include, but is not limited to, the modification of resources or data, or the launching of instances. Particularly in a situation where the entity's credentials are compromised, unrestricted write access could lead to severe damage, such as data breaches or loss. Therefore, to enhance security and minimize risks, it is advisable to enforce appropriate constraints on IAM policies wherever possible.

For more info, visit https://cloudsplaining.readthedocs.io/en/latest/glossary/resource-exposure/[cloudsplaning documentation].

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_policy
* *Arguments:* policy

To fix this issue, you would need to set conditions to your IAM policy which restricts the write access as per your business requirements. 

[source,go]
----

resource "aws_iam_policy" "policy" {
  name        = "test_policy"
  path        = "/"
  description = "A test policy"

  policy = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Action": [
        "s3:PutObject"
      ],
      "Effect": "Allow",
      "Resource": "arn:aws:s3:::bucket/*",
      "Condition": {
        "IpAddress": {"aws:SourceIp": "203.0.113.0/24"}
      }
    }
  ]
}
EOF
}

-----

The above code is secure because, besides providing write access to the specified 's3:PutObject' action, it also adds a condition to the policy that restricts the access only to the IP addresses in the range of '203.0.113.0/24'. This constraint significantly reduces the possible attack surface.



---

## MSK nodes are not private

**Prisma Cloud Policy ID:** 7fda58d8-b466-43ac-937f-207db1d5c3d2

**Checkov ID:** CKV_AWS_291

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

This policy is checking if Managed Stream for Kafka (MSK) nodes are set to private in AWS. The policy falls under the networking category. MSK nodes should be private for enhanced security and data protection. If these nodes are set to public, it increases the risk of unauthorized access and potential data breaches, as it allows anyone on the internet to interact with these nodes. Therefore, this policy is designed to ensure that your MSK nodes are not publicly accessible, prioritizing your data security.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_msk_cluster
* *Arguments:* broker_node_group_info.connectivity_info.public_access.type

To fix this issue, you should ensure that your MSK cluster configuration does not include public access. Below is an example of how to set this property in a Terraform configuration:

[source,go]
----
resource "aws_msk_cluster" "example" {
  cluster_name           = "example-cluster"
  kafka_version          = "2.6.0"
  number_of_broker_nodes = 3

  broker_node_group_info {
    instance_type = "kafka.m5.large"
    
    connectivity_info {
      public_access {
+        type = "DISABLED"
      }
    }
  }
}
----


*CloudFormation*

To fix this issue, you should ensure that your MSK cluster configuration does not include public access. Below is an example of how to set this property in a CloudFormation configuration:

Example:

[source,json]
----
{
  "Resources": {
    "MyMSKCluster": {
      "Type": "AWS::MSK::Cluster",
      "Properties": {
        "ClusterName": "example-cluster",
        "KafkaVersion": "2.6.0",
        "NumberOfBrokerNodes": 3,
        "BrokerNodeGroupInfo": {
          "InstanceType": "kafka.m5.large",
          "ConnectivityInfo": {
            "PublicAccess": {
+              "Type": "DISABLED"
            }
          }
        }
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyMSKCluster:
    Type: AWS::MSK::Cluster
    Properties:
      ClusterName: "example-cluster"
      KafkaVersion: "2.6.0"
      NumberOfBrokerNodes: 3
      BrokerNodeGroupInfo:
        InstanceType: "kafka.m5.large"
        ConnectivityInfo:
          PublicAccess:
+            Type: "DISABLED"
----

---

## DocDB Global Cluster is not encrypted at rest

**Prisma Cloud Policy ID:** 5e6294f2-8e6e-4e76-ad6d-1177b2178a12

**Checkov ID:** CKV_AWS_292

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to see if a DocDB Global Cluster is encrypted at rest. The default setting for this is unencrypted. Data encryption at rest is critical for securing sensitive data and protecting it from unauthorized access. If data is not encrypted, it could potentially be exposed to cybercriminals, which could lead to data breaches and other significant security incidents. Therefore, failing to encrypt sensitive data at rest is a significant security risk.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_docdb_global_cluster
* *Arguments:* storage_encrypted

To fix this issue, you should enable encryption at rest for your DocDB Global Cluster. This can be done by setting the `storage_encrypted` parameter to `true` in your Terraform configuration file.

[source,hcl]
----
resource "aws_docdb_global_cluster" "example" {
  global_cluster_identifier                  = "example"
  storage_encrypted                          = true
}
----

The above code is secure because setting `storage_encrypted = true` encrypts all data at rest for the DocDB Global Cluster instance. This protects your data by preventing unauthorized access and maintaining its confidentiality even when the storage is compromised. AWS takes care of the encryption and decryption process transparently with minimal impact on performance.



---

## AWS database instances do not have deletion protection enabled

**Prisma Cloud Policy ID:** f94b78fe-3f22-4fde-8cab-add308c6cb23

**Checkov ID:** CKV_AWS_293

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking for whether AWS database instances have deletion protection enabled or not. If deletion protection is disallowed, there could be potential accidental loss of valuable or critical data. This can happen due to an inadvertent user action. Therefore, it's important for AWS database instances to have deletion protection enabled to prevent the unexpected removal of database that might cause data loss or downtime issues.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_db_instance
* *Arguments:* deletion_protection

To fix the issue:

You need to enable `deletion_protection` parameter in the AWS instance block. This ensures that the termination of this DB instance is prevented when this parameter is set to 'true'. 

[source,hcl]
----
resource "aws_db_instance" "default" {
  ...
+ deletion_protection  = true
}
----

The above code is secure because the `deletion_protection` is set to `true`. This parameter ensures that the AWS database instance cannot be deleted. This adds an extra layer of security against accidental deletions of the AWS database instances.



---

## CloudTrail Event Data Store does not use Customer Managed Keys (CMKs)

**Prisma Cloud Policy ID:** c2b84f89-7ec8-473e-a6af-404feeeb96c5

**Checkov ID:** CKV_AWS_294

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks to ensure that Cloud Trail Event Data Store uses a Customer Master Key (CMK) for encryption. It's crucial for data security because without the CMK, the default key generated by AWS would be used. If this default key is compromised, the security of all data could be endangered. Hence, to provide an extra layer of control and security, it's advisable to use a Customer Master Key for encryption.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_cloudtrail_event_data_store
* *Arguments:* kms_key_id

To fix the issue, a custom CMK needs to be specified for the Cloud Trail Event Data Store. This can be achieved by using the AWS Key Management Service (KMS) to create a new CMK and then specifying its ARN in the `kms_key_id` property in your Cloud Trail configuration in your Terraform file.

[source,go]
----
resource "aws_cloudtrail_event_data_store" "pass" {
  name       =  "pike-data-store"
+ kms_key_id =  aws_kms_key.example.arn
}
----



---

## DataSync Location Object Storage exposes secrets

**Prisma Cloud Policy ID:** e3bc9262-550f-47f6-96f7-db4bc8f81382

**Checkov ID:** CKV_AWS_295

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The policy inspects for any instances where DataSync Location object storage might be revealing secrets. Secrets in this context refer to sensitive information like passwords, API keys, and other such private data. If such secrets are exposed, it means unauthorized individuals could potentially access and manipulate targeted data. The exposure of secrets can lead to serious security risks, including data breaches, unauthorized changes, or even potential system shutdowns. Therefore, ensuring this policy is complied with helps maintain the security and integrity of data.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_datasync_location_object_storage
* *Arguments:* secret_key

To fix this issue, you should never hard code secrets in your Terraform files. Instead, you should store your secrets in a secure secrets manager and reference them in your Terraform files.

[source,go]
----
resource "aws_datasync_location_object_storage" "pass" {
  agent_arns      = [aws_datasync_agent.example.arn]
  server_hostname = "example"
  bucket_name     = "example"
- secret_key      = "OWTHATSBLOWNIT"
}
----



---

## DMS endpoint is not using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** cb92477a-1086-43a2-944a-7b3cc9f7762f

**Checkov ID:** CKV_AWS_296

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy ensures that Database Migration Service (DMS) endpoints use a Customer Managed Key (CMK) for encryption. This is crucial because relying on a default encryption key provided by AWS introduces potential security risks. Customer Managed Keys offer a higher level of control over the cryptographic keys, including their rotation and deletion. Lack of such control can lead to unauthorized data accessibility and potential data breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_dms_endpoint
* *Arguments:* server_side_encryption_kms_key_id

To fix this issue, you must ensure that your AWS DMS (Data Migration Service) endpoint uses a Customer Managed Key (CMK) for encryption.

[source,go]
----
resource "aws_dms_endpoint" "pass" {
  certificate_arn             = "arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012"
  database_name               = "test"
  endpoint_id                 = "test-dms-endpoint-tf"
  endpoint_type               = "source"
  engine_name                 = "aurora"
  extra_connection_attributes = ""
+ kms_key_arn                 = "arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012"
  password                    = "test"
  port                        = 3306
  server_name                 = "test"
  ssl_mode                    = "none"

  tags = {
    Name = "test"
  }

  username = "test"
}
----



---

## EventBridge Scheduler Schedule is not using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 0a9ecb7e-7cb0-42d5-afa6-8917ad6bdc86

**Checkov ID:** CKV_AWS_297

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to make sure that EventBridge Scheduler Schedule in AWS utilizes a Customer Managed Key (CMK) for encryption. This is crucial for maintaining secure data practices because CMKs offer increased control over key rotation, allowing a system administrator to manually rotate, disable, or re-enable a CMK. Without the use of a CMK, encryption keys will be solely managed by AWS, leading to less flexibility and potential security risks.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_scheduler_schedule
* *Arguments:* kms_key_arn

To fix this issue, you should use a Customer Managed Key (CMK) for the EventBridge Scheduler Schedule.

[source,go]
----
resource "aws_scheduler_schedule" "pass" {
  name       = "my-schedule"
  group_name = "default"

  flexible_time_window {
    mode = "OFF"
  }

  schedule_expression = "rate(1 hour)"
+ kms_key_arn         = "arn:aws:kms:eu-west-2:680235478471:key/a61e2553-18fe-40b8-a959-bf775459ed46"

  target {
    arn      = aws_sqs_queue.example.arn
    role_arn = aws_iam_role.example.arn
  }
}
----



---

## The DMS S3 does not use a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 26a99f76-1559-4581-8817-668d04e20724

**Checkov ID:** CKV_AWS_298

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that the AWS Database Migration Service (DMS) S3 is utilizing a Customer Managed Key (CMK) for encryption. If this policy is not adhered to, it could potentially create a security risk as AWS managed keys may not provide the same level of control and access restrictions that a CMK would. This could leave sensitive data exposed or vulnerable to unauthorized access or breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_dms_s3_endpoint
* *Arguments:* kms_key_arn

To fix this issue, you need to set the "kms_key_arn" attribute in your DMS S3 configuration block.

[source,hcl]
----
resource "aws_dms_s3_endpoint" "test_dms_endpoint_s3" {
+ kms_key_arn     = "arn:aws:kms:us-west-2:111122223333:key/abcd1234-a123-456a-a12b-a123b4cd56ef"
  ...
}
----

The above Terraform code is secure because by adding kms_key_arn parameter with the value of the ARN of the Customer Managed Key, you ensure that a Customer Managed Key is used with DMS S3. This allows you to have more granular control over data encryption and decryption.



---

## S3 lifecycle configuration does not set a period for aborting failed uploads

**Prisma Cloud Policy ID:** 91986a59-e939-4831-b1d5-f06086df5336

**Checkov ID:** CKV_AWS_300

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that there is a specified time period set for aborting failed uploads in the Amazon S3 lifecycle configuration. This is critical for preventing incomplete multipart uploads from consuming unnecessary storage, which could increase costs and potentially slow down system performance. If a multipart upload event fails, without a specified abort period, the partially uploaded data will continue to occupy space and accumulate associated charges.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_s3_bucket_lifecycle_configuration
* *Arguments:* abort_incomplete_multipart_upload

To achieve this, you need to add the `abort_incomplete_multipart_upload` attribute.

[source,go]
----
resource "aws_s3_bucket_lifecycle_configuration" "pass" {
  bucket = aws_s3_bucket.bucket.id

  rule {
+   abort_incomplete_multipart_upload {
+     days_after_initiation = 7
+   }
    filter {}
    id = "log"
    status = "Enabled"
  }
}
----



---

## AWS Lambda Function resource-based policy is overly permissive

**Prisma Cloud Policy ID:** 805cd86b-3e3e-4913-9f12-0b208c657b23

**Checkov ID:** CKV_AWS_301

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is examining AWS Lambda functions to ensure they aren't publicly accessible. Having AWS Lambda functions that can be accessed by anyone can lead to sinister activities such as data theft, data manipulation, or other forms of unauthorized access. It's considered bad practice and a security risk, as it allows any anonymous user to invoke the function, potentially leading to misuse of the function or exposure of sensitive information. Therefore, it's important to have controls on who can execute the function, for example, authenticated or identified users only.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_lambda_permission
* *Arguments:* principal

To fix this issue, ensure the AWS Lambda function is not publicly accessible by restricting access to trusted entities only. Set 'principal' to a specific AWS resource or user-account other than '*'.

[source,hcl]
----
resource "aws_lambda_permission" "with_s3" {
  statement_id  = "AllowExecutionFromS3Bucket"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.example.function_name
- principal     = "*"
  source_arn    = "arn:aws:s3:::example_bucket"
}
----



---

## AWS RDS snapshots are accessible to public

**Prisma Cloud Policy ID:** a707de6a-11b7-478a-b636-5e21ee1f6162

**Checkov ID:** CKV_AWS_302

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that database snapshots are not publicly accessible. Database snapshots are backups of your database that allow you to restore data from a particular point in time. Making these snapshots public can expose sensitive information, compromising the integrity and security of the data stored in your database. Therefore, it's crucial to keep these snapshots private to prevent unauthorized access and the potential misuse of your data.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_db_snapshot
* *Arguments:* shared_accounts

To fix this issue, you need to ensure that `shared_accounts` is not set to `all`.

[source,go]
----
resource "aws_db_snapshot" "fail" {
  db_instance_identifier = aws_db_instance.bar.id
  db_snapshot_identifier = "testsnapshot1234"
- shared_accounts=["all"]
}
----




---

## AWS SSM documents are public

**Prisma Cloud Policy ID:** b7673d43-cf84-4cb9-9e00-60d99365f35f

**Checkov ID:** CKV_AWS_303

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that SSM (Simple Systems Manager) documents are not public. SSM documents are a set of instructions that an instance follows, such as software configurations. Making them publicly accessible can pose a security risk as it exposes potentially sensitive information. Unauthorized users could gain insight into the systemâ€™s configuration, dependencies, or other valuable data, which can be exploited leading to data breaches or system compromises.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_ssm_document
* *Arguments:* permissions.account_ids

To fix the issue, you should ensure that AWS SSM documents have permissions that restrict public access. You can modify the "permissions" argument of the aws_ssm_document resource to exclude "all", which represents public access. Here is an example:

[source,go]
----  
resource "aws_ssm_document" "example" {
  name          = "example"
  document_type = "Command"

  permissions = {
    type = "Share"
-   account_ids = All
+   account_ids = [data.aws_caller_identity.current.account_id]
  }
  ...
}
----

This code is securing the SSM Document by restricting its access only to the specified AWS account. Instead of allowing public access with "All", it's specifying an AWS Role as the transfer. This means only those with that specific role in the specified AWS account can get this document. This helps limit who has access to this SSM Document, enhancing the security of your AWS resources.



---

## Secrets Manager secrets are not rotated within 90 days

**Prisma Cloud Policy ID:** 1f61e327-9c50-4fa3-a14b-14513f3e14a3

**Checkov ID:** CKV_AWS_304

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that the Secrets Manager secrets in AWS (Amazon Web Services) are set to be rotated within a 90-day timeframe. The Secrets Manager is a tool that helps securely store and manage sensitive information like API keys, passwords, and database credentials.

Not rotating these secrets regularly can lead to a heightened risk of unauthorized access or breaches. If a secret is leaked or compromised, and it's not changed or updated for an extended period, malicious actors can have ongoing access to sensitive information or resources.

By consistently rotating secrets every 90 days, the window of opportunity for misuse of a compromised secret is significantly diminished, thus escalating the organization's overall security posture.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_secretsmanager_secret_rotation
* *Arguments:* automatically_after_days

To fix the issue, you should specify the rotation configuration in the AWS Secrets Manager policy code. Set the rotation period to less than or equal to 90 days. 

[source,go]
----
resource "aws_secretsmanager_secret_rotation" "example" {
  secret_id           = aws_secretsmanager_secret.example.id
  rotation_lambda_arn = aws_lambda_function.example.arn
  rotation_rules {
    automatically_after_days = 90
  }
}
----


---

## AWS CloudFront distributions does not have a default root object configured

**Prisma Cloud Policy ID:** e4475583-1d6b-4efe-8974-1bab376b3817

**Checkov ID:** CKV_AWS_305

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking if a default root object has been configured for Cloudfront distribution in Amazon Web Services (AWS). If not properly configured, it may lead to an undesirable user experience. For example, if a user requests the root URL of your distribution and a root object is not set, Cloudfront returns an XML document that lists contents of the distribution. This is not only unprofessional, but it could potentially expose sensitive information about the infrastructure of your website. Therefore, a default root object, such as index.html, should be configured to provide a more controlled and secure user experience.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_cloudfront_distribution
* *Arguments:* default_root_object

To fix this issue, you need to set a default root object in your Cloudfront distribution. 

[source,hcl]
----
resource "aws_cloudfront_distribution" "s3_distribution" {
  ....
  default_root_object = "index.html"
  ....
}
----


---

## AWS SageMaker notebook instance is not placed in VPC

**Prisma Cloud Policy ID:** 4af86954-7e52-46d6-bf4a-efa0c4ccee41

**Checkov ID:** CKV_AWS_306

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

If a SageMaker notebook instance is not launched into a custom VPC, it might be exposed to security vulnerabilities. This exposure could arise from traffic not being restricted to a confined, secure environment. An instance launched outside of a custom VPC might also be at risk of unwanted access from unknown entities, which could lead to potential data breaches or unauthorized changes. 

Therefore, launching instances into a custom VPC helps in the prevention of unauthorized access, minimizes attack surface, and provides a more secure and controlled environment. It helps safeguard valuable data and promotes safe business practices.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sagemaker_notebook_instance
* *Arguments:* subnet_id

To fix this issue, you need to specify a `subnet_id` to create your SageMaker Notebook instance within a pre-defined VPC. Here is an example:

[source,hcl]
----
resource "aws_sagemaker_notebook_instance" "notebook" {
  name          = "notebook"
  role_arn      = aws_iam_role.role.arn
+ subnet_id     = aws_subnet.example.id  # This launches it within a custom VPC
  instance_type = "ml.t2.medium"

  lifecycle_config_name = aws_sagemaker_notebook_instance_lifecycle_configuration.lifecycle_configuration.name
}
----



---

## AWS SageMaker notebook instance with root access enabled

**Prisma Cloud Policy ID:** 4a38048f-b657-4bcc-b926-aba812bdf66e

**Checkov ID:** CKV_AWS_307

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

It's essential to restrict this level of access because providing root or admin rights can lead to misuse, intentional or accidental damage, or severe security breaches. These privileges allow users to perform actions on the platform that could modify or extract sensitive data, change configuration settings, or install unauthorized apps, among other things. Root access should only be given to trusted administrators who need such privileges to manage and secure systems.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sagemaker_notebook_instance
* *Arguments:* root_access

To fix the issue, you need to make sure the `root_access` attribute should set to Disabled.

[source,hcl]
----
resource "aws_sagemaker_notebook_instance" "secure_instance" {
  name          = "secure_instance"
  role_arn      = aws_iam_role.role.arn
  instance_type = "ml.t3.xlarge"

+ root_access = Disabled
}
----



---

## API Gateway method setting is not set to encrypted caching

**Prisma Cloud Policy ID:** 8a749f51-86d9-4d8a-9003-9680a5ed4c12

**Checkov ID:** CKV_AWS_308

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying whether the API Gateway method setting caching is encrypted. The data caching in API Gateway is necessary to improve the latency of requests. However, if caching is not encrypted, sensitive information can be at risk as attackers could gain unauthorized access to it. Thus, failing to set this feature to encrypted can potentially compromise the security and data privacy, resulting in a data breach.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_api_gateway_method_settings
* *Arguments:* settings.cache_data_encrypted

To fix this policy, ensure that the settings for API Gateway methods have caching set to encrypted. For example, set the 'settings' block in your terraform code as shown below:

[source,go]
----
resource "aws_api_gateway_method_settings" "pass" {
  rest_api_id = aws_api_gateway_rest_api.fail.id
  stage_name  = aws_api_gateway_stage.fail.stage_name
  method_path = "path1/GET"

  settings {
    caching_enabled      = true
    metrics_enabled      = false
    logging_level        = "INFO"
+   cache_data_encrypted = true
    data_trace_enabled   = false
  }
}
----



---

## Authorization type for API GatewayV2 routes is not specified

**Prisma Cloud Policy ID:** 4df8cbf6-b9c2-479e-a0c3-01e26116cd40

**Checkov ID:** CKV_AWS_309

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is reviewing AWS API GatewayV2 configurations to ensure that all routes specify an authorization type. Without specifiying an authorization type within the routes, it might allow unauthorized users to access sensitive data or execute harmful operations. Therefore, not setting an authorization type can potentially lead to data leakage or other security issues.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_apigatewayv2_route
* *Arguments:* authorization_type

To fix this issue, you should explicitly define the authorization type for the API GatewayV2 route of either "AWS_IAM", "CUSTOM", or "JWT".

[source,hcl]
----
resource "aws_apigatewayv2_route" "example" {
  api_id    = aws_apigatewayv2_api.example.id
  route_key = "$default"
  target    = "integrations/${aws_apigatewayv2_integration.example.id}"
  authorization_type = "AWS_IAM"
}
----

The provided code is secure because it specifies the authorization type for the API GatewayV2 route which controls who can access the API. In this specific case, we are using AWS_IAM as the authorization type which restricts access to users with the necessary IAM policies. By specifying the authorization type, you can ensure that only authorized users can access your API, thus reducing the risk of unauthorized access.



---

## CloudFront distributions do not have origin failover configured

**Prisma Cloud Policy ID:** 923635c1-e6ea-4311-b747-f15246009e34

**Checkov ID:** CKV_AWS_310

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy refers to the configuration of origin failover for CloudFront distributions in AWS. An origin failover setup guarantees that if one resource fails, another takes over to keep applications running. Not having an origin failover configuration in CloudFront can lead to service disruptions if the primary resource fails. The policy checks whether origin failover is properly configured and recommends setting it up if not, to ensure resources' high availability and reliability.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_cloudfront_distribution
* *Arguments:* failover_criteria and origin_id

To fix this issue, you need to configure origin failover for your CloudFront distributions in your Terraform code and ensure you have two `member` parameters.

[source,go]
----
resource "aws_cloudfront_distribution" "pass" {
  origin_group {
    origin_id = "groupS3"

+   failover_criteria {
+     status_codes = [403, 404, 500, 502]
+   }

+   member {
+     origin_id = "primaryS3"
+   }

+   member {
+     origin_id = "failoverS3"
+   }
  }

  origin {
    domain_name = aws_s3_bucket.primary.bucket_regional_domain_name
    origin_id   = "primaryS3"

    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.default.cloudfront_access_identity_path
    }
  }

  origin {
    domain_name = aws_s3_bucket.failover.bucket_regional_domain_name
    origin_id   = "failoverS3"

    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.default.cloudfront_access_identity_path
    }
  }

  default_cache_behavior {
    # ... other configuration ...
    target_origin_id = "groupS3"
  }

  enabled = false
  restrictions {}
  viewer_certificate {}
}
----



---

## CodeBuild S3 logs are not encrypted

**Prisma Cloud Policy ID:** 2f2a5214-eafd-42aa-b2bd-5a84155316d3

**Checkov ID:** CKV_AWS_311

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy verifies that AWS CodeBuild S3 logs are encrypted. If not properly encrypted, these logs, which might contain sensitive information, can be exploited by attackers for malicious activities, posing a significant security risk.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_codebuild_project
* *Arguments:* logs_config.s3_logs.encryption_disabled

You need to ensure that the CodeBuild project is using an S3 bucket for logging that is configured with server-side encryption. In the below code sample, the `encryption_disabled` argument in the `s3_logs` block is set to `false`.

[source,hcl]
----
resource "aws_codebuild_project" "example" {
  name = "test-project"

  artifacts {
    type = "NO_ARTIFACTS"
  }

  environment {
    compute_type = "BUILD_GENERAL1_SMALL"
    image = "aws/codebuild/standard:4.0"
    type = "LINUX_CONTAINER"
  }

  logs_config {
    cloudwatch_logs {
      group_name  = "log-group"
      stream_name = "log-stream"
    }

    s3_logs {
      status   = "ENABLED"
      location = "aws_s3_bucket.default.id/codebuild-logs"
+     encryption_disabled = false
    }
  }

  source {
    type = "GITHUB"
    location = "https://github.com/my-account/my-repo.git"
  }

  tags = {
    Environment = "Test"
  }
}
----




---

## Elastic Beanstalk environments do not have enhanced health reporting enabled

**Prisma Cloud Policy ID:** 1d31797a-8a1e-44f0-99c6-fd313aeb293f

**Checkov ID:** CKV_AWS_312

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to make sure that Elastic Beanstalk environments have enhanced health reporting enabled. Enhanced health reporting is a feature that provides additional information about resource utilization and instance health, making it easier to identify and troubleshoot issues. Not having this feature enabled could potentially lead to undetected operational issues, resulting in downtime or impaired system performance. Monitoring and troubleshooting are key elements in maintaining system stability and performance, thus the absence of enhanced health reporting is a high risk.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_elastic_beanstalk_environment
* *Arguments:* namespace, HealthStreamingEnabled

In order to fix this issue, you need to enable enhanced health reporting in your Elastic Beanstalk environment configuration.

[source,go]
----
resource "aws_elastic_beanstalk_environment" "pass" {
  name                   = "beany"
  application            = var.elastic_beanstalk_application_name
  description            = var.description
  tier                   = var.tier
  solution_stack_name    = var.solution_stack_name
  wait_for_ready_timeout = var.wait_for_ready_timeout
  version_label          = var.version_label
  tags                   = local.tags
+ setting {
+   namespace = "aws:elasticbeanstalk:healthreporting:system"
+   name      = "HealthStreamingEnabled"
+   value     = "true"
+ }
}
----



---

## RDS cluster is not configured to copy tags to snapshots

**Prisma Cloud Policy ID:** 2822a8b2-2d68-45cf-a81c-429a37c15807

**Checkov ID:** CKV_AWS_313

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that an AWS RDS (Relational Database Service) cluster is configured to copy tags to snapshots. Tags are important in AWS as they allow users to categorize AWS resources in different ways, such as by purpose, owner, or environment. 

If the RDS cluster is not configured to copy tags to snapshots, it could result in operational confusion and challenges in understanding the nature of the snapshot, its purpose and its owner or the entity it belongs to. Moreover, some organizations also use resource tags to track billing or manage costs. Hence, not having these tags on snapshots could impact these processes. Therefore, it's not ideal if the RDS cluster isn't configured to do so.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_rds_cluster
* *Arguments:* copy_tags_to_snapshot

Include the `copy_tags_to_snapshot` parameter in your AWS RDS instance configuration and set it to `true`. This is to ensure that all tags on the RDS instance are copied over to any snapshots created from the instance.

[source,hcl]
----
resource "aws_db_instance" "default" {
  allocated_storage    = 10
  engine               = "mysql"
  engine_version       = "5.7"
  instance_class       = "db.t2.micro"
  name                 = "mydb"
  username             = "foo"
  password             = "foobarbaz"
  parameter_group_name = "default.mysql5.7"
  skip_final_snapshot  = true
+ copy_tags_to_snapshot = true
}
----



---

## AWS CodeBuild project not configured with logging configuration

**Prisma Cloud Policy ID:** 8381a9e1-638a-442a-b6ad-423262c608c1

**Checkov ID:** CKV_AWS_314

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking that AWS CodeBuild project environments have a logging configuration set. AWS CodeBuild is a fully managed build service that compiles source code, runs tests, and produces software packages. The policy is ensuring that these CodeBuild projects have appropriate logging configurations to capture details about what happens during a build process.

The absence of a logging configuration is not advised because it can make it difficult to debug and identify issues in CodeBuild processes. This missing configuration could also lead to non-compliance with standards that mandate comprehensive monitoring and logging of activities in the application lifecycle. Not having proper logs can complicate troubleshooting, impede visibility into application processes, and could potentially mask malicious activities if security incidents occur.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_codebuild_project
* *Arguments:* logs_config.cloudwatch_logs, logs_config.s3_logs

To fix this issue, you need to enable logging configuration for your AWS CodeBuild Project. This can be done by adding a logging block in your resource. 

[source,hcl]
----
resource "aws_codebuild_project" "example" {
  name          = "test-project"
  description   = "test_codebuild_project"
  build_timeout = "5"
  service_role  = aws_iam_role.example.arn

  artifacts {
    type = "NO_ARTIFACTS"
  }

  environment {
    compute_type                = "BUILD_GENERAL1_SMALL"
    image                       = "aws/codebuild/standard:4.0"
    type                        = "LINUX_CONTAINER"
    image_pull_credentials_type = "CODEBUILD"
  }

  source {
    type            = "GITHUB"
    location        = "https://github.com/user/repo.git"
    git_clone_depth = 1
  }

  logs_config {
    cloudwatch_logs {
      group_name  = "log-group"
      stream_name = "log-stream"
    }
    s3_logs {
      status   = "ENABLED"
      location = aws_s3_bucket.example.bucket
    }
  }
}
----
The above Terraform script ensures that the `aws_codebuild_project` resource has log configuration enabled. The logs are sent to both CloudWatch Logs and Amazon S3. This configuration helps to maintain a secure environment by ensuring that all events are logged and traceable, which is a best practice for regulatory and operational troubleshooting. The logs would provide detailed information, including source IP addresses, the request made, request timestamp, and additional data. This can help during investigations, audits, or debugging sessions to understand exactly what occurred.



---

## EC2 Auto Scaling groups are not utilizing EC2 launch templates

**Prisma Cloud Policy ID:** 2ec76f1c-a3cc-4d17-a304-dd71a22c8fb8

**Checkov ID:** CKV_AWS_315

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to verify that EC2 Auto Scaling groups in AWS are utilizing EC2 launch templates. EC2 launch templates define instance configuration for compute resources. They provide a way for you to save a launch configuration that you can reuse, which helps in maintaining the consistency of configurations and also speeds up the deployment process. 

Not using EC2 launch templates can lead to several issues:
1. Inconsistency: Manual configuration for every instance may lead to inconsistencies and errors, which can in turn lead to security vulnerabilities.
2. Slow Deployment: Not using launch templates can result in a slower deployment process. Every time you need to launch a new instance, you would have to manually configure all the settings.
3. Troubleshooting Difficulty: If instances are manually configured, troubleshooting can become complex as you need to identify the configuration for each instance separately.
4. Scaling inefficiencies: Since auto-scaling groups adjust the number of instances on the fly according to load, not using a standard launch template would make this scaling inefficient and error-prone. 

Therefore, it is important for the best practice and efficient deployments to use EC2 launch templates in AWS auto-scaling groups.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_autoscaling_group
* *Arguments:* launch_template

To fix this issue, you need to refactor the EC2 AutoScaling group resource to use EC2 launch templates, rather than launch configurations.

[source,hcl]
```
resource "aws_launch_template" "example" {
  image_id      = "ami-0c94855ba95c574c8"
  instance_type = "t2.micro"

  tags = {
    Name = "example"
  }
}

resource "aws_autoscaling_group" "example" {
  desired_capacity = 1
  max_size         = 1
  min_size         = 1

+ launch_template {
+   id      = aws_launch_template.example.id
+   version = aws_launch_template.example.latest_version
+ }
}
```



---

## AWS CodeBuild project environment privileged mode is enabled

**Prisma Cloud Policy ID:** c2858dc3-d887-436a-80eb-32e2bfd7d0f2

**Checkov ID:** CKV_AWS_316

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to make sure that the environments within AWS CodeBuild project do not have privileged mode enabled. Having privileged mode enabled can be a significant risk as it provides enhanced permissions that could potentially be misused or exploited. This could lead to unauthorized access or changes within the environment, which might cause damage or loss of data. Therefore, it is critical to maintain only the necessary permissions and avoid enabling privileged mode, as this can potentially breach secure practices.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_codebuild_project
* *Arguments:* environment.privileged_mode

To fix this issue, you need to ensure that the privileged mode is not enabled in the CodeBuild project environment configuration. 

[source,hcl]
----
resource "aws_codebuild_project" "example" {
  environment {
    privileged_mode = false
  }
}
----

The above code sets the `privileged_mode` attribute of the `aws_codebuild_project`'s `environment` block to `false.` This means the CodeBuild project will not run in privileged mode, mitigating the potential security risks associated with elevated privileges such as unauthorized system alterations or data breaches.



---

## Elasticsearch Domain Audit Logging is disabled

**Prisma Cloud Policy ID:** c61a0cdc-c20c-4e7f-bd40-bca8a9d5614e

**Checkov ID:** CKV_AWS_317

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking for the activation of audit logging on an Elasticsearch Domain. It ensures that all the changes and alterations made within the domain are being tracked and recorded for future analysis. If this feature is not enabled, it can pose serious security risks as malicious activities or unauthorized changes could go undetected. It can also make troubleshooting difficult in case of an unforeseen issue. Hence, enabling audit logging not only enhances security but also aids system management and optimization.

### Fix - Buildtime

*Terraform*

* *Resource:* "aws_elasticsearch_domain", "aws_opensearch_domain"
* *Arguments:* log_publishing_options

To fix this issue, you need to enable the audit logs for the Elasticsearch Domain. This can be done by setting `log_publishing_options` in your AWS Elasticsearch resource configuration, then defining `audit_logs` with `enabled = true`.

[source,go]
----
resource "aws_elasticsearch_domain" "example" {
  domain_name = "example"

  ... // other configurations

  log_publishing_options {
    cloudwatch_log_group_arn = aws_cloudwatch_log_group.example.arn
    log_type                 = "AUDIT_LOGS"

    audit_logs {
      enabled = true
    }
  }
}

resource "aws_cloudwatch_log_group" "example" {
  name = "example"
}
----

In the above secure code, `log_publishing_options` are activated where `log_type` is set to `AUDIT_LOGS` and `enabled = true`. This ensures that audit logging is enabled for the Elasticsearch domain which provides valuable insights on security and access patterns. Note that the logging destination is a CloudWatch log group which is specified by `cloudwatch_log_group_arn`.


*CloudFormation*

To fix this issue, ensure that the `Enabled` property under `AUDIT_LOGS` in the `LogPublishingOptions` configuration of the `AWS::Elasticsearch::Domain` or `AWS::OpenSearchService::Domain` resource is set to `true`.

Example:

[source,json]
----
{
  "Resources": {
    "MyElasticsearchDomain": {
      "Type": "AWS::Elasticsearch::Domain",
      "Properties": {
        "DomainName": "example-domain",
        "LogPublishingOptions": {
          "AUDIT_LOGS": {
            "Enabled": true,
            ...
          }
        },
        ...
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyOpenSearchDomain:
    Type: AWS::OpenSearchService::Domain
    Properties:
      DomainName: example-domain
      LogPublishingOptions:
        AUDIT_LOGS:
          Enabled: true
          ...
      ...
----


---

## Elasticsearch domains are not configured with a minimum of three dedicated master nodes

**Prisma Cloud Policy ID:** 8461fa0f-f4df-4bb0-8e3e-f69028fa76af

**Checkov ID:** CKV_AWS_318

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is ensuring that Elasticsearch domains are configured with at least three dedicated master nodes for high availability. Not having high availability for Elasticsearch domains could lead to unexpected outages and potential data loss. In addition, it provides resilience against system failures and ensures uninterrupted system operations. Therefore, ignoring this policy can cause significant harm to your database infrastructure and compromises the reliability of your services.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_elasticsearch_domain, aws_opensearch_domain
* *Arguments:* cluster_config.dedicated_master_count

Configure your Elasticsearch domain with at least three dedicated master nodes. This can be achieved by setting the 'dedicated_master_count' value to 3, under 'cluster_config'. Here is how your Terraform code should look:

[source,hcl]
----
resource "aws_elasticsearch_domain" "example" {
  domain_name           = "example"
  elasticsearch_version = "6.8"

  cluster_config {
    instance_type = "m4.large.elasticsearch"
    instance_count = "3"

    dedicated_master_enabled = true
    dedicated_master_count = '3'
    dedicated_master_type = "m4.large.elasticsearch"
  }
}
----



---

## CloudWatch alarm actions are not enabled

**Prisma Cloud Policy ID:** 9bb8259c-875a-4502-9b03-04682c312402

**Checkov ID:** CKV_AWS_319

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that alarm actions in AWS CloudWatch are enabled. AWS CloudWatch is a monitoring service that provides data and actionable insights for AWS applications, resources, and services. Alarm actions are essential functionalities that trigger specific automated responses based on predefined conditions, such as stopping an instance when CPU utilization is too high. If these are not enabled, AWS users may miss alerts on critical issues within their resources and services. Consequently, this could lead to performance degradation, service disruption, or even a security breach. Thus, it's considered a poor security practice not to have CloudWatch alarm actions enabled.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_cloudwatch_metric_alarm
* *Arguments:* actions_enabled

To fix the issue indicated by this policy, you will need to ensure that all your CloudWatch alarms have `actions_enabled` not set to `false`.

[source,go]
----
resource "aws_cloudwatch_metric_alarm" "pass2" {
  alarm_name          = "alarmname"
  comparison_operator = "LessThanThreshold"
  evaluation_periods  = 1
  metric_name         = "HealthyHostCount"
  namespace           = "AWS/NetworkELB"
  period              = 60
  statistic           = "Average"
  threshold           = var.logstash_servers_count
  alarm_description   = "Number of healthy nodes in Target Group"
+ actions_enabled     = true
  alarm_actions       = [aws_sns_topic.sns.arn]
  ok_actions          = [aws_sns_topic.sns.arn]
  dimensions = {
    TargetGroup  = aws_lb_target_group.lb-tg.arn_suffix
    LoadBalancer = aws_lb.lb.arn_suffix
  }
}
----



---

## Redshift clusters are not using the default database name.

**Prisma Cloud Policy ID:** 02149f11-1502-4acc-a4f8-4470861f4ef3

**Checkov ID:** CKV_AWS_320

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Redshift clusters are not using the default database name. Using the default database name in AWS Redshift clusters can pose a security risk as it can be easily guessed by malicious actors. They could potentially gain unauthorized access to your database if other security measures are weak or compromised. For enhanced security, it is recommended to use a unique database name that cannot be easily guessed.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_redshift_cluster
* *Arguments:* database_name

To fix the issue, you need to ensure that your Redshift clusters are not using the default database name. You should specify a unique name for every Redshift cluster you create.

[source,go]
----
resource "aws_redshift_cluster" "default" {
  cluster_identifier = "tf-redshift-cluster"
  database_name      = "my_db"
}
----




---

## Redshift clusters are not using enhanced VPC routing

**Prisma Cloud Policy ID:** 72e9930e-6ae8-412b-a239-152b6e4b8fb7

**Checkov ID:** CKV_AWS_321

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Redshift clusters utilise Enhanced Virtual Private Cloud (VPC) routing. Redshift clusters often interact with data placed in S3 buckets, and if not correctly setup, data transit can occur over the public internet. In a scenario where Enhanced VPC routing is not enabled, data transferred between Redshift and S3 doesn't traverse in the confines of the Amazon network, resulting in an increased risk of data exposure. It is critical that data remains secure during transfer, and Enhanced VPC routing helps achieve this as it forces all COPY and UNLOAD traffic between Redshift and S3 to stay within the Amazon network, therefore adding an extra layer of security to the data. Failure to use enhanced VPC routing could potentially lead to data breaches, resulting in regulatory infractions and damage to the business's reputation.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_redshift_cluster
* *Arguments:* enhanced_vpc_routing

To fix this issue, you should enable the `enhanced_vpc_routing` option on AWS Redshift. 

[source,hcl]
----
resource "aws_redshift_cluster" "default" {
  cluster_identifier      = "my_cluster"
  availability_zone       = "us-west-2a"
  database_name           = "mydb"
  master_username         = "administrator"
  master_password         = "MyPassword"
  node_type               = "dc1.large"
+ enhanced_vpc_routing    = true
  ...
}
----

The above code is secure because it contains the `enhanced_vpc_routing` argument set to `true`. This forces all COPY and UNLOAD traffic between the cluster and data repositories to go through the Amazon VPC. This can prevent data leakage and provide better control over data traffic.



---

## AWS ElastiCache Redis cluster automatic version upgrade disabled

**Prisma Cloud Policy ID:** 5434adda-c728-44e7-aa45-fb6060b698b4

**Checkov ID:** CKV_AWS_322

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that auto minor version upgrades are enabled for ElastiCache for Redis cache clusters on AWS. Enabling auto minor version upgrades is important for maintaining the latest security patches and updates, thus preventing potential vulnerabilities. If auto minor version upgrades are not enabled, the cache clusters could be exposed to security risks, performance issues, and might lack new features. Therefore, not turning on auto minor version upgrades is considered a bad practice in terms of security and operational efficiency.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_elasticache_cluster
* *Arguments:* auto_minor_version_upgrade

To fix this issue, we need to ensure that the elasticache being provisioned have the attribute `auto_minor_version_upgrade` set to `true`. This can be achieved by modifying the Terraform code as follows:

[source,go]
----
resource "aws_elasticache_cluster" "example" {
  cluster_id                   = "cluster-example"
  engine                       = "redis"
  node_type                    = "cache.m4.large"
  num_cache_nodes              = 2
  parameter_group_name         = "default.redis3.2"
  auto_minor_version_upgrade   = true
  ...
}
----



---

## ElastiCache cluster is using the default subnet group

**Prisma Cloud Policy ID:** 6e3d2a38-be20-48fd-8e31-43e893e78d96

**Checkov ID:** CKV_AWS_323

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that ElastiCache clusters are not using the default subnet group provided by AWS. This is a potential issue for a few reasons. First, using the default subnet group may not align with the specific security or access control requirements of your particular applications or user groups. Custom subnet groups allow you to define network traffic routing and access rules more granularly. Second, having all ElastiCache clusters in the default subnet group may lead to situations where a network issue impacts all clusters instead of a single one. By having separate subnet groups, you can isolate clusters and minimize the impact of any potential issues. So, this policy tries to avoid these potential issues by making sure that each ElastiCache cluster has its own dedicated subnet group.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_elasticache_cluster
* *Arguments:* subnet_group_name

To fix this issue, you need to create a custom subnet group instead of using the default one, and attach it to the ElastiCache cluster. The subnet group should contain the appropriate subnets for your application. 

[source,go]
----
resource "aws_elasticache_subnet_group" "example" {
  name       = "example"
  subnet_ids = [aws_subnet.example1.id, aws_subnet.example2.id]
}

resource "aws_elasticache_cluster" "example" {
  cluster_id             = "cluster-example"
  engine                 = "memcached"
  node_type              = "cache.m4.large"
  num_cache_nodes        = 2
  parameter_group_name   = "default.memcached1.4"
  engine_version         = "1.4.24"
+ subnet_group_name      = aws_elasticache_subnet_group.example.name
}
----




---

## RDS Cluster log capture is disabled

**Prisma Cloud Policy ID:** 5db24d39-d55e-412b-9ed8-63cfcc95f543

**Checkov ID:** CKV_AWS_324

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is inspecting for the activation of log capture on RDS Clusters in AWS. Log capture is crucial for efficient diagnostics, security review and audit. It allows administrators to monitor activities and events that occur in the RDS clusters by capturing log data. If log capture is not enabled, it may compromise the ability to effectively troubleshoot issues or identify malicious activities, leaving the system vulnerable.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_rds_cluster
* *Arguments:* enabled_cloudwatch_logs_exports

To fix the issue, you should enable log exports for RDS cluster. 

[source,hcl]
----
resource "aws_rds_cluster" "default" {
  engine                    = "aurora-postgresql"
  backup_retention_period   = 5
  preferred_backup_window   = "07:00-09:00"
  enable_http_endpoint      = true
  master_username           = "foo"
  master_password           = "bar"
  skip_final_snapshot       = true

  enabled_cloudwatch_logs_exports = ["audit", "error", "general", "slowquery", "postgresql"]
}
----

The above Terraform code captures all RDS Cluster logs using the "enabled_cloudwatch_logs_exports" argument. It makes the logs ("audit", "error", "general", "slowquery", "postgresql") available in CloudWatch Logs, making it secure and compliant with Checkov CKV_AWS_324 rule.



---

## RDS Cluster audit logging for MySQL engine is disabled

**Prisma Cloud Policy ID:** 5d32450c-7a3c-4164-93b6-1b7f6e6f94a2

**Checkov ID:** CKV_AWS_325

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy verifies if audit logging is enabled for RDS Clusters running the MySQL engine in AWS (Amazon Web Services). Audit logging is vital because it helps in tracking and examining activities within the database. If audit logging is not enabled, it could lead to a lack of visibility which is crucial for identifying suspicious activities or understanding the cause of unexpected changes or errors. Consequently, it can pose serious risks, including data breaches and hinder compliance-related responsibilities.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_rds_cluster
* *Arguments:* enabled_cloudwatch_logs_exports

To fix this issue, you should enable audit logging for your RDS Cluster which is using the MySQL engine. Audit logging helps in recording actions and events that are happening in the AWS environment and reviewing these logs enables identification of patterns and spotting unusual activities.

[source,hcl]
----
resource "aws_rds_cluster" "pass" {
  master_username = "username"
  master_password = "password"
+ enabled_cloudwatch_logs_exports = ["audit"]
  iam_database_authentication_enabled = true
}
----



---

## RDS Aurora Clusters do not have backtracking enabled

**Prisma Cloud Policy ID:** 14a2eb3c-1958-4904-87f1-5ac9761e80cf

**Checkov ID:** CKV_AWS_326

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that AWS RDS Aurora Clusters have a feature called "backtracking" enabled. Backtracking allows users to navigate through the changes made to their database and revert back to any previous state without using a backup. This can be incredibly useful in situations where mistakes have been made or data has been lost. Not having this feature enabled could potentially result in data loss, increased recovery time in the event of an error, or the inability to recover data if a backup has not been recently made.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_rds_cluster
* *Arguments:* backtrack_window

To fix this issue, you need to enable backtracking on your RDS Aurora Clusters. You can do this by including the `backtrack_window` argument in your `aws_rds_cluster` resource. The `backtrack_window` parameter specifies the target backtrack window, in seconds. If not specified or set to 0, backtracking is disabled.

[source,go]
----
resource "aws_rds_cluster" "example" {
  cluster_identifier              = "example"
  engine                          = "aurora"
  master_username                 = "example"
  master_password                 = "example"
  db_subnet_group_name            = aws_db_subnet_group.example.name
  vpc_security_group_ids          = [aws_security_group.example.id]
  skip_final_snapshot             = true
  backtrack_window                = 43200 //set the value in seconds
  ...
}
----



---

## AWS RDS DB cluster is encrypted using default KMS key instead of CMK

**Prisma Cloud Policy ID:** 668068f4-3950-4acd-a565-b550095d6e22

**Checkov ID:** CKV_AWS_327

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying if an Amazon Relational Database Service (RDS) cluster is encrypted using a Key Management Service (KMS) Customer Master Key (CMK). Without this type of encryption, the stored data is not protected against unwanted access or potential security risks. This could lead to data breaches or unauthorized disclosures which can result in regulatory sanctions and loss of customer trust. Therefore, it's important to ensure that the data stored within RDS clusters is encrypted for paramount security measures.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_rds_cluster
* *Arguments:* kms_key_id

To fix this issue, you need to ensure that your RDS clusters are encrypted using KMS CMKs. You can do it by adding the "kms_key_id" parameter to the "aws_rds_cluster" resource in your Terraform code. Here is an example of how to do it:

[source,hcl]
----
resource "aws_rds_cluster" "default" {
  cluster_identifier = "aurora-cluster-demo"
  availability_zones = ["us-west-2a", "us-west-2b", "us-west-2c"]
  database_name      = "mydb"
  master_username    = "foo"
  master_password    = "bar"
  backup_retention_period = 5
  preferred_backup_window = "07:00-09:00"
  kms_key_id = "arn:aws:kms:us-west-2:111122223333:key/abcd1234-a123-456a-a12b-a123b4cd56ef" // ensure to replace with your own KMS key ARN
}
----



---

## ALB is not configured with the defensive or strictest desync mitigation mode

**Prisma Cloud Policy ID:** 4f1cefe2-1d41-49d6-895b-edacb4fbcf54

**Checkov ID:** CKV_AWS_328

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking whether the Application Load Balancer (ALB) in AWS has been configured with defensive or strictest desync mitigation mode. The desync mitigation mode determines how the ALB handles mismatches between the request and the response sizes, which can be a potential cause for HTTP Desync attacks. The HTTP Desync attack can cause Distributed Denial of Service (DDoS) attacks, cache poisoning, and the theft of sensitive data. Therefore, having the ALB in a defensive or strictest mode helps in the mitigation of this potential risk by monitoring the size mismatches and acting accordingly. Thus, if the policy doesn't have this set, it implies a higher risk of vulnerability to HTTP Desync attacks.

### Fix - Buildtime

*Terraform*

* *Resource:* "aws_lb", "aws_alb", "aws_elb"
* *Arguments:* desync_mitigation_mode

To fix this issue, you should specify the `desync_mitigation_mode` to a value other than `monitor`. This setting should be set to either `defensive` or `strictest`. Here's an example of how you might do this:

[source,hcl]
----
resource "aws_lb" "example" {
  name               = "example"
  ...
  desync_mitigation_mode = "defensive"
  ...
}
----



---

## EFS Access Points are not enforcing a root directory

**Prisma Cloud Policy ID:** 131ed876-a8e2-4140-8da0-195e065a529e

**Checkov ID:** CKV_AWS_329

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that Amazon Elastic File System (EFS) access points are configured to enforce a root directory. If an EFS access point doesn't enforce setting a root directory, it may allow unrestricted access to all directories in the file system, leading to potential unauthorized data access or threats to data security. Therefore, not enforcing a root directory in EFS access points could pose a significant security risk.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_efs_access_point
* *Arguments:* root_directory.path

To fix this issue, you should define a root directory for the EFS access point. The root directory will enforce the access point to only allow the NFS client to access data within this root directory and not above it. This limits the scope of access and provides an added layer of security.

[source,go]
----
resource "aws_efs_access_point" "example" {
  file_system_id = aws_efs_file_system.example.id

  root_directory {
    path = "/example"
    
    creation_info {
      owner_gid = 1000
      owner_uid = 1000
      permissions = "755"
    }
  }
}
----



---

## User identity should be enforced by EFS access points

**Prisma Cloud Policy ID:** 4eb48cce-fb8c-4dc1-9edc-a6389ad271a6

**Checkov ID:** CKV_AWS_330

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is designed to ensure that access points for the Elastic File System (EFS) on AWS enforce a specific user identity. If EFS access points do not enforce user identity, it allows for the possibility that unauthorized individuals could gain access to sensitive data. This poses a significant security risk, especially for businesses dealing with confidential or personal information. Therefore, it is essential to implement measures for user identity enforcement to protect data and maintain secure EFS access points.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_efs_access_point
* *Arguments:* posix_user.gid

To fix this issue, you need to enforce a user identity in your EFS access points using the `posix_user` block within the `access_point` configuration settings. Define the user's ID, group ID, and the secondary group ID as shown in the following script:

[source,hcl]
----
resource "aws_efs_access_point" "test" {
  filesystem_id = aws_efs_file_system.test.id

  posix_user {
    uid = 1000
+   gid = 1000
  }  
}
----




---

## AWS Transit Gateway auto accept vpc attachment is enabled

**Prisma Cloud Policy ID:** c4f6f70c-3ed7-4c64-aab9-12349674fd36

**Checkov ID:** CKV_AWS_331

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy verifies whether Transit Gateways are configured not to automatically accept Virtual Private Cloud (VPC) attachment requests. Transit Gateways allow for the connection of multiple VPCs and on-premises networks in a single gateway. The issue arises when these gateways are set to automatically accept VPC attachment requests, as this could potentially allow unauthorized or unintended networks to connect to the gateway. This could therefore provide a malicious entity or user with access to all networks connected to the gateway, leading to a potential breach of security and loss of sensitive data. Therefore, Transit Gateways should be securely configured to manually review and accept VPC attachment requests.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_ec2_transit_gateway
* *Arguments:* auto_accept_shared_attachments

To fix the issue, you need to disable automatic acceptance of VPC attachment requests in your Terraform code. This can be done by setting the `"auto_accept_shared_attachments"` variable to `"disable"` in your AWS Transit Gateways configuration. Here is how to do this:

[source,hcl]
----
resource "aws_ec2_transit_gateway" "example" {
  description = "example"
  auto_accept_shared_attachments = "disable"
}
----



---

## ECS Fargate services are not ensured to run on the latest Fargate platform version

**Prisma Cloud Policy ID:** 8a5d6943-f4c7-449f-b61b-8d2b0901851b

**Checkov ID:** CKV_AWS_332

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Amazon Elastic Container Service (ECS) Fargate services are running on the most recent Fargate platform version. Not using the latest version of any software or platform can expose the system to several security vulnerabilities, as older versions may lack critical security patches and updates. Also, staying updated with the latest Fargate platform ensures you benefit from the improved performance, new features, and bug fixes provided by AWS in newer releases.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_ecs_service
* *Arguments:* launch_type

To fix this issue, the ECS Fargate service task definition must be configured to use the latest Fargate platform version. A sample is shown below:

[source,hcl]
----
resource "aws_ecs_service" "example" {
  name            = "example"
  cluster         = aws_ecs_cluster.example.id
  task_definition = aws_ecs_task_definition.example.arn
  launch_type     = "FARGATE"

  network_configuration {
    assign_public_ip = false
    subnets          = ["subnet-abcde012", "subnet-bcde012a"]
    security_groups  = [aws_security_group.example.id]
  }

  platform_version = "LATEST"
}
----

The "LATEST" value for the 'platform_version' configuration makes sure that the ECS Fargate service always use the latest Fargate platform version. This adoption of the latest version increases the security level of your infrastructure due to the newer versions always having fixes to vulnerabilities and enhancements in security configurations.



---

## AWS ECS services have automatic public IP address assignment enabled

**Prisma Cloud Policy ID:** 7947cd09-5ad5-4520-bd95-d9327219bb55

**Checkov ID:** CKV_AWS_333

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy verifies that Elastic Container Service (ECS) services do not automatically assign public IP addresses. The main risk of non-compliance with this policy is increased vulnerability. If ECS services are automatically assigned public IP addresses, it opens the possibility for unauthorized entities to interact with and potentially exploit these services. This can lead to data breaches, service interruptions, and other security incidents. Therefore, it's critical to ensure IP addresses aren't automatically publicly exposed to limit potential attack vectors and maintain the security of the services.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_ecs_service
* *Arguments:* network_configuration.assign_public_ip

In order to fix this issue, you need to ensure that the ECS services do not have public IP addresses assigned to them automatically. This can be done by setting the `assign_public_ip` attribute to `false` in the `aws_ecs_service` resource block.

[source,go]
----
resource "aws_ecs_service" "example" {
  name            = "example"
  cluster         = aws_ecs_cluster.example.id
  task_definition = aws_ecs_task_definition.example.arn

  network_configuration {
    subnets          = [aws_subnet.example.id]
    assign_public_ip = false
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.example.arn
    container_name   = "example"
    container_port   = 8080
  }
}
----

By setting the `assign_public_ip` attribute to `false`, the ECS services will not have public IP addresses automatically assigned to them. This makes the ECS services more secure as they can't be reached directly from the internet. They can only be accessed via the load balancer, providing an additional layer of security.



---

## AWS ECS task definition elevated privileges enabled

**Prisma Cloud Policy ID:** 869a1262-99f3-4d40-8207-3a80e4ba1dbd

**Checkov ID:** CKV_AWS_334

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy looks for Amazon Elastic Container Service (ECS) configurations where containers are set to run in privileged mode. Running containers in privileged mode is a security risk because it grants the container access to all the host system's devices. A compromised container could, therefore, inflict serious harm to the host system, including accessing sensitive data or disrupting system operations. For enhanced security, it's recommended that containers not be run as "privileged". This policy helps enforce this best practice, flagging any containers that are set to run with potentially excessive permissions.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_ecs_task_definition
* *Arguments:* container_definitions.privilege

To fix this issue, you'll need to specify the `privilege` flag in the AWS ECS task definition in the code to be `false`. The `privilege` flag controls whether all devices on the host can be accessed by the user inside the container which can be a severe security risk if exploited by a malicious actor.

[source,hcl]
----
resource "aws_ecs_task_definition" "task" {
  family                = "service"
  container_definitions = <<DEFINITION
  [
    {
      "name": "container",
      "image": "service:latest",
      "cpu": 10,
      "memory": 500,
      "essential": true,
+     "privilege": false
    }
  ]
DEFINITION
}
----



---

## ECS task definitions have their own unique process namespace or share the host's process namespace

**Prisma Cloud Policy ID:** aceb38e8-5863-41c9-9552-5afff4ccde08

**Checkov ID:** CKV_AWS_335

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking for Amazon Elastic Container Service (ECS) task definitions that are configured to share the host's process namespace. This is considered a bad or risky configuration because it could potentially allow a process within a container to gain unrestricted access to all processes running on the host system. This would breach the isolation barriers of containers, paving way for potential security threats such as unauthorized access and data leakages. Therefore, ECS task definitions should be configured with their own isolated process namespaces to uphold the security and integrity of the host system and other containers.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_ecs_task_definition
* *Arguments:* container_definitions.pidMode

To fix this issue, you need to declare `pid_mode` in the `aws_ecs_task_definition` resource, and do not set it to `host`.

[source,hcl]
----
resource "aws_ecs_task_definition" "fail" {
  family = "service"
  container_definitions = jsonencode([
    {
      name      = "first"
      image     = "service-first"
      cpu       = 10
      memory    = 512
      essential = true
      portMappings = [
        {
          containerPort = 80
          hostPort      = 80
        }
      ]
    },
    {
      name      = "second"
      image     = "service-second"
      cpu       = 10
      memory    = 256
      essential = true
      privilege = true
-     pidMode = "host"
      portMappings = [
        {
          containerPort = 443
          hostPort      = 443
        }
      ]
    }
  ])

  volume {
    name      = "service-storage"
    host_path = "/ecs/service-storage"
  }

  placement_constraints {
    type       = "memberOf"
    expression = "attribute:ecs.availability-zone in [us-west-2a, us-west-2b]"
  }
}
----



---

## AWS ECS task definition is not configured with read-only access to container root filesystems

**Prisma Cloud Policy ID:** b7ea61ce-89ad-43b0-8134-45e3b7f537eb

**Checkov ID:** CKV_AWS_336

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Elastic Container Service (ECS) containers are restricted to read-only access to root file systems. The policy's monitoring is primarily concerned with maintaining a high level of security for the system.

Allowing write access to the root file system can pose a high security risk. If a containerized application is compromised, it could enable an attacker to alter the root file system of the host machine, thus compromising the entire system or application. This could lead to significant data loss, system crashes, or a broader security breach. Therefore, it's essential to limit all ECS containers to read-only access to restrict the potential actions of a compromised container.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_ecs_task_definition
* *Arguments:* container_definitions.readonlyRootFilesystem

To fix the issue, you need to specify the `read_only` parameter for each one of your ECS containers in your terraform files. By setting this parameter to `true`, you guarantee that the ECS container will have read-only access to the root file system.

[source,hcl]
----
resource "aws_ecs_task_definition" "task_definition" {
  family                = "service"
  cpu                   = "256"
  memory                = "512"
  network_mode          = "awsvpc"
  requires_compatibilities = ["FARGATE"]
  execution_role_arn    = aws_iam_role.ecs_execution_iam_role.arn

  container_definitions = <<DEFINITION
  [
    {
      "name": "container",
      "image": "http://dockr.io/example:latest",
      "cpu": 256,
      "memory": 512,
      "essential": true,
      "networkMode": "awsvpc",
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "awslogs-example",
          "awslogs-region": "us-west-2",
          "awslogs-stream-prefix": "awslogs-example"
        }
      },
      "mountPoints": [
        {
          "sourceVolume": "my_volume",
          "containerPath": "/mnt/my_volume",
          "readOnly": true
        }
      ],
      "readonlyRootFilesystem": true
    }
  ]
  DEFINITION
}
----

The `readonlyRootFilesystem` attribute is set to true which restricts the writable access to the root file system. This is secure because it prevents the ECS containers from making changes to the root filesystem. This can be essential in preventing or minimizing damage caused by compromised containers.



---

## SSM parameters are not utilizing KMS CMK.

**Prisma Cloud Policy ID:** ddacd807-8ebd-4c4e-896a-05e3eb45133d

**Checkov ID:** CKV_AWS_337

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that AWS System Manager parameters are utilizing Key Management Service (KMS) customer-managed keys (CMK) for encryption. This policy is crucial for providing additional layers of security, as it ensures that all sensitive data processed and stored by System Manager parameters are protected by reliable encryption methods. Not complying with this policy means your SSM parameters are not fully protected, leading to potential data breaches and non-compliance with data protection regulations.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_ssm_parameter
* *Arguments:* key_id

To fix the issue, you should enable encryption for SSM (System Manager) parameters using KMS Customer Master Key (CMK). CMK allows you to have more flexibility around key management, including who can use the key and for what resources.

[source,hcl]
----
resource "aws_ssm_parameter" "example" {
  name  = "example"
  type  = "SecureString"
  value = "example_value"
  key_id = "arn:aws:kms:us-east-1:123456789012:key/abcd1234-a123-456a-a12b-a123b4cd56ef"
}
----

In the above code, the `aws_ssm_parameter` resource is configured to use a key from KMS (Key Management Service). The `key_id` attribute specifies the ARN (Amazon Resource Name) of the KMS key that should be used for encrypting the value of the parameter.



---

## AWS CloudWatch log groups retention set to less than 365 days

**Prisma Cloud Policy ID:** 5de329bf-6ea4-4bff-8e55-fb9e00adae7d

**Checkov ID:** CKV_AWS_338

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that CloudWatch log groups in AWS are set to retain logs for at least one year. Logging is a crucial aspect of maintaining a secure and reliable environment in systems. Logs can provide valuable insights into system operations, errors, access, usage patterns and potential security incidents. If a log group in CloudWatch is not configured to retain logs for a certain period of time, important data could be lost. In some cases, regulations and standards may also require logs to be retained for specific periods. Failing to retain logs for at least one year could hinder system troubleshooting, vulnerability detection, auditing, and compliance verification.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_cloudwatch_log_group
* *Arguments:* retention_in_days

To fix the issue, you should add a retention_in_days attribute to your aws_cloudwatch_log_group resource and set its value to at least 365 to retain logs for one year as follows:

[source,hcl]
----
resource "aws_cloudwatch_log_group" "example" {
  name = "example"

  retention_in_days = 365
}
----

This code is secure because it ensures CloudWatch Log Groups retain logs for at least one year, which is essential for audit and incident response purposes. AWS CloudWatch logs are important for troubleshooting and understanding the interactions between different internal services, and retaining these logs for an extended period is a good practice from a security perspective.



---

## EKS clusters are not running on a supported Kubernetes version

**Prisma Cloud Policy ID:** 337a8feb-f114-451c-b388-80c60761fdc8

**Checkov ID:** CKV_AWS_339

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying whether your EKS (Elastic Kubernetes Service) clusters are running on a supported version of Kubernetes. Running your clusters on an unsupported version can lead to potential security risks and compatibility issues. Unsupported versions might not have crucial security patches and updates, making them vulnerable to attacks. Furthermore, the latest features and improvements won't be available, potentially affecting performance and functionality. Thus, this policy helps maintain your systems' security and efficiency.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_eks_cluster
* *Arguments:* version

To fix this issue, you need to set the Kubernetes version for the EKS cluster in your Terraform configuration to a version that is currently supported by AWS. For example:

[source,go]
----
resource "aws_eks_cluster" "my_cluster" {
  name     = "my-cluster"
  role_arn = aws_iam_role.example.arn

  vpc_config {
    subnet_ids = ["${aws_subnet.example.id}"]
  }

  version = "1.27"
}
----

The above code specifies the Kubernetes version for the EKS cluster as 1.27, which is currently supported. Setting this explicitly ensures that the cluster will not accidentally be created with a version that is not supported by AWS. The "vpc_config" block specifies the networking configuration for the EKS cluster and is required for its creation. The "role_arn" attribute specifies the IAM role that EKS uses to perform actions on AWS.



---

## AWS Elastic Beanstalk environment managed platform updates are not enabled

**Prisma Cloud Policy ID:** 538a77e5-5565-4813-8adc-c074feba466d

**Checkov ID:** CKV_AWS_340

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is examining if managed platform updates are enabled for Elastic Beanstalk. Elastic Beanstalk is a platform as a service (PaaS) product from Amazon Web Services (AWS) that provides automated deployment and scaling features for applications. Ensuring platform updates are managed automatically is crucial for the overall security and performance of the applications running on the platform. 

Neglecting to enable these updates can cause potential security vulnerabilities due to outdated software or systems. As AWS regularly releases updates to improve the performance, stability, and security of the platform, these updates often contain important fixes for known issues or vulnerabilities. Therefore, if automatic updates are not enabled, the responsibility falls to the user to manually check and apply updates, which increases the risk of missing critical updates. This can result in high severity security risks, loss of data, and potential system downtime.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_elastic_beanstalk_environment
* *Arguments:* ManagedActionsEnabled

To fix this issue, you should enable managed platform updates. This will ensure that Elastic Beanstalk environment automatically updates instances with latest security patches and code updates.

[source,hcl]
----
resource "aws_elastic_beanstalk_environment" "example" {
  // Some other configurations 

  setting {
    namespace = "aws:elasticbeanstalk:managedactions"
    name      = "ManagedActionsEnabled"
    value     = "true"
  }
}
----



---

## AWS Auto Scaling group launch configuration configured with Instance Metadata Service hop count greater than 1

**Prisma Cloud Policy ID:** 897624ae-ff31-4270-bc71-1c8a36d84427

**Checkov ID:** CKV_AWS_341

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks if the Launch template in AWS (Amazon Web Services) has a metadata response hop limit greater than 1. The metadata response hop limit is a security setting that determines how many networking hops (steps) an EC2 instance metadata request can traverse. If this limit is set to a value greater than 1, it could allow an attacker to potentially intercept the request and gain access to sensitive information. So it's always safer to limit it to 1 to minimize vulnerabilities.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_launch_configuration, aws_launch_template
* *Arguments:* metadata_options.http_put_response_hop_limit

To fix the issue, you should enable the HttpPutResponseHopLimit on the AWS launch template and set it to 1. This limits the number of hops a metadata packet can take to 1, ensuring that the IMDSv1 is not reachable.

[source,hcl]
----
resource "aws_launch_template" "default" {
  name = "example"

  block_device_mappings {
    device_name = "/dev/sda1"
  }

  instance_market_options {
    market_type = "spot"
  }

  metadata_options {
    http_tokens = "required"
    http_put_response_hop_limit = 1
    }
}
----



---

## WAF rule does not have any actions

**Prisma Cloud Policy ID:** 4ee02b8b-632f-4db6-bebd-4e605859d1fa

**Checkov ID:** CKV_AWS_342

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy ensures that the Web Application Firewall (WAF) rule has any actions set. The absence of actions in a WAF rule could lead to potential security vulnerabilities. WAF rules are intended to block, allow, or monitor (count) web requests based on conditions that you define. If a WAF rule has no actions set, it wouldn't be able to perform its function, leaving the application exposed to potential security threats. Therefore, this policy checks that there are actions defined in the WAF rule, enhancing the application's security.

### Fix - Buildtime

*Terraform*

* *Resource:* 'aws_waf_web_acl', 'aws_wafregional_web_acl', 'aws_wafv2_web_acl', 'aws_wafv2_rule_group', 'aws_wafregional_rule_group', 'aws_waf_rule_group'
* *Arguments:* rule

To fix the issue, You need to specify an action block in your WAF rule. This specifies what to do if the criteria in the rule statement are met.

[source,hcl]
```
resource "aws_wafv2_rule_group" "example" {
  name        = "example"
  description = "Example of a managed rule."
  scope       = "REGIONAL"

  rule {
    name     = "rule1"
    priority = 1

    action {
      block {}
    }

    statement {
      geo_match_statement {
        country_codes = ["US"]
      }
    }
    
    visibility_config {
      cloudwatch_metrics_enabled = false
      metric_name                = "friendly-metric-name"
      sampled_requests_enabled   = false
    }
  }

  visibility_config {
    cloudwatch_metrics_enabled = false
    metric_name                = "friendly-metric-name"
    sampled_requests_enabled   = false
  }
}
```

This is secure because it configures the WAF rule to take action when a request matches the rule's criteria. It specifies to block the request, making sure to protect your AWS resources from harmful or unwanted traffic.



---

## Amazon Redshift clusters do not have automatic snapshots enabled

**Prisma Cloud Policy ID:** 66295923-266b-4da9-8eb0-cdfa3c4cd81d

**Checkov ID:** CKV_AWS_343

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is ensuring that Amazon Redshift clusters have automatic snapshots enabled. Snapshots are point-in-time copies of a database, and can be used to recover data if the database gets deleted or corrupted. Automatic snapshots specifically are snapshots that are automatically created by an automated system on a regular schedule.

The policy is checking for a specific setting, which is whether "automatic snapshots" is enabled or not. If this setting is turned off, then snapshots are not being automatically created, and you would need to manually create snapshots whenever you want to back up the database. This can be risky and time-consuming.

If this setting is not enabled, the risk would be losing substantial data in the event of a database failure or corruption. Without a recent snapshot to restore from, any changes made since the last manual snapshot would be lost.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_redshift_cluster
* *Arguments:* automated_snapshot_retention_period

To fix the issue, we need to make sure Amazon Redshift clusters have autopause enabled. We can do this by setting the `automated_snapshot_retention_period` attribute to a positive integer value, denoting the number of days to retain the automated snapshots.

[source,hcl]
----
resource "aws_redshift_cluster" "default" {
  cluster_identifier                  = "tf-redshift-cluster"
  database_name                      = "mydb"
  master_username                    = "foo"
  master_password                    = "Mustbe8characters"
  cluster_type                       = "multi-node"
  node_type                          = "dc1.large"
  number_of_nodes                    = 2
  automated_snapshot_retention_period = 1 // set to a positive integer
}
----

The above code ensures the Redshift cluster will have automated snapshots enabled, keeping a daily backup. The recovery process will be straightforward, minimizing the risk of lost data. The `automated_snapshot_retention_period` parameter is set to 1, indicating that each automatic snapshot should be kept for 1 day before it is deleted. It's good practice to have some form of automatic backup enabled for data recovery purposes.



---

## Network firewalls do not have deletion protection enabled

**Prisma Cloud Policy ID:** 944cf276-7948-4e13-ab4a-fc9e2dd78c31

**Checkov ID:** CKV_AWS_344

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Network firewalls have deletion protection enabled. It's crucial for maintaining the integrity and security of the system. If deletion protection is not enabled, there is potential risk that essential firewall settings could be accidentally or maliciously deleted leading to an increased vulnerability to attacks. Therefore, this policy helps to safeguard critical network configurations against unintentional deletions.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_networkfirewall_firewall
* *Arguments:* delete_protection

To fix this issue, you need to enable deletion protection on your network firewalls. 

In AWS, you can achieve this by setting the `delete_protection` argument to `true` in the `aws_networkfirewall_firewall` resource block.

[source,hcl]
----
resource "aws_networkfirewall_firewall" "example" {
  name                = "example"
  firewall_policy_arn = aws_networkfirewall_firewall_policy.example.arn
  vpc_id              = aws_vpc.example.id
  subnet_mapping {
    subnet_id = aws_subnet.example.id
  }
  delete_protection = true
}
----


---

## Network firewall encryption does not use a CMK

**Prisma Cloud Policy ID:** fe8abe8d-d8e4-4aae-a0f5-fb1d3eb495b2

**Checkov ID:** CKV_AWS_345

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that a Network firewall is using encryption via a Customer Master Key (CMK). If a Network firewall is not using a CMK for encryption, it can potentially leave the network vulnerable to unauthorized data access, breaches, and misuse of hosts inside the network. CMKs provide very high levels of security control including key rotation, key usage policies and audit trail, further facilitating secure and controlled access to the network. Thus, not implementing encryption via a CMK for Network firewall can have severe implications for network security.

### Fix - Buildtime

*Terraform*

* *Resource:* 'aws_networkfirewall_firewall', 'aws_networkfirewall_rule_group'
* *Arguments:* encryption_configuration.key_id

To fix the issue, you need to create a Customer Managed Key (CMK) and use it for Network Firewall encryption.

[source,hcl]
----
resource "aws_networkfirewall_firewall" "example" {
  name                = "example"
  ...
  encryption_configuration {
    key_id   = aws_kms_key.my_key.arn
  }
}
----



---

## Network Firewall Policy does not define an encryption configuration that uses a CMK

**Prisma Cloud Policy ID:** b96dbec2-c227-43a0-9bbb-fbecc2625016

**Checkov ID:** CKV_AWS_346

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is aimed at ensuring that a Network Firewall Policy includes an encryption configuration that employs a Customer Master Key (CMK). The absence or improper configuration of a CMK in a network firewall policy could lead to sub-optimal encryption of data, making it more vulnerable to unauthorized access, breaches, or leakage. This could compromise the security and integrity of the data, violating best practices for data protection and potentially non-compliance with regulations. Therefore, to maintain high security and data protection standards, it's essential to have an encryption configuration that utilizes a Customer Master Key.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_networkfirewall_firewall_policy
* *Arguments:* encryption_configuration.key_id

To fix this issue, you need to specify an encryption configuration that uses a Customer Managed Key (CMK) while defining your AWS Network Firewall Policy. Here's how you can do it:

[source,go]
----
resource "aws_networkfirewall_firewall_policy" "example" {
  name                  = "example_policy"
  ...
  encryption_configuration {
      key_id = aws_kms_key.example.arn
  }
}
----



---

## Neptune is not encrypted with KMS using a customer managed Key (CMK)

**Prisma Cloud Policy ID:** b3287f82-37f2-42f6-93aa-2943d0b77500

**Checkov ID:** CKV_AWS_347

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that the Amazon Neptune database is encrypted using a Customer Managed Key (CMK) from AWS Key Management Services (KMS). Neptune is a fast, reliable graph database service by AWS which makes it simple and efficient to build and run applications that operate with highly connected datasets. The main function of the policy is to ensure that the aforementioned database is encrypted for enhanced security.

Not implementing this policy is considered bad because it can expose sensitive data stored in the Neptune database. By using a CMK, the user has full control over the key access and usage, providing an additional layer of security and a greater control than the default Amazon-managed keys. Unencrypted data or data encrypted with less controlled keys can put data at risk from malicious attacks, and could potentially lead to legal or reputational damage if the data is confidential or personal.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_neptune_cluster
* *Arguments:* kms_key_arn

To fix this issue, you need to encrypt your Neptune database with a KMS Key by setting the `kms_key_arn` parameter in the `aws_neptune_cluster` resource block.

[source,go]
----
resource "aws_neptune_cluster" "default" {
  cluster_identifier  = "neptune-cluster-demo"
  engine              = "neptune"
  backup_retention_period = 5
  preferred_backup_window = "07:00-09:00"
  skip_final_snapshot = true
  iam_database_authentication_enabled = true 
  kms_key_arn = "arn:aws:kms:us-west-2:123456789012:key/abcd1234a1234deaa1234fgha12345678"
}
----



---

## AWS Access key enabled on root account

**Prisma Cloud Policy ID:** 88db4b66-4dec-48c0-9013-c7871d61b1c8

**Checkov ID:** CKV_AWS_348

**Severity:** HIGH

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

The policy checks that the IAM root user does not have Access Keys. The root user has the highest level of access to all the AWS resources and services. If Access Keys are attached to a root user, they can be used to make programmatic calls to AWS APIs. An unauthorized personnel can misuse this to gain full access to all AWS services and resources, potentially causing severe security breach. Hence, it is essential to ensure that IAM root user doesn't have Access keys to avoid any potential risks or compromises to the system's security.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_access_key
* *Arguments:* user

To fix this issue, you should remove any access keys associated with the IAM root user account. This can typically be done through the AWS Management Console. This approach is highly recommended as AWS root account is highly privileged and it's not recommended to use routinely.

[source,go]
----
resource "aws_iam_access_key" "fail" {
-    user = "root"
+    user = "someName"
}
----




---

## AWS EMR cluster is not enabled with local disk encryption

**Prisma Cloud Policy ID:** 271423dc-295f-40fb-8743-ec07f58e8761

**Checkov ID:** CKV_AWS_349

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy verifies whether the EMR (Elastic MapReduce) Cluster security configuration in AWS (Amazon Web Services) is set up to encrypt local disks. Not having an appropriate encryption for local disks exposes the data stored in them to potential attacks, breaches, or unauthorized disclosures. This encryption is critical to protect sensitive data and maintain the confidentiality and integrity of the information.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_emr_security_configuration
* *Arguments:* configuration.EncryptionConfiguration.EnableAtRestEncryption

To fix the issue, you should enable the local disk encryption in your EMR cluster configuration. You will need to specify the "SecurityConfiguration" property in your AWS EMR Cluster resource. This property should reference a Security Configuration resource that has "LocalDiskEncryptionConfiguration" enabled.

[source,go]
----
resource "aws_emr_security_configuration" "pass" {
  name = "emrsc_other"

  configuration = <<EOF
{
  "EncryptionConfiguration": {
    "AtRestEncryptionConfiguration": {
      "S3EncryptionConfiguration": {
        "EncryptionMode": "SSE-S3"
      },
      "LocalDiskEncryptionConfiguration": {
        "EnableEbsEncryption": true,
        "EncryptionKeyProviderType": "AwsKms",
        "AwsKmsKey": "arn:aws:kms:eu-west-2:680235478471:key/27b6fd31-ca6d-4c71-8dca-06ebd0f94174"
      }
    },
    "EnableInTransitEncryption": false,
    "EnableAtRestEncryption": true
  }
}
EOF
}
----

In the code above, the local disk encryption is set to be enabled by specifying the "EncryptionKeyProviderType" and "AwsKmsKey" properties in the "LocalDiskEncryptionConfiguration". This ensures that data stored in the local disks of instances in your EMR cluster is encrypted. The referenced KMS key is used for encryption, ensuring a secure key management process. This process reduces the risk of data compromise or loss by protecting it from unauthorized access which makes the code secure.



---

## Security configuration of the EMR Cluster does not ensure the encryption of EBS disks

**Prisma Cloud Policy ID:** 8f86afb7-27c2-48b4-9549-a1d0fac4deaa

**Checkov ID:** CKV_AWS_350

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that the security configuration for Amazon EMR (Elastic Map Reduce) Clusters is set to encrypt EBS (Elastic Block Store) disks. This is important because failing to encrypt EBS disks can expose sensitive data stored on them, thereby posing a potential security risk. Encryption converts the data into a code that is not easily decipherable by unauthorized users, thereby preventing unauthorized access to the data. Hence, it is crucial to ensure that EMR Cluster security configuration is set to encrypt EBS disks to safeguard the data and maintain data privacy and security.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_emr_security_configuration
* *Arguments:* configuration.EncryptionConfiguration.AtRestEncryptionConfiguration.LocalDiskEncryptionConfiguration.EnableEbsEncryption


[source,go]
----
resource "aws_emr_security_configuration" "pass" {
  name = "emrsc_other"

  configuration = <<EOF
{
  "EncryptionConfiguration": {
    "AtRestEncryptionConfiguration": {
      "S3EncryptionConfiguration": {
        "EncryptionMode": "SSE-S3"
      },
      "LocalDiskEncryptionConfiguration": {
        "EnableEbsEncryption": true,
        "EncryptionKeyProviderType": "AwsKms",
        "AwsKmsKey": "arn:aws:kms:eu-west-2:680235478471:key/27b6fd31-ca6d-4c71-8dca-06ebd0f94174"
      }
    },
    "EnableInTransitEncryption": false,
    "EnableAtRestEncryption": true
  }
}
EOF
}
----



---

## AWS EMR cluster is not enabled with data encryption in transit

**Prisma Cloud Policy ID:** 4a22f0e7-c3ea-46cc-a255-c155921e7b1f

**Checkov ID:** CKV_AWS_351

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking for whether the security configuration of an Elastic Map Reduce (EMR) Cluster in AWS is set up to encrypt data 'InTransit'. 

InTransit encryption is important for data security, especially when data is moving between nodes or between a node and the client. If this feature is not enabled, it leaves potential vulnerabilities for cyber attackers to intercept sensitive information during the transmission process. Hence, having data unencrypted 'InTransit' is considered a bad or risky practice that could potentially lead to data breaches or unauthorized data access. This policy helps ensure the security and privacy of the transmitted data.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_emr_security_configuration
* *Arguments:* configuration.EncryptionConfiguration.EnableInTransitEncryption

To fix the issue, you need to provide the security configuration details with encryption settings. In the security configuration, include the `"EnableInTransitEncryption": true` setting under `aws_emr_security_configuration` resource. Here is what that might look like:

[source,hcl]
----
resource "aws_emr_security_configuration" "tf_emr_security_config" {
  name = "emr_security_config"
  
  configuration = <<EOH
{
  "EncryptionConfiguration": {
    "AtRestEncryptionConfiguration": {
      "S3EncryptionConfiguration": {
        "EncryptionMode": "SSE-S3"
      },
      "LocalDiskEncryptionConfiguration": {
        "EncryptionKeyProviderType": "AwsKms",
        "AwsKmsKey": "${aws_kms_key.tf_emr.key_id}"
      }
    },
    "EnableInTransitEncryption": true,
    "InTransitEncryptionConfiguration": {
      "TLSCertificateConfiguration": {
        "CertificateProviderType": "PEM",
        "AwsKmsKey": "${aws_kms_key.tf_emr.key_id}"
      }
    }
  }
}
EOH
}
----



---

## NACL ingress allows all ports

**Prisma Cloud Policy ID:** 1b05c45c-e978-49ce-a734-56512f1d5fff

**Checkov ID:** CKV_AWS_352

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Network Access Control Lists (NACLs) in AWS do not allow ingress (incoming traffic) on all ports. This is a basic security measure aiming to reduce the potential exposure of your system. Allowing all ports for ingress can expose your system to unwanted or malicious traffic from any port, potentially opening the door for a cyber attack or system compromise. It's a good practise to limit the ports exposed to only those necessary for your system's operations to manage the security risks.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_network_acl_rule
* *Arguments:* from_port

To fix this issue, specify the ports whenever you are creating a NACL ingress rule. Avoid using "-1" or "0" as the 'from_port' or 'to_port' as these denote all ports.

[source,hcl]
----
resource "aws_network_acl_rule" "example" {
    network_acl_id = aws_network_acl.example.id
    rule_number = 200
    egress = false
    protocol = "tcp"
    rule_action = "allow"
    cidr_block = "0.0.0.0/0"
    from_port = 80
    to_port = 80
}
----



---

## RDS instances have performance insights disabled

**Prisma Cloud Policy ID:** 3d08fe94-01cc-4a5e-92b4-68d1a7c15231

**Checkov ID:** CKV_AWS_353

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to verify if RDS instances have performance insights enabled. Performance insights allow for an advanced database monitoring feature that makes it easy to diagnose and solve performance issues on Amazon RDS databases. If this feature is not enabled, the user may struggle to identify the cause of issues impacting the performance of their RDS instances. Inadequate monitoring could lead to extended downtime, inefficient use of resources and potential loss of data, all of which may have significant impacts on a business's operations and profitability. Therefore, it's a bad practice not to enable performance insights on RDS instances.

### Fix - Buildtime

*Terraform*

* *Resource:* 'aws_rds_cluster_instance', 'aws_db_instance'
* *Arguments:* performance_insights_enabled

To fix the issue, you should enable Performance Insights for your RDS instance in your terraform file. Here is how you can do it:

[source,hcl]
----
resource "aws_db_instance" "default" {
  allocated_storage    = 10
  engine               = "mysql"
  engine_version       = "5.7"
  instance_class       = "db.t2.micro"
  name                 = "mydb"
  username             = "foo"
  password             = "foobarbaz"
  parameter_group_name = "default.mysql5.7"
+ performance_insights_enabled = true
}
----



---

## RDS Performance Insights are not encrypted using KMS CMKs

**Prisma Cloud Policy ID:** 88823b2a-3bf2-4ecc-9a7a-0cd96f24abd4

**Checkov ID:** CKV_AWS_354

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that RDS Performance Insights, a feature that monitors database performance, are encrypted using Key Management Service Customer Master Keys (KMS CMKs) provided by AWS. If not properly encrypted, sensitive data related to database performance could potentially be accessed by unauthorized individuals. Inadequate encryption of this data could lead to a breach of security and the exposure of confidential information. Therefore, it's critical to use KMS CMKs for enhanced encryption and protection of such data.

### Fix - Buildtime

*Terraform*

* *Resource:* 'aws_rds_cluster_instance', 'aws_db_instance'
* *Arguments:* performance_insights_kms_key_id

To fix the issue, you need to enable encryption on RDS Performance Insights using KMS CMKs. This can be done by adding the `performance_insights_kms_key_id` attribute in your aws_db_instance block, where the value should be the ARN of your KMS key.

[source,hcl]
----
resource "aws_db_instance" "default" {
  allocated_storage           = 10
  engine                      = "mysql"
  engine_version              = "5.7"
  instance_class              = "db.t2.micro"
  name                        = "mydb"
  username                    = "foo"
  password                    = "foobarbaz"
  parameter_group_name        = "default.mysql5.7"
  performance_insights_enabled = true
  performance_insights_kms_key_id = "<KMS_KEY_ARN>"
}
----



---

## IAM policy document allows all resources with restricted actions

**Prisma Cloud Policy ID:** d9b86448-11a2-f9d4-74a5-f6fc590caeef

**Checkov ID:** CKV_AWS_355

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks IAM policies for statements that allow unrestricted resource access ('\*') for actions that can and should be restricted to specific resources. This behavior is potentially unsafe because it broadens the scope of access controls and increases the risk of unauthorized access.
Prisma Cloud checks the AWS documentation for IAM actions that can be restricted to a resource and recommends defining a specific resource rather than '\*'. For example, the s3:PutObject action can be restricted to a specific S3 bucket instead of allowing uploads to any S3 bucket using '\*'. It is best security practice to define granular permissions to each user access, as unrestricted access can lead to unwanted manipulations or data breaches. Therefore, it is recommended to specify restrictions and assign minimum necessary access rights.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_policy
* *Arguments:* policy

Review your IaC IAM policies to identify if any resources are set to "\*" that can be restricted, which grants full access to all resources of that type. For each identified statement, replace "\*" with the specific Amazon Resource Names (ARNs) corresponding to the resources users or roles actually need access to.

The following Terraform code example describes how to define specific resources in the Resource field of the Statement block, replacing "\*". 

[source,go]
----
resource "aws_iam_policy" "example" {
  name        = "test_policy"
  path        = "/"
  description = "My test policy"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = [
          "states:CreateStateMachine",
        ]
        Effect   = "Allow"
-        Resource = "*"
+        Resource = "arn:aws:<resource_type>:::<myresource>"
      },
    ]
  })
}
----



---

## Data source IAM policy document allows all resources with restricted actions

**Prisma Cloud Policy ID:** e6549da7-fe94-44b8-9957-84770f3e790b

**Checkov ID:** CKV_AWS_356

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks IAM policies for statements that allow unrestricted resource access ('\*') for actions that can and should be restricted to specific resources. This behavior is potentially unsafe because it broadens the scope of access controls and increases the risk of unauthorized access.
Prisma Cloud checks the AWS documentation for IAM actions that can be restricted to a resource and recommends defining a specific resource rather than '\*'. For example, the s3:PutObject action can be restricted to a specific S3 bucket instead of allowing uploads to any S3 bucket using '\*'. It is best security practice to define granular permissions to each user access, as unrestricted access can lead to unwanted manipulations or data breaches. Therefore, it is recommended to specify restrictions and assign minimum necessary access rights.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_iam_policy_document
* *Arguments:* statement

Review your IaC IAM policies to identify if any resources are set to "\*" that can be restricted, which grants full access to all resources of that type. For each identified statement, replace "\*" with the specific Amazon Resource Names (ARNs) corresponding to the resources users or roles actually need access to.

The following Terraform code example describes how to define specific resources in the Resource field of the Statement block, replacing "\*". 

[source,go]
----
data "aws_iam_policy_document" "example" {
  statement {
    sid = "samplePassRole"

    effect = "Allow"

    actions = [
      "s3:PutObject",
      "s3:GetObject",
      "s3:DeleteObject"
    ]

    resources = [
-      "*",
+      "arn:aws:s3:::my_bucket/my_object"
    ]
  }
}
----



---

## Transfer server does not force secure protocols.

**Prisma Cloud Policy ID:** 0d78b561-423d-455a-adb7-c33891490da2

**Checkov ID:** CKV_AWS_357

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that the Transfer Server only allows secure protocols. The reason why this is crucial is because insecure protocols can be exploited to potentially access sensitive data, perform unauthorized actions, or compromise the system. Unsecure protocols are more vulnerable to cyber attacks like eavesdropping, man-in-the-middle attacks, and injection attacks. By ensuring the use of secure protocols, the network communication is encrypted and safeguarded from potential breaches. It's an important factor in maintaining the confidentiality, integrity, and availability of data and services.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_transfer_server
* *Arguments:* protocols

To fix this issue, you need to ensure that the given AWS Transfer Server only allows secure protocols.

[source,go]
----
resource "aws_transfer_server" "example" {
  endpoint_type     = "VPC"
  endpoint_details {
    vpc_id = aws_vpc.example.id
  
    subnet_ids = [
      aws_subnet.example1.id,
      aws_subnet.example2.id,
    ]
  }

  identity_provider_type = "SERVICE_MANAGED"
+ protocols              = ["SFTP"]
  logging_role           = aws_iam_role.example.arn
}
----

The above Terraform code is secure because it configures the AWS Transfer Server to only use the SFTP protocol, which is a secure protocol. This guarantees that any data transferred will be encrypted and secured against potential eavesdropping attacks.



---

## AWS Neptune Cluster not configured with IAM authentication

**Prisma Cloud Policy ID:** 6707ee28-06c8-45a9-8caf-ecc0df8d62d2

**Checkov ID:** CKV_AWS_359

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking if Neptune DB clusters in an AWS environment have IAM database authentication enabled. IAM stands for Identity and Access Management, which is a web service that helps control access to AWS resources. IAM authentication facilitates secure access management to the database because it eliminates the need to share and store database credentials. If it's not enabled, it may expose the database to unauthorized access, potentially leading to data breaches or manipulations. Hence, it's bad practice if IAM database authentication is not enabled.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_neptune_cluster
* *Arguments:* iam_database_authentication_enabled

To fix this issue, you need to enable IAM database authentication for your Neptune DB clusters.

[source,hcl]
----
resource "aws_neptune_cluster" "default" {
  cluster_identifier = "neptune-cluster-demo"
  iam_database_authentication_enabled = true
  ...
  tags = {
    Name = "default"
    Environment = "production"
  }
}
----

In the above fix, the parameter `iam_database_authentication_enabled` is set to `true` for the Neptune DB cluster. This means that IAM Database Authentication is enabled, making usage of database user credentials unnecessary. IAM roles can control who can connect and access the database, boosting security by reducing exposure of database credentials and providing inbuilt features like credential rotation.



---

## AWS DocumentDB clusters have backup retention period less than 7 days

**Prisma Cloud Policy ID:** 93cb90e8-34c5-4906-bd46-aea61371f54c

**Checkov ID:** CKV_AWS_360

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Amazon DocumentDB (DocDB) instances have a sufficient backup retention period. The backup retention period refers to the duration for which automated backups of DB instances are stored. Having an inadequate backup retention period can be detrimental in situations where data recovery is necessary. For instance, in cases of accidental deletion, data corruption, or even data tampering, backups play a significant role. If the backup retention period is too short, there might not be a valid backup available when it's most needed, leading to potential data loss. Therefore, this policy checks for and ensures that there is a substantial backup retention period for DocDB instances.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_docdb_cluster
* *Arguments:* backup_retention_period

To fix this issue, you should configure your DocDB to have a backup retention period that is adequate for your business continuity and disaster recovery requirements. You should provide a `backup_retention_period` in the `aws_docdb_cluster` resource that is above 7 as shown below:

[source,go]
----
resource "aws_docdb_cluster" "default" {
  cluster_identifier      = "my-docdb-cluster"
  master_username         = "foo"
  master_password         = "bar"
  backup_retention_period = 35
}
----


*CloudFormation*

To mitigate this issue, ensure that the `BackupRetentionPeriod` property in the `AWS::DocDB::DBCluster` resource is set to at least 7 days.

Example:

[source,json]
----
{
  "Resources": {
    "MyDocDBCluster": {
      "Type": "AWS::DocDB::DBCluster",
      "Properties": {
        "BackupRetentionPeriod": 35,
        ...
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyDocDBCluster:
    Type: AWS::DocDB::DBCluster
    Properties:
      BackupRetentionPeriod: 35
      ...
----


---

## AWS Neptune DB clusters have backup retention period less than 7 days

**Prisma Cloud Policy ID:** 349233fb-7d41-42b4-8058-90538b2964fb

**Checkov ID:** CKV_AWS_361

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether a Neptune DB cluster in AWS (Amazon Web Services) has automated backups enabled and if these backups have an appropriate retention period. A backup is a copy of data that can be used to restore and recover data in the event of a failure or loss. The retention period refers to the length of time that backups are retained or kept. 

The reason why this policy is important is that if automated backups are not enabled or do not have an adequate retention period, there could be a significant risk to the organization. Backups provide a safeguard against data loss, corruption or accidental deletion. Insufficient retention could lead to a situation where essential data cannot be restored because the backup has been discarded. Therefore, neglecting the importance of proper backup strategies could lead to detrimental effects on the business, from downtime to legal or compliance issues.

### Fix - Buildtime

*Terraform*

To fix this issue, ensure that the `backup_retention_period` property in the `aws_neptune_cluster` resource is set to at least 7 days.

[source,go]
----
resource "aws_neptune_cluster" "default" {
  ...
  backup_retention_period = 7
}
----

*CloudFormation*

To fix this issue, ensure that the `BackupRetentionPeriod` property in the `AWS::Neptune::DBCluster` resource is set to at least 7 days.

Example:

[source,yaml]
----
Resources:
  MyNeptuneDBCluster:
    Type: AWS::Neptune::DBCluster
    Properties:
      BackupRetentionPeriod: 7
      ...
----



---

## Clusters of Neptune DB do not replicate tags to snapshots

**Prisma Cloud Policy ID:** 52cf3523-455a-4e5a-acc6-489381e876a3

**Checkov ID:** CKV_AWS_362

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking if Neptune DB clusters within an AWS environment are configured to copy tags to snapshots. Tags are used for various purposes including cost tracking, operations, and security. They carry valuable metadata that explains the purpose, owner, or criticality of a snapshot.

If Neptune DB clusters are not configured to copy tags to snapshots, these valuable metadata will be lost during the process. Any automated or manual processes depending on this information for decision making (such as disaster recovery action, cost allocation, etc.) could therefore be disrupted or incorrect. This is why maintaining tag information in snapshots is considered a good practice.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_neptune_cluster
* *Arguments:* copy_tags_to_snapshot

To fix this issue, add the `copy_tags_to_snapshot` parameter to your Neptune cluster configuration and set its value to `true`. This will ensure that all tags on the DB clusters are copied to any AWS-managed backup snapshots when they're created.

[source,hcl]
```
resource "aws_neptune_cluster" "example" {
  cluster_identifier  = "example"
  engine              = "neptune"
  backup_retention_period = 5
  preferred_backup_window = "07:00-09:00"
  skip_final_snapshot = true
  apply_immediately   = true
  iam_database_authentication_enabled = true 
  copy_tags_to_snapshot = true 
}
```

The above code sets `copy_tags_to_snapshot` to true, this means any AWS Managed backup snapshots will also include the tags present on the DB cluster, which is useful for cost tracking or access control purposes.



---

## Runtime of Lambda is deprecated

**Prisma Cloud Policy ID:** a428cdf6-2a48-4a84-99e9-8d61f58484b1

**Checkov ID:** CKV_AWS_363

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to make sure that the runtime used for Lambda is not deprecated. Lambda is an AWS service which lets you run your code without provisioning or managing servers. A runtime in this context refers to the programming language environment in which your code will be executed. 

Using deprecated runtimes can be problematic for several reasons. Deprecated runtimes may no longer receive security updates, leaving your code vulnerable to newly discovered security threats. Additionally, deprecated runtimes might not support the latest language features, and can result in compatibility issues with other software in your stack. Using outdated runtimes can also lead to increased maintenance costs and technical debt as the runtime becomes further out of date.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_lambda_function
* *Arguments:* runtime

To fix this issue, you must define your AWS Lambda function with a current, supported runtime. Deprecated runtimes are not maintained and may contain vulnerabilities.

Assuming you had originally defined your Lambda function with a deprecated runtime using Terraform, like the following:

[source,go]
----
resource "aws_lambda_function" "lambda_function" {
  ...
-  runtime  = "nodejs8.10" 
+  runtime  = "nodejs18.x"
}
----

 
*CloudFormation*

To fix this issue, ensure that the `Runtime` property in the `AWS::Lambda::Function` or `AWS::Serverless::Function` resource is set to a supported runtime that is not deprecated.

Example:

[source,json]
----
{
  "Resources": {
    "MyLambdaFunction": {
      "Type": "AWS::Lambda::Function",
      "Properties": {
        ...
        "Runtime": "nodejs18.x",  # Ensure to use a supported runtime
        ...
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyServerlessFunction:
    Type: AWS::Serverless::Function
    Properties:
      ...
      Runtime: nodejs18.x  # Ensure to use a supported runtime
----


---

## Permissions delegated to AWS services for AWS Lambda functions are not limited by SourceArn or SourceAccount

**Prisma Cloud Policy ID:** 75538f52-55ae-4326-8fda-bd36a80d9aa8

**Checkov ID:** CKV_AWS_364

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan, CloudFormation

### Description

This policy ensures that AWS Lambda function permissions delegated to AWS services are restricted by `SourceArn` or `SourceAccount`. This helps prevent unauthorized access and limits the scope of permissions granted to Lambda functions.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_lambda_permission
* *Arguments:* principal

To fix this issue, you need to ensure that AWS Lambda function permissions delegated to AWS services are limited by SourceArn or SourceAccount. This adds an additional layer of security by explicitly stating where the permissions are coming from.

[source,go]
----
resource "aws_lambda_permission" "with_sns" {
  statement_id  = "AllowExecutionFromSNS"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.example.function_name
  principal     = "sns.amazonaws.com"
+  source_arn    = aws_sns_topic.example.arn
}
----

The above code is secure because it explicitly defines the source of the permissions using the source_arn attribute. This prevents malicious entities from granting themselves permissions to the Lambda function. The attribute source_arn limits the delegation of the permission to the supplied resource, preventing resources outside of the supplied ARN from invoking the Lambda Function.


*CloudFormation*

To mitigate this issue, ensure that the `AWS::Lambda::Permission` resource includes the `SourceArn` or `SourceAccount` property to limit the permissions delegated to AWS services.

Example:

[source,json]
----
{
  "Resources": {
    "MyLambdaPermission": {
      "Type": "AWS::Lambda::Permission",
      "Properties": {
        "Action": "lambda:InvokeFunction",
        "FunctionName": "MyFunction",
        "Principal": "sns.amazonaws.com",
+        "SourceArn": "arn:aws:sns:us-east-1:123456789012:MyTopic"
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyLambdaPermission:
    Type: AWS::Lambda::Permission
    Properties:
      Action: lambda:InvokeFunction
      FunctionName: MyFunction
      Principal: sns.amazonaws.com
+      SourceArn: arn:aws:sns:us-east-1:123456789012:MyTopic
----


---

## TLS not enforced in SES configuration set

**Prisma Cloud Policy ID:** da19b3af-cfca-4e08-af38-07fca6e98ae6

**Checkov ID:** CKV_AWS_365

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether the Simple Email Service (SES) Configuration configured in AWS enforces Transport Layer Security (TLS). TLS plays a crucial role in safeguarding the confidentiality and integrity of transmitted data, especially in emails. Not enforcing TLS can potentially expose data to risks such as interception and manipulation.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_ses_configuration_set
* *Arguments:* delivery_options.tls_policy

To fix this issue, modify your AWS Simple Email Service (SES) configurations to ensure the enforcement of Transport Layer Security (TLS) usage.

[source,go]
----
resource "aws_ses_configuration_set" "example" {
  ...

  delivery_options {
    tls_policy = "Require"
  }
}
----

The revised Terraform code above implements TLS enforcement in the SES configuration set, guaranteeing secure transmission for all outgoing emails. By setting `tls_policy` to `"Require"`, AWS SES will only deliver emails through connections encrypted with TLS. Any attempt to deliver emails over unencrypted SSL/TLS connections will be rejected.



---

## AWS Cognito identity pool allows unauthenticated guest access

**Prisma Cloud Policy ID:** 3626a6d9-d55e-48b2-ae4c-2453ab65ff88

**Checkov ID:** CKV_AWS_366

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

This policy checks whether AWS Cognito identity pools allows unauthenticated guest access. Guest access poses a security risk as it could enable unauthorized individuals to access sensitive data or functionality. Disabling guest access helps maintain system and data security.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_cognito_identity_pool
* *Arguments:* allow_unauthenticated_identities

To fix this issue:

Set the `allow_unauthenticated_identities` property is set to false within the `aws_cognito_identity_pool` resource, as displayed in the example below.

[source,go]
----
resource "aws_cognito_identity_pool" "example" {
  ...
+  allow_unauthenticated_identities = false
}
----

*CloudFormation*

* *Resource:* AWS::Cognito::IdentityPool
* *Arguments:* Properties/AllowUnauthenticatedIdentities

To fix this issue:

Set the `AllowUnauthenticatedIdentities` property within the `AWS::Cognito::IdentityPool` resource to false in your CloudFormation template, as displayed in the example below.

[source,yaml]
----
Resources:
  Pass:
    Type: AWS::Cognito::IdentityPool
    Properties:
      ...
+      AllowUnauthenticatedIdentities: False
----



---

## AWS Sagemaker data quality job not encrypting model artifacts with KMS

**Prisma Cloud Policy ID:** 9ce055f8-7939-4888-9bb7-544605c0a87a

**Checkov ID:** CKV_AWS_367

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

This policy checks whether Amazon SageMaker Data Quality Jobs leverage AWS Key Management Service (KMS) to encrypt model artifacts. Unencrypted model artifacts pose a significant security concern. Without encryption, sensitive information within your models could be exposed to malicious actors. This could lead to data breaches, compromising the integrity and confidentiality of the data used by your models. KMS provides a secure solution for managing encryption keys, ensuring the protection of your machine learning assets.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sagemaker_data_quality_job_definition
* *Arguments:* data_quality_job_output_config/kms_key_id

Encrypt your AWS SageMaker Data Quality Job output. Specify the KMS key in the data_quality_job_output_config block of your Terraform configuration file, as displayed in the example below.

[source,go]
----
resource "aws_sagemaker_data_quality_job_definition" "example" {
  ...

  data_quality_job_output_config {
+    kms_key_id = "arn:aws:kms:us-west-2:123456789012:key/my-existing-kms-key-id"
    ...
  }

  ...
}
----


*CloudFormation*

* *Resource:* AWS::SageMaker::DataQualityJobDefinition
* *Arguments:* Properties/DataQualityJobOutputConfig/KmsKeyId

Encrypt your AWS SageMaker Data Quality Job output. Specify the KMS key in the DataQualityJobOutputConfig block of your CloudFormation configuration file, as displayed in the example below.

[source,yaml]
----
...
  AWSTemplateFormatVersion: '2010-09-09'
  ...
  MyDataQualityJobDefinitionPass:
    Type: "AWS::SageMaker::DataQualityJobDefinition"
    Properties:
      ...
      DataQualityJobOutputConfig:
+        KmsKeyId: "arn:aws:kms:us-west-2:123456789012:key/my-existing-kms-key-id"
    ...
----



---

## AWS Sagemaker Data Quality Job not using KMS to encrypt data on attached storage volume

**Prisma Cloud Policy ID:** d9fd5ad2-b0ce-44e4-98c8-242499c852ee

**Checkov ID:** CKV_AWS_368

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

This policy checks whether Amazon SageMaker Data Quality Jobs leverage AWS Key Management Service (KMS) to encrypt data on the attached storage volume. KMS encryption is crucial to safeguard sensitive information as it encrypts data on storage volumes attached to the Sagemaker instance. This prevents unauthorized access and data breaches and helps ensure compliance with regulations requiring the protection of specific data types.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sagemaker_monitoring_schedule
* *Arguments:* job_resources/cluster_config/volume_kms_key_id

Provide a `volume_kms_key_id` attribute in your `aws_sagemaker_monitoring_schedule` of your Terraform configuration file to enable encryption using AWS KMS, as displayed in the example below.

[source,go]
----
resource "aws_sagemaker_data_quality_job_definition" "example" {
  ...
  job_resources {
    cluster_config {
      ...
+      volume_kms_key_id = "arn:aws:kms:us-west-2:123456789012:key/my-existing-volume-kms-key-id"
    }
  }
}
----

*CloudFormation*

* *Resource:* AWS::SageMaker::DataQualityJobDefinition
* *Arguments:* JobResources/ClusterConfig/VolumeKmsKeyId

Provide a `VolumeKmsKeyId` attribute in your `AWS::SageMaker::DataQualityJobDefinition` of your CloudFormation configuration file, as displayed in the example below.

[source,yaml]
----
  MyDataQualityJobDefinitionPass:
    Type: "AWS::SageMaker::DataQualityJobDefinition"
    Properties:
      ...
      JobResources:
        ClusterConfig:
          ...
          VolumeKmsKeyId: "arn:aws:kms:us-west-2:123456789012:key/my-existing-volume-kms-key-id"
----



---

## AWS Sagemaker Data Quality Job not encrypting communications between instances used for monitoring jobs

**Prisma Cloud Policy ID:** 404594b6-5d5e-4fab-a439-f6615572aed4

**Checkov ID:** CKV_AWS_369

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

This policy checks whether all communications between instances used for monitoring jobs in Amazon SageMaker Data Quality Jobs are encrypted. Encryption is crucial to safeguard sensitive information during transmission. Unencrypted data can be easily intercepted by unauthorized individuals, potentially leading to data breaches or other security incidents.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sagemaker_data_quality_job_definition
* *Arguments:* network_config/enable_inter_container_traffic_encryption

Ensure that the `network_config`` block includes the `enable_inter_container_traffic_encryption`` argument, and set this argument to `true`, as displayed in the example below. 

[source,go]
----
resource "aws_sagemaker_data_quality_job_definition" "job_definition" {
  job_definition_name = "data-quality-job-definition"
  ...
  network_config {
+    enable_inter_container_traffic_encryption = true
  }
}
----

*CloudFormation*

* *Resource:* AWS::SageMaker::DataQualityJobDefinition
* *Arguments:* Properties/NetworkConfig/EnableInterContainerTrafficEncryption

Ensure that the `NetworkConfig` block includes the `EnableInterContainerTrafficEncryption` argument in your CloudFormation configuration file, and that this argument is set to `True`, as displayed in the example below.

[source,yaml]
----
Resources:
  DataQualityJobDefinitionPass:
    Type: "AWS::SageMaker::DataQualityJobDefinition"
    Properties:
      ...
      NetworkConfig:
+        EnableInterContainerTrafficEncryption: True
----


---

## AWS SageMaker model does not use network isolation

**Prisma Cloud Policy ID:** 77949af0-d80d-4d7b-8a21-b34d13b96a1c

**Checkov ID:** CKV_AWS_370

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

This policy checks whether Amazon SageMaker models leverage network isolation. Network isolation restricts unauthorized network communication between computing resources, enhancing security. When enabled for SageMaker models, it ensures inference code runs in an internet-free environment, safeguarding your models and data sets from potential breaches. A violation of this policy indicates that the SageMaker model's network isolation is disabled, potentially exposing your models and data to security threats. Enabling network isolation strengthens your security posture and protects your valuable assets.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sagemaker_model
* *Arguments:* enable_network_isolation

Enable the network isolation parameter in your Terraform configuration for Amazon SageMaker models. This restricts unauthorized network access, strengthening your security posture.

[source,go]
----
resource "aws_sagemaker_model" "default" {
  ...
+  enable_network_isolation = true
}
----

*CloudFormation*

* *Resource:* AWS::SageMaker::Model
* *Arguments:* Properties/EnableNetworkIsolation

Enable the network isolation parameter within the AWS::SageMaker::Model resource in your CloudFormation template. This restricts unauthorized network access and strengthens your security posture.

[source,yaml]
----
Resources:
  SageMakerModelPass:
    Type: 'AWS::SageMaker::Model'
    Properties:
      ...
+      EnableNetworkIsolation: True
----


---

## AWS SageMaker Notebook Instance allows for IMDSv1

**Prisma Cloud Policy ID:** b74937ca-e6e5-463e-ac83-9476a90cac40

**Checkov ID:** CKV_AWS_371

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

This policy checks whether SageMaker Notebook Instances are configured to use Instance Metadata Service version 2 (IMDSv2). MDSv2 reduces security risks by requiring session-oriented requests, unlike the vulnerable IMDSv1 which is susceptible to server-side request forgery (SSRF) attacks and potential unauthorized access. This improves the overall security posture of your AWS resources.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sagemaker_notebook_instance
* *Arguments:* instance_metadata_service_configuration/minimum_instance_metadata_service_version

Ensure that the Amazon Sagemaker Notebook Instance is configured to only allow Instance Metadata Service Version 2 (IMDSv2), by setting the `minimum_instance_metadata_service_version` to `2`, as displayed in the example below.

[source,go]
----
resource "aws_sagemaker_notebook_instance" "my_notebook_instance_pass" {
  ...
  instance_metadata_service_configuration {
+    minimum_instance_metadata_service_version = "2"
  }
}
----

*CloudFormation*

* *Resource:* AWS::SageMaker::NotebookInstance
* *Arguments:* Properties/InstanceMetadataServiceConfiguration/MinimumInstanceMetadataServiceVersion

Ensure that the Amazon Sagemaker Notebook Instance is configured to only allow Instance Metadata Service Version 2 (IMDSv2), by setting the `MinimumInstanceMetadataServiceVersion` to `2`, as displayed in the example below.

[source,yaml]
----
Resources:
  Example:
    Type: "AWS::SageMaker::NotebookInstance"
    Properties:
      ...
      InstanceMetadataServiceConfiguration:
        MinimumInstanceMetadataServiceVersion: "2"
----


---

## AWS SageMaker Flow Definition does not use KMS for output configurations

**Prisma Cloud Policy ID:** 4092b020-4b1e-465d-a1ad-f38d8e88dfb3

**Checkov ID:** CKV_AWS_372

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

This policy checks whether Amazon SageMaker Flow Definitions leverage Key Management Service (KMS) for output configurations. Unencrypted outputs expose sensitive data, increasing the risk of unauthorized access and breaches. KMS ensures data security by encrypting it before storage and physically separating the storage of key material. This strengthens your security posture and adheres to data protection regulations.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_sagemaker_flow_definition
* *Arguments:* output_config/kms_key_id

Add a KMS key to your SageMaker Flow Definition output configurations, by defining a `kms_key_id` property in the `output_config` block of your AWS SageMaker Flow Definition.

[source,hcl]
----
resource "aws_sagemaker_flow_definition" "example" {
  ...
  output_config {
+    kms_key_id = "example"
  }
}
----



---

## Bedrock Agent not encrypted with Customer Master Key (CMK)

**Prisma Cloud Policy ID:** 80adab2a-8d30-4be5-b2db-caf0dceeae40

**Checkov ID:** CKV_AWS_373

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,Terraform Plan, CloudFormation

### Description

This policy detects whether the AWS Bedrock Agent is encrypted with a Customer Master Key (CMK) instead of default encryption. Using a CMK provides greater control over key management and reduces the risk of unauthorized access, thereby enhancing the data security managed by the Bedrock Agent.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_bedrockagent_agent
* *Arguments:* customer_encryption_key_arn

Encrypt the Bedrock Agent using a Customer Master Key by setting the `customer_encryption_key_ar`n parameter in your configuration file.

In this Terraform framework example, the `customer_encryption_key_arn`` parameter is added to the Bedrock Agent resource configuration, enabling the use of a Customer Master Key (CMK) for encryption.

[source,go]
----
resource "aws_bedrockagent_agent" "bedrock_agent_with_kms_key" {
  ...
+  customer_encryption_key_arn = aws_kms_key.example.arn
}
----


*CloudFormation*

* *Resource:* AWS::Bedrock::Agent
* *Arguments:* CustomerEncryptionKeyArn

In this CloudFormation framework example, the `customer_encryption_key_arn`` parameter is added to the Bedrock Agent resource configuration, enabling the use of a Customer Master Key (CMK) for encryption.

[source,yaml]
----
Resources:
  Pass:
    Type: AWS::Bedrock::Agent
    Properties:
      AgentName: test
+      CustomerEncryptionKeyArn: arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab
----


---

## AWS CloudFront web distribution with geo restriction disabled

**Prisma Cloud Policy ID:** a920a1a2-6856-4eb2-b2db-7aee4ce03f4c

**Checkov ID:** CKV_AWS_374

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The policy is checking whether AWS CloudFront web distributions have geographic restrictions enabled. This involves setting up geo restrictions to control access based on the geographic location of users attempting to access the content distributed by CloudFront.

Enabling geographic restrictions is important for maintaining control over where your content is accessible. This helps ensure compliance with regional legal and regulatory requirements while enhancing security by blocking access from regions irrelevant to your business or associated with potential malicious activity. By implementing geo restrictions, you can better protect your data and align with regional laws and policies.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_cloudfront_distribution
* *Arguments:* restrictions

Enable geo restriction for your AWS CloudFront distribution by including a restrictions block inside the aws_cloudfront_distribution resource. This block allows you to configure geo restrictions by specifying which countries are allowed or denied access.

This example demonstrates how to enable geo restriction for an AWS CloudFront distribution using Terraform.

[source,go]
----
resource "aws_cloudfront_distribution" "example" {
  ...
  restrictions {
    geo_restriction {
      restriction_type = "whitelist"  # Or "blacklist" depending on your use case
      locations        = ["US", "CA", "GB"] # Example of allowed countries
    }
  }
  ...
}
----



---

## AWS S3 bucket has global view ACL permissions enabled

**Prisma Cloud Policy ID:** 43c42760-5283-4bc4-ac43-a80e58c4139f

**Checkov ID:** CKV_AWS_375

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether AWS S3 buckets have global view ACL (Access Control List) permissions enabled. It aims to prevent buckets from being publicly accessible, which could occur if global read permissions are granted through its ACL settings.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_s3_bucket_acl
* *Arguments:* access_control_policy

Set your AWS S3 bucket ACL to private to avoid global view permissions. Do not use settings like public-read, public-read-write, or authenticated-read. Instead, use specific bucket policies and IAM roles to restrict access.

This example demonstrates how to modify your Terraform configuration to ensure the S3 bucket's ACL does not have global view ACL permissions.

[source,go]
----
resource "aws_s3_bucket_acl" "example" {
  ...
  access_control_policy {
    grant {
      grantee {
        type = "Group"
-        uri  = "http://acs.amazonaws.com/groups/global/AllUsers"
      }
      permission = "READ_ACP"
    }
}
---- 


---

## AWS Elastic Load Balancer with listener TLS/SSL is not configured

**Prisma Cloud Policy ID:** 836a7c8c-34c2-4861-be1e-df2f8cd27aab

**Checkov ID:** CKV_AWS_376

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether AWS Elastic Load Balancer (ELB) listeners are configured to use TLS/SSL (Transport Layer Security/Secure Sockets Layer) protocols. These protocols safeguard communication by encrypting data exchanged over the network, ensuring that data transmitted between clients and the load balancer remains secure and protected from unauthorized access.

Without TLS/SSL, transmitted data is vulnerable to interception, tampering, or unauthorized access by malicious actors, potentially leading to data breaches and the loss of sensitive information. Enforcing TLS/SSL on ELB listeners is essential to protect the integrity and confidentiality of data in transit, ensuring secure communication channels for applications.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_elb
* *Arguments:* instance_protocol

Specify the instance_protocol as HTTPS or SSL in your aws_elb resource configuration to ensure the AWS Elastic Load Balancer listener uses TLS/SSL.

In this example, the Terraform configuration is modified to set HTTPS or SSL as the protocol for the load balancer listener. This ensures that traffic between clients and the load balancer is encrypted.

[source,go]
----
resource "aws_elb" "example" {
  ...
  listener {
    instance_port     = 8000
-    instance_protocol = "http"
+    instance_protocol = "https"
    lb_port           = 80
    lb_protocol       = "http"
  }
}
----



---

## Route 53 domains do not have transfer lock protection

**Prisma Cloud Policy ID:** bfa63792-707d-42cf-ad0a-1f0021c445de

**Checkov ID:** CKV_AWS_377

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether Route 53 domains have transfer lock protection disabled. The transfer lock feature is important because it prevents unauthorized domain transfers to another registrar. When a domain is locked, it cannot be transferred without explicit permission from the domain owner, protecting against accidental or malicious domain hijacking. Without this protection, a domain could be transferred without the ownerâ€™s knowledge or approval, leading to potential service disruptions, loss of business, and security risks, especially for domains critical to business operations or brand presence.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_route53domains_registered_domain
* *Arguments:* transfer_lock

Set the `transfer_lock` attribute to `true` for each `aws_route53domains_registered_domain` resource to ensure that your Route 53 domains have transfer lock protection enabled. This security feature prevents unauthorized domain transfers.

In this example, transfer lock protection for an AWS Route 53 domain is enabled using a Terraform configuration.

[source,go]
----
resource "aws_route53domains_registered_domain" "example" {
   ...
+   transfer_lock = true
   ...
}
----



---

## AWS Load Balancer uses HTTP protocol

**Prisma Cloud Policy ID:** 85b8e37a-a9af-4954-b933-30cc29d11f36

**Checkov ID:** CKV_AWS_378

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,Terraform Plan

### Description

This policy detects whether AWS Load Balancer Target Groups or Listeners use the HTTP protocol. Using HTTP instead of HTTPS for load balancer communication can expose sensitive traffic to eavesdropping and compromise. It is a security best practice to always configure AWS Load Balancers to use HTTPS, which ensures data encryption in transit and prevents the exposure of sensitive information.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_lb_target_group, aws_alb_target_group, aws_lb_listener, aws_alb_listener
* *Arguments:* protocol

To remediate this issue, update the protocol attribute to use HTTPS instead of HTTP for the following AWS Load Balancer components: aws_lb_target_group, aws_alb_target_group, aws_lb_listener, and aws_alb_listener.

Example:

[source,go]
----
resource "aws_lb_target_group" "example" {
  ...
-  protocal    = "HTTP"
+  protocol    = "HTTPS"
}
----


---

## AWS S3 bucket not configured with secure data transport policy

**Prisma Cloud Policy ID:** 7b0df373-006a-40d6-9f3d-68e6ea0bdd5d

**Checkov ID:** CKV_AWS_379

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

To ensure secure data transport, configure your AWS S3 bucket to block public access or explicitly enforce aws:SecureTransport = true in your bucket policy. This ensures that all data transfers to and from the bucket use HTTPS, providing encryption and protecting the data from unauthorized access during transit.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_s3_bucket_acl
* *Arguments:* aws_s3_bucket_public_access_block, access_control_policy

To ensure secure data transport, configure your AWS S3 bucket to block public access or explicitly enforce `aws:SecureTransport = true` in your bucket policy. This ensures that all data transfers to and from the bucket use HTTPS, providing encryption and protecting the data from unauthorized access during transit.

The following example demonstrates how to configure an AWS S3 bucket policy in Terraform to enforce secure data transport by requiring HTTPS for all data transfers to and from the bucket.

[source,go]
----
resource "aws_s3_bucket_policy" "example" {
  ...
  policy = jsonencode({
    ...
    Statement = [
      {
        Sid       = "DenyInsecureTransport"
        Effect    = "Allow"
        Principal = "*"
        Action    = "s3:*"
        Resource = [
          aws_s3_bucket.example.arn
        ]
        Condition = {
          Bool = {
            "aws:SecureTransport" = "true"
          }
        }
      }
    ]
  })
}
----



---

## AWS Transfer Server not using latest Security Policy

**Prisma Cloud Policy ID:** 6efd413d-aa0e-4da6-af08-8df184e3b022

**Checkov ID:** CKV_AWS_380

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether an AWS Transfer Server is not configured to use the latest security policy, defined as one that is no older than 24 months. Security policies in AWS Transfer specify the encryption algorithms and protocols used during file transfers. Using outdated policies can be risky, as they may rely on deprecated or weaker encryption methods vulnerable to security threats. By ensuring that the latest security policy is applied, organizations can maintain strong encryption standards, enhance data protection, and adhere to best practices for secure communication, safeguarding sensitive data from unauthorized access and potential breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_transfer_server
* *Arguments:* security_policy_name

Set your AWS Transfer Server to use the latest security policy to secure data transfers. Associate each `aws_transfer_server` resource with the most recent `security_policy_name` to maintain high security standards.

In this example, the security policy for an AWS Transfer Server is updated to the latest version using Terraform.

[source,go]
----
resource "aws_transfer_server" "example" {
   ...
+  security_policy_name = "TransferSecurityPolicy-2024-01"
   ...
}
----



---

## AWS CodeGuru Reviewer repository association does not use a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 60205a28-8450-413c-a1e5-706f226cff79

**Checkov ID:** CKV_AWS_381

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,Terraform Plan

### Description

This policy detects whether AWS CodeGuru Reviewer repository associations use Customer Managed Key (CMK) for encryption. CMKs empower users with granular control over key management, including policy setting, usage permissions, and detailed monitoring of access and key rotations. Default encryption options may not provide the level of security and compliance required for sensitive environments. Enforcing the use of CMKs for AWS CodeGuru Reviewer repository associations enables organizations to maintain strict access control and auditing, strengthening overall security posture.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_codegurureviewer_repository_association
* *Arguments:* kms_key_details

To mitigate this issue, ensure that the `encryption_option` parameter in the `kms_key_details` block is set to `CUSTOMER_MANAGED_CMK`. This ensures that a CMK is used for encryption.

Example:

[source,go]
----
resource "aws_codegurureviewer_repository_association" "example" {
  ...
  kms_key_details {
+    encryption_option = "CUSTOMER_MANAGED_CMK"
  }
}
----


---

## AWS Security Group allows unrestricted egress traffic

**Prisma Cloud Policy ID:** dcc171fa-1582-4c80-a20e-ecad6e0c058f

**Checkov ID:** CKV_AWS_382

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,Terraform Plan

### Description

This policy detects whether AWS Security Groups allow unrestricted egress (outbound) traffic. Permitting unrestricted outbound traffic from your resources can increase the risk of data exfiltration and other security vulnerabilities. As a best practice, explicitly define egress rules in your Security Groups to limit outbound traffic to known and trusted destinations only.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_security_group
* *Arguments:* egress

To mitigate this issue, for Security Groups, explicitly define restricted outbound traffic rules within the egress block of your Terraform configuration.

Example:

[source,go]
----
resource "aws_security_group" "example" {
  ...
-  egress {
-    from_port   = 0
-    to_port     = 0
-    protocol    = "-1"
-    cidr_blocks = ["0.0.0.0/0"]
-  }

+  egress {
+    from_port   = 443
+    to_port     = 443
+    protocol    = "tcp"
+    cidr_blocks = ["10.0.0.0/16"]  # Restrict to known, trusted destination
+  }
}
----


---

## AWS Bedrock agent is not associated with Bedrock guardrails

**Prisma Cloud Policy ID:** a531ce58-18f2-439b-863f-601c3ac7f7c4

**Checkov ID:** CKV_AWS_383

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,Terraform Plan

### Description

This policy detects whether the AWS Bedrock agent is associated with Bedrock guardrails. Amazon Bedrock Guardrails provides crucial governance and compliance controls for generative AI applications, ensuring their safe and responsible use. Associating Guardrails with the Bedrock agent is essential for enforcing these controls, mitigating the risk of non-compliance and potentially harmful outputs. Not associating Guardrails may expose organizations to various risks, including generating biased, inappropriate, or harmful content. By linking Guardrails, organizations can implement safeguards and prevent unwanted behavior in model responses or user messages.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_bedrockagent_agent
* *Arguments:* guardrail_configuration.guardrail_identifier

To mitigate this issue, configure the `guardrail_configuration` block in your Terraform configuration to include a valid `guardrail_identifier` argument. This ensures that the appropriate guardrails are associated with the Bedrock agent.

Example:

[source,go]
----
resource "aws_bedrockagent_agent" "example" {
  ...
+  guardrail_configuration {
+    guardrail_identifier = "your-guardrail-id"  # Replace with a valid guardrail identifier
+  }
}
----


---

## Hard-coded secrets found in Parameter Store values

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_AWS_384

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation

### Description

This rule checks for hard-coded secrets within AWS Parameter Store values. Hard-coded secrets can pose significant security risks because they may expose sensitive information, such as API keys, passwords, or access tokens, directly in configuration files or code. If an attacker gains access to these secrets, they can exploit them to gain unauthorized access to systems, compromise data integrity, or initiate other malicious activities.

Ensuring that no hard-coded secrets exist helps maintain a secure environment by encouraging the use of more secure practices, such as environment variables, secret management tools, or vault services, which provide better protection and management for sensitive information.

### Fix - Buildtime

*CloudFormation*

Do not add plaintext secrets to your Parameter Store values in CloudFormation. Instead, consider using secrets management systems such as AWS Secrets Manager, or leverage environment variables for sensitive information. 

[source,yaml]
----
Resources:
-  FailAPIKey:
-    Type: 'AWS::SSM::Parameter'
-    Properties:
-      Name: '/myapp/api_key'
-      Type: 'String'
-      Value: 'hardcoded_secret_value'
----



---

## Potential WhoAMI name confusion attack exposure

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_AWS_386

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This rule checks for the potential misuse of cloud image names that could lead to confusion or malicious exploitation, specifically in the context of Amazon Web Services (AWS). The risk arises when an attacker might attempt to name their malicious images similarly to widely-used or trusted images, such as "ami-ubuntu," leading users to inadvertently select the harmful image instead of the legitimate one.

Allowing for such name collisions can facilitate social engineering attacks, as users might assume they are launching trusted images based on naming conventions rather than verifying the source or integrity of the image. This can compromise security and lead to unauthorized access or the deployment of malicious software, ultimately putting sensitive data and infrastructure at risk. It is crucial to ensure that image naming conventions are clear, unique, and well-documented to mitigate this risk.

### Fix - Buildtime

*Terraform*

To reduce the potential for WhoAMI cloud image name confusion attacks, ensure that the `name` attribute of your `aws_ami` resource is unique and descriptive or include an `owner`.

[source,go]
----
data "aws_ami" "fail1" {
+  owners = ["099720109477"]  # Owner added

  filter {
    name   = "name"
-    values = ["ubuntu/images/hvm-ssd/ubuntu-*-amd64-server"]  # "*" in name
+    values = ["ubuntu/images/hvm-ssd/ubuntu-20.04-amd64-server-20230517"]  # Specific version
  }
}
----



---

## AWS SQS queue access policy is overly permissive

**Prisma Cloud Policy ID:** bfe88196-dc6b-4c34-bda7-ef4b90942544

**Checkov ID:** CKV_AWS_387

**Severity:** INFO

**Subtype:** Build,Run

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies Simple Queue Service (SQS) queues that have an overly permissive access policy. It is highly recommended to have the least privileged access policy to protect the SQS queue from data leakage and unauthorized access.

For more details:
https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-basic-examples-of-sqs-policies.html

### Fix - Buildtime

*Terraform*

Ensure that the SQS queue policy does not allow public access by avoiding the use of wildcards (e.g., "*") in the policy without conditions.

[source,go]
----
resource "aws_sqs_queue" "example" {
  ...
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = "SQS:SendMessage"
        Resource = aws_sqs_queue.example.arn
-        Principal = "*"
+        Principal = {
+          AWS = "arn:aws:iam::123456789012:role/MyRole"
+        }
      }
    ]
  })
  ...
}
----


---

## AWS DynamoDB encrypted using AWS owned CMK instead of AWS managed CMK

**Prisma Cloud Policy ID:** e1322a56-1172-4034-a793-300c062b66d2

**Checkov ID:** CKV_AWS_119

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan, Serverless, CloudFormation

### Description

This rule detects whether DynamoDB tables are encrypted at rest and, if so, whether they are using a Customer Managed Key (CMK) for encryption, which provides an added layer of security, rather than the default AWS-owned keys. Encrypting DynamoDB tables with AWS KMS Customer Managed Keys (CMKs) enhances data security by giving you control over the encryption keys. This control enables detailed key management, including key rotation, key policies, and audit capabilities through CloudTrail. Therefore, ensuring DynamoDB tables are encrypted with KMS Customer Managed CMKs is crucial for sensitive data requiring stringent compliance and security standards.

### Fix - Buildtime

*Terraform*

To mitigate this issue, ensure the server_side_encryption configuration is enabled and specifies a KMS Customer Managed CMK.

[source,go]
----
resource "aws_dynamodb_table" "example" {
  ...
  server_side_encryption {
+   enabled     = true
+   kms_key_arn = aws_kms_key.example.arn
  }
}

resource "aws_kms_key" "example" {
  description = "KMS key for DynamoDB table encryption"
}
----


*CloudFormation*

To mitigate this issue, ensure the SSESpecification attribute specifies SSEEnabled as true and includes a KMSMasterKeyId pointing to a Customer Managed CMK.


[source,yaml]
----
Resources:
  SecureDynamoDBTable:
    Type: 'AWS::DynamoDB::Table'
    Properties:
      ...
      SSESpecification:
        SSEEnabled: true
+       KMSMasterKeyId: 'alias/YourKMSCMKAlias'  # Specify your KMS Customer Managed CMK ARN or Alias
----


---

## AWS Image Builder component not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** 60691c7d-48b5-4b19-8d4f-201f2a2d43b8

**Checkov ID:** CKV_AWS_180

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This is a simple check to ensure that Image builder component is using AWS key management - KMS to encrypt its contents.
To resolve add the ARN of your KMS or link on creation of the component.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_imagebuilder_component
* *Attribute:* kms_key_id - (Optional) Amazon Resource Name (ARN) of the Key Management Service (KMS) Key used to encrypt the component.


[source,go]
----
resource "aws_imagebuilder_component" "example" {
  data = yamlencode({
    phases = [{
      name = "build"
      steps = [{
        action = "ExecuteBash"
        inputs = {
          commands = ["echo 'hello world'"]
        }
        name      = "example"
        onFailure = "Continue"
      }]
    }]
    schemaVersion = 1.0
  })
  name     = "example"
  platform = "Linux"
  version  = "1.0.0"
  kms_key_id = "ckv_kms"
}
----


---

## AWS S3 Object Copy not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** 506e2eb5-671a-4282-9c32-746d4f0abe4e

**Checkov ID:** CKV_AWS_181

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This is a simple check to ensure that the S3 Object Copy is using AWS key management - KMS to encrypt its contents.
To resolve add the ARN of your KMS or link on creation of the cluster.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_object_copy
* *Attribute:* kms_key_id - (Optional) Specifies the AWS KMS Key ARN to use for object encryption.
This value is a fully qualified ARN of the KMS Key.


[source,go]
----
resource "aws_s3_object_copy" "test" {
  bucket = "destination_bucket"
  key    = "destination_key"
  source = "source_bucket/source_key"
+ kms_key_id = "aws_kms_key.foo.arn"


  grant {
    uri         = "http://acs.amazonaws.com/groups/global/AllUsers"
    type        = "Group"
    permissions = ["READ"]
  }
}
----


---

## AWS Doc DB not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** 49040160-0201-47a2-aa6e-4a6e3202d45a

**Checkov ID:** CKV_AWS_182

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This is a simple check to ensure that the DocDB is using AWS key management - KMS to encrypt its contents.
To resolve add the ARN of your KMS or link on creation of the cluster.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_docdb_cluster
* *Arguments:* kms_key_id - (Optional) The ARN for the KMS encryption key.
When specifying kms_key_id, storage_encrypted needs to be set to true.


[source,go]
----
resource "aws_docdb_cluster" "docdb" {
  cluster_identifier      = "my-docdb-cluster"
  engine                  = "docdb"
  master_username         = "foo"
  master_password         = "mustbeeightchars"
  backup_retention_period = 5
  preferred_backup_window = "07:00-09:00"
  skip_final_snapshot     = true
+ kms_key_id                        = "ckv_kms"
}
----


---

## AWS EBS Snapshot Copy not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** 0de4c4c3-9fca-4cff-9c0f-e2bcd220868e

**Checkov ID:** CKV_AWS_183

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This is a simple check to ensure that the EBS Snapshot copy is using AWS key management - KMS to encrypt its contents.
To resolve add the ARN of your KMS or link on creation of the snapshot.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ebs_snapshot_copy
* *Attribute:* kms_key_id - The ARN for the KMS encryption key.


[source,go]
----
resource "aws_ebs_snapshot_copy" "example_copy" {
  source_snapshot_id = aws_ebs_snapshot.example_snapshot.id
  source_region      = "us-west-2"
  + kms_key_id           = "ckv_kms"
  tags = {
    Name = "HelloWorld_copy_snap"
  }
}
----


---

## AWS Elastic File System (EFS) is not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** e6c0b945-77de-490c-adb8-d085a445550d

**Checkov ID:** CKV_AWS_184

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies Elastic File Systems (EFSs) which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your EFS data.
It gives you full control over the encrypted data.

////

### Fix - Runtime


AWS Console


AWS EFS Encryption of data at rest can only be enabled during file system creation.
So to resolve this alert, create a new EFS with encryption enabled with the customer-managed key, then migrate all required data from the reported EFS to this newly created EFS and delete reported EFS.
To create new EFS with encryption enabled, perform the following:

. Sign into the AWS console

. In the console, select the specific region from region drop down on the top right corner, for which the alert is generated

. Navigate to EFS dashboard

. Click on 'File systems' (Left Panel)

. Click on 'Create file system' button

. On the 'Configure file system access' step, specify EFS details as per your requirements and Click on 'Next Step'

. On the 'Configure optional settings' step, Under 'Enable encryption' Choose 'Enable encryption of data at rest' and Select customer managed key [i.e.
+
Other than (default)aws/elasticfilesystem] from 'Select KMS master key' dropdown list along with other parameters and Click on 'Next Step'

. On the 'Review and create' step, Review all your setting and Click on 'Create File System' button
+
To delete reported EFS which does not has encryption, perform the following:

. Sign into the AWS console

. In the console, select the specific region from region drop down on the top right corner, for which the alert is generated

. Navigate to EFS dashboard

. Click on 'File systems' (Left Panel)

. Select the reported file system

. Click on 'Actions' drop-down

. Click on 'Delete file system'

. In the 'Permanently delete file system' popup box, To confirm the deletion enter the file system's ID and Click on 'Delete File System
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_efs_file_system
* *Arguments:* encrypted


[source,go]
----
resource "aws_efs_file_system" "enabled" {
  creation_token = "example"
  kms_key_id = <kms key>
}
----


---

## AWS Kinesis streams encryption is using default KMS keys instead of Customer's Managed Master Keys

**Prisma Cloud Policy ID:** 1c49c569-2e69-4f8d-a2cf-9d5e9123109b

**Checkov ID:** CKV_AWS_185

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the AWS Kinesis streams which are encrypted with default KMS keys and not with Master Keys managed by Customer.
It is a best practice to use customer managed Master Keys to encrypt your Amazon Kinesis streams data.
It gives you full control over the encrypted data.

////

### Fix - Runtime


AWS Console



. Sign in to the AWS Console

. Go to Kinesis Service

. Select the reported Kinesis data stream for the corresponding region

. Under Server-side encryption, Click on Edit

. Choose Enabled

. Under KMS master key, You can choose any KMS other than the default (Default) aws/kinesis

. Click Save
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_kinesis_stream
* *Arguments:* kms_key_id


[source,go]
----
resource "aws_kinesis_stream" "pass" {
  ...
  kms_key_id      = aws_kms_key.sse_aws_kms_key_id.id
}
----


---

## AWS S3 bucket Object not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** 5d5127c5-9ff5-4c17-b26e-114650e4a20f

**Checkov ID:** CKV_AWS_186

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This is a simple check to ensure that the S3 bucket Object is using AWS key management - KMS to encrypt its contents.
To resolve add the ARN of your KMS or link on creation of the object.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_bucket_object
* *Attribute:* kms_key_id - (Optional) Specifies the AWS KMS Key ARN to use for object encryption.
This value is a fully qualified ARN of the KMS Key.


[source,go]
----
resource "aws_s3_bucket_object" "object" {
  bucket = "your_bucket_name"
  key    = "new_object_key"
  source = "path/to/file"
+ kms_key_id = "ckv_kms"

  # The filemd5() function is available in Terraform 0.11.12 and later
  # For Terraform 0.11.11 and earlier, use the md5() function and the file() function:
  # etag = "${md5(file("path/to/file"))}"
  etag = filemd5("path/to/file")
}
----


---

## AWS Sagemaker domain not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** 1414b690-a442-4a9c-9f59-91a507b42228

**Checkov ID:** CKV_AWS_187

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon SageMaker Feature Store enables you to create two types of stores: an online store or offline store.
The online store is used for low latency real-time inference use cases whereas the offline store is used for training and batch inference use cases.
When you create a feature group for online or offline use you can provide a AWS Key Management Service customer managed key to encrypt all your data at rest.
In case you do not provide a AWS KMS key then we ensure that your data is encrypted on the server side using an AWS owned AWS KMS key or AWS managed AWS KMS key.

### Fix - Buildtime


*Terraform* 


To fix this issue, ensure that the `kms_key_id` property in the `aws_sagemaker_domain` resource is set to a valid KMS key ARN or key ID.

[source,go]
----
resource "aws_sagemaker_domain" "example" {
  ...
  + kms_key_id = "ckv_kms"
}
----


*CloudFormation*

To fix this issue, ensure that the `KmsKeyId` property in the `AWS::SageMaker::NotebookInstance` or `AWS::SageMaker::Domain` resource is set to a valid KMS key ARN or key ID.

Example for a SageMaker Notebook Instance:

[source,yaml]
----
Resources:
  MySagemakerNotebookInstance:
    Type: AWS::SageMaker::NotebookInstance
    Properties:
      ...
      KmsKeyId: arn:aws:kms:us-west-2:123456789012:key/example-key-arn
      ...
----

Example for a SageMaker Domain:

[source,yaml]
----
Resources:
  MySagemakerDomain:
    Type: AWS::SageMaker::Domain
    Properties:
      ...
      KmsKeyId: arn:aws:kms:us-west-2:123456789012:key/example-key-arn
      ...
----


---

## AWS EBS Volume not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** 6fdb8007-7c47-4ff5-a95e-ef33c6bda476

**Checkov ID:** CKV_AWS_189

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon EBS automatically creates a unique AWS managed key in each Region where you store AWS resources.
This KMS key has the alias alias/aws/ebs.
By default, Amazon EBS uses this KMS key for encryption.
Alternatively, you can specify a symmetric customer managed key that you created as the default KMS key for EBS encryption.
Using your own KMS key gives you more flexibility, including the ability to create, rotate, and disable KMS keys.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ebs_volume
* *Attribute:* kms_key_id - (Optional) The ARN for the KMS encryption key.
When specifying kms_key_id, encrypted needs to be set to true.

NOTE: Terraform must be running with credentials which have the GenerateDataKeyWithoutPlaintext permission on the specified KMS key as required by the EBS KMS CMK volume provisioning process to prevent a volume from being created and almost immediately deleted.


[source,go]
----
resource "aws_ebs_volume" "example" {
  availability_zone = "us-west-2a"
  size              = 40
+ kms_key_id = "ckv_kms"
  tags = {
    Name = "HelloWorld"
  }
}
----


---

## AWS lustre file system not configured with CMK key

**Prisma Cloud Policy ID:** db822ebc-4618-4d2d-9ea0-e813bf4912a4

**Checkov ID:** CKV_AWS_190

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon FSx for Lustre uses a KMS key, either the AWS managed key for Amazon FSx or a custom KMS key, to encrypt and decrypt file system data.
All scratch FSx for Lustre file systems are encrypted at rest with keys managed by the service.
Data is encrypted using an XTS-AES-256 block cipher.
Data is automatically encrypted before being written to the file system, and is automatically decrypted as it is read.
The keys used to encrypt scratch file systems at-rest are unique per file system and destroyed after the file system is deleted.
For persistent file systems, you choose the KMS key used to encrypt and decrypt data, either the AWS managed key for Amazon FSx or a custom KMS key.
You specify which key to use when you create a persistent file system.
You can enable, disable, or revoke grants on this KMS key.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_fsx_windows_file_system
* *Arguments:* kms_key_id


[source,go]
----
resource "aws_fsx_windows_file_system" "example" {
  active_directory_id = aws_directory_service_directory.example.id
  kms_key_id          = aws_kms_key.example.arn
  storage_capacity    = 300
  subnet_ids          = [aws_subnet.example.id]
  throughput_capacity = 1024
}
----


---

## AWS Elasticache replication group not configured with CMK key

**Prisma Cloud Policy ID:** af6fb536-8fb7-4b60-a116-7fd9c5d5fd48

**Checkov ID:** CKV_AWS_191

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

ElastiCache for Redis offers default (service managed) encryption at rest, as well as ability to use your own symmetric customer managed AWS KMS keys in AWS Key Management Service (KMS).
Data stored on SSDs (solid-state drives) in data tiering enabled clusters is always encrypted by default.
However, when the cluster is backed up, the snapshot data is not automatically encrypted.
Encryption needs to be enabled on the snapshot.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_elasticache_replication_group
* *Attribute:* kms_key_id - (Optional) The ARN of the key that you wish to use if encrypting at rest.
If not supplied, uses service managed encryption.
Can be specified only if at_rest_encryption_enabled = true.


[source,go]
----
resource "aws_elasticache_replication_group" "example" {
  automatic_failover_enabled    = true
  availability_zones            = ["us-west-2a", "us-west-2b"]
  replication_group_id          = "tf-rep-group-1"
  replication_group_description = "test description"
  node_type                     = "cache.m4.large"
  number_cache_clusters         = 2
  parameter_group_name          = "default.redis3.2"
  port                          = 6379

  
  + kms_key_id = "arm:ckv"
  }
}
----


---

## AWS S3 bucket access control lists (ACLs) in use

**Prisma Cloud Policy ID:** cab6f1a5-f6c5-4caf-bf10-b0f3a29e90ea

**Checkov ID:** 

**Severity:** 

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon S3 Access Control Lists (ACLs) allow users to specify granular permissions on S3 objects. While they provide flexible permission options, they can also be a source of misconfigurations that could lead to unintended data exposure.

Enabling the bucket ownership controls with the `BucketOwnerEnforced` rule ensures that only the bucket owner has access to the S3 objects, thus effectively disabling any public ACL permissions. Ensuring that ACLs for S3 buckets are disabled reduces the risk of unintended data exposure, especially when there are multiple AWS accounts.

### Fix - Buildtime

*Terraform* 

* *Resource:* aws_s3_bucket_ownership_controls
* *Arguments:* rule.object_ownership

[source,go]
----
resource "aws_s3_bucket_ownership_controls" "example" {
  bucket = aws_s3_bucket.example.bucket

  rule {
+    object_ownership = "BucketOwnerEnforced"
  }
}
----


---

## AWS Kinesis streams are not encrypted using Server Side Encryption

**Prisma Cloud Policy ID:** 8fd3611b-3298-483c-a1ec-0df3fc1ded8d

**Checkov ID:** CKV_AWS_43

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon Kinesis Data Firehose is a streaming data pipeline service that can route messages to destinations such as S3, Redshift Elasticsearch and others.
It can also be used to transform data properties before streaming to a defined destination.
Kinesis provides server-side data encryption to protect sensitive information contained in the data stream.
We recommend you ensure that your Kinesis streams are encrypted using server-side encryption (SSE).

////

### Fix - Runtime


AWS Console


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Select Services and search for Kinesis.

. Under the Amazon Kinesis dashboard select Data Firehose from the left navigation panel.

. Select the Firehose Delivery System that needs to be verified and click on the Name to access the delivery stream.

. Select the Details tab and scroll down to Amazon S3 destination.
+
Check the Encryption value and if it's set to Disabled then the selected Firehose Delivery System data is not encrypted.

. Repeat steps 4 and 5 to verify another Firehose Delivery System.

. To enable the Encryption on selected Firehose Delivery System click on the Name to access the delivery stream.
+
Under the Details tab, click Edit to make the changes in Amazon S3 destination.

. Click Enable next to the S3 encryption to enable the encryption.

. Select the KMS master key from the dropdown list.
+
Select the (Default( aws/s3 )) KMS key or an AWS KMS Customer Master Key (CMK).

. Click Save.
+
A Successfully Updated message appears.


CLI Command


Enables or updates server-side encryption using an AWS KMS key for a specified stream.


[source,shell]
----
{
 "aws kinesis start-stream-encryption \\
    --encryption-type KMS \\
    --key-id arn:aws:kms:us-west-2:012345678912:key/a3c4a7cd-728b-45dd-b334-4d3eb496e452 \\
    --stream-name samplestream",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_kinesis_stream
* *Arguments:* encryption_type - (Optional) The encryption type to use.

The only acceptable values are NONE or KMS.
The default value is NONE.
kms_key_id - (Optional) The GUID for the customer-managed KMS key to use for encryption.
You can also use a Kinesis-owned master key by specifying the alias alias/aws/kinesis.


[source,go]
----

resource "aws_kinesis_stream" "test_stream" {
  ...
  name             = "terraform-kinesis-test"
 + encryption_type = KMS
 + kms_key_id = <value>
  ...
 }
----


*CloudFormation* 


* *Resource:* AWS::Kinesis::Stream
* *Arguments:* Properties.StreamEncryption.EncryptionType


[source,yaml]
----
Resources:
  KMSEncryption:
      Type: AWS::Kinesis::Stream
      Properties:
          ...
          StreamEncryption:
             ...
             EncryptionType: KMS
----


---

## AWS DAX cluster not configured with encryption at rest

**Prisma Cloud Policy ID:** e8980325-125e-4bcd-a0c8-68838ddab811

**Checkov ID:** CKV_AWS_47

**Severity:** INFO

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

AWS DAX encryption at rest provides an additional layer of data protection, helping secure your data from unauthorized access to underlying storage. Without encryption, anyone with access to the storage media or the network traffic between the DAX cluster and the client could potentially intercept and view the data. We recommend enabling encryption at rest.

NOTE: With encryption at rest, the data persisted by DAX on disk is encrypted using 256-bit Advanced Encryption Standard (AES-256).

////

### Fix - Runtime


AWS Console


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/dynamodb/ [Amazon DynamoDB console].

. In the navigation pane on the left side of the console, under DAX, select Clusters.

. Click Create Cluster.

. For Cluster name, enter a short name for your cluster.
+
Select the node type for all of the nodes in the cluster, and for the cluster size, use 3 nodes.

. In Encryption, make sure that Enable encryption is selected.
+
7 After selecting the IAM role, subnet group, security groups, and cluster settings, select Launch cluster.


CLI Command


To creates a DAX cluster:


[source,shell]
----
{
 "aws dax create-cluster \\
    --cluster-name daxcluster \\
    --node-type dax.r4.large \\
    --replication-factor 3 \\
    --iam-role-arn roleARN  \\
    --sse-specification Enabled=true",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_dax_cluster
* *Arguments:* server_side_encryption - (Optional) Encrypt at rest options, enabled/disabled.


[source,go]
----
resource "aws_dax_cluster" "example" {
  ...
  cluster_name       = "cluster-example"
+ server_side_encryption = enabled
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::DAX::Cluster
* *Arguments:* Properties.SSESpecification.SSEEnabled - (Optional) Encrypt at rest options, enabled/disabled.


[source,yaml]
----
Resources:
  daxCluster:
    Type: AWS::DAX::Cluster
    Properties:
      ...
+     SSESpecification:
+       SSEEnabled: true
----


---

## ECR image tags are not immutable

**Prisma Cloud Policy ID:** cf8ebb0f-cfed-4f57-b60c-8d4a9de1e189

**Checkov ID:** CKV_AWS_51

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon ECR supports immutable tags, preventing image tags from being overwritten.

Tag immutability enables users to rely on the descriptive tags of an image as a mechanism to track and uniquely identify images.

By setting an image tag as immutable, developers can use the tag to correlate the deployed image version with the build that produced the image.

////

### Fix - Runtime


AWS Console


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/ecr/repositories [Amazon ECR console].

. Select a repository using the radio button.

. Click Edit.

. Enable the Tag immutability toggle.


CLI Command


To create a repository with immutable tags configured:


[source,shell]
----
{
 "aws ecr create-repository
--repository-name name
--image-tag-mutability IMMUTABLE
--region us-east-2",
}
----

////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ecr_repository
* *Arguments:* image_tag_mutability - (Optional) The tag mutability setting for the repository.
Must be one of: MUTABLE or IMMUTABLE.
Defaults to MUTABLE.


[source,go]
----
resource "aws_ecr_repository" "example" {
  ...
  name                 = "bar"
+ image_tag_mutability = "IMMUTABLE"
}
----



*CloudFormation*


* *Resource:* AWS::ECR::Repository
* *Arguments:* Properties.ImageTagMutability - (Optional) The tag mutability setting for the repository.
Must be one of: MUTABLE or IMMUTABLE.
Defaults to MUTABLE.


[source,yaml]
----
Resources: 
  MyRepository:
    Type: AWS::ECR::Repository
    Properties: 
      ...
+     ImageTagMutability: "IMMUTABLE"
----


---

## AWS resources that support tags do not have Tags

**Prisma Cloud Policy ID:** 3c8e89b8-5f3f-41a5-996e-f2b6083c3605

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Many AWS resources support tags. Without tags, it is difficult to organize, manage and track resources. 
Tags allow you to add metadata to a resource to help identify ownership, perform cost / billing analysis, and to enrich a resource with other valuable information, such as descriptions and environment names. 

While there are many ways that tags can be used, we recommend you follow a tagging practice.
View AWS's recommended tagging best practices https://d1.awsstatic.com/whitepapers/aws-tagging-best-practices.pdf[here].

////

### Fix - Runtime


*AWS Console* 


The procedure varies by resource type.
Tags can be added in the AWS console by navigating to the specific resource.
There is usually a "tags" tab in the resource view that can be used to view and modify tags.
Example to edit tags for a Security Group:

. Navigate to the https://console.aws.amazon.com/ec2/v2/home#Home: [Amazon EC2 console].

. Select Security groups

. Select a security group to edit, then click the Tags tab.

. Click Manage tags, then Add new tag to add a tag.

. Click Save changes.


CLI Command


The following command shows how to add tags for any resource associated with the EC2 service (in this case, a security group).
The specific command varies by resource type for non-EC2 services (e.g., RDS).
`aws ec2 create-tags --resources sg-000b51bf43c710838 --tags Key=Environment,Value=Dev`
////

### Fix - Buildtime


*Terraform* 


The example below shows how to tag a security group in Terraform.
The syntax is generally the same for any taggable resource type.


[source,go]
----
resource "aws_security_group" "sg" {
  name = "my-sg"
  ...
+ tags = {
+   Environment = "dev"
+   Owner = "apps-team"
+ }
}
----


---

## AWS CloudFront web distribution with AWS Web Application Firewall (AWS WAF) service disabled

**Prisma Cloud Policy ID:** a1152fef-3480-45bf-a7dd-eb4de3ed9943

**Checkov ID:** CKV_AWS_68

**Severity:** INFO

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

AWS WAF gives you control over how traffic reaches your applications by enabling you to create security rules.
We recommend that you enable AWS WAF for AWS Cloudfront and that you create rules that block common attack patterns, such as SQL injection, cross-site scripting, and rules that filter out specific traffic patterns that you have defined.
With AWS Cloudfront -- WAF integration enabled, you will be able to block any malicious requests made to your Cloudfront Content Delivery Network based on the criteria defined in the WAF Web Access Control List (ACL) associated with the CDN distribution.

////

### Fix - Runtime


CloudFront Console



. Log in to the CloudFront console at https://console.aws.amazon.com/cloudfront/.

. Choose the ID for the distribution that you want to update.

. On the General tab, click Edit.

. On the Distribution Settings page, in the AWS WAF Web ACL list, choose the web ACL that you want to associate with this distribution.

. If you want to disassociate the distribution from all web ACLs, choose None.
+
If you want to associate the distribution with a different web ACL, choose the new web ACL.

. Click Yes, Edit.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_cloudfront_distribution
* *Arguments:* web_acl_id (Optional) - If you're using AWS WAF to filter CloudFront requests, the Id of the AWS WAF web ACL that is associated with the distribution.

The WAF Web ACL must exist in the WAF Global (CloudFront) region and the credentials configuring this argument must have waf:GetWebACL permissions assigned.
If using WAFv2, provide the ARN of the web ACL.


[source,go]
----
resource "aws_cloudfront_distribution" "example" {
  ...
  enabled             = true
  is_ipv6_enabled     = false
+ web_acl_id = aws_wafv2_web_acl.example.id
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::CloudFront::Distribution
* *Arguments:* Properties.DistributionConfig.WebACLId


[source,yaml]
----
Type: 'AWS::CloudFront::Distribution'
    Properties:
        ...
      DistributionConfig:
        ...
        WebACLId: arn:aws:wafv2:us-east-1:123456789012:global/webacl/ExampleWebACL/12345
----


---

## DocumentDB is not encrypted at rest

**Prisma Cloud Policy ID:** 08e1e43c-e9e3-40a2-8201-65147b3a9dfd

**Checkov ID:** CKV_AWS_74

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy ensures that Amazon DocumentDB (DocDB) clusters are encrypted at rest. Encrypting data at rest protects the data stored in your DocDB clusters from unauthorized access and potential data breaches. By default, DocDB clusters are unencrypted, so it is crucial to enable encryption to secure your data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_docdb_cluster
* *Arguments:* storage_encrypted - Specifies whether the DB cluster is encrypted.


[source,go]
----
resource "aws_docdb_cluster" "example" {
  ...
  cluster_identifier = "docdb-cluster-demo"
+ storage_encrypted  = true
  ...
}
----


*CloudFormation*

To fix this issue, ensure that the `StorageEncrypted` property in the `AWS::DocDB::DBCluster` resource is set to `true`.

Example:

[source,json]
----
{
  "Resources": {
    "MyDocDBCluster": {
      "Type": "AWS::DocDB::DBCluster",
      "Properties": {
+        "StorageEncrypted": true,
        ...
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyDocDBCluster:
    Type: AWS::DocDB::DBCluster
    Properties:
+      StorageEncrypted: true
      ...
----

---

## Athena Database is not encrypted at rest

**Prisma Cloud Policy ID:** 0f8ad1a1-47e9-4336-a582-2d6dcf63bf95

**Checkov ID:** CKV_AWS_77

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

AWS Athena is a query service managed by AWS that uses standard SQL to analyze data directly in Amazon S3.
Encryption of data while in transit between Amazon Athena and S3 is provided by default using SSL/TLS, but encryption of query results at rest is not enabled by default.
Athena encryption at rest provides an additional layer of data protection by helping secure your data against unauthorized access to the underlying Amazon S3 storage. We recommend enabling encryption at rest.

////

### Fix - Runtime


AWS Console



. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the Amazon Athena console.

. In the Athena console, choose Settings.

. Choose Encrypt query results.

. For Encryption select either CSE-KMS, SSE-KMS, or SSE-S3.

. If your account has access to an existing AWS KMS customer managed key (CMK), choose its alias or choose Enter a KMS key ARN, then enter an ARN.

. Click Save.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_athena_database
* *Arguments:* encryption_configuration - (Optional) The encryption key block AWS Athena uses to decrypt the data in S3, such as an AWS Key Management Service (AWS KMS) key.

An encryption_configuration block is documented below.


[source,go]
----
resource "aws_athena_database" "example" {
  ...
  name   = "database_name"
+ encryption_configuration {
+   encryption_option = var.encryption_option
+   kms_key           = var.kms_key_arn
+ }
  ...
}
----


---

## CodeBuild project encryption is disabled

**Prisma Cloud Policy ID:** 1d84f4c4-fc12-40e5-9b65-44c05b7dafc3

**Checkov ID:** CKV_AWS_78

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

AWS CodeBuild is a fully managed build service in the cloud, that compiles source code, runs unit tests, and produces artifacts that are ready to deploy.

We recommend enabling CodeBuild project encryption to protect sensitive information such as passwords and other credentials required to access external services during the build process, from security breaches. 

NOTE: Build artifacts, such as a cache, logs, exported raw test report data files, and build results are encrypted by default using CMKs for Amazon S3 that are managed by the AWS Key Management Service.

If you do not want to use these CMKs, you must create and configure a customer-managed CMK.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_codebuild_project
* *Arguments:* encryption_disabled - (Optional) If set to true, output artifacts will not be encrypted.

If type is set to NO_ARTIFACTS then this value will be ignored.
Defaults to false.
To fix, either set to false or remove attribute.


[source,go]
----
resource "aws_codebuild_project" "project-with-cache" {
  ...
  name           = "test-project-cache"
  artifacts {
+    encryption_disabled = false
  }
  ...
}
----



*CloudFormation* 


* *Resource:* AWS::CodeBuild::Project
* *Arguments:* Properties.Artifacts - (Optional) If set to true, output artifacts will not be encrypted.

If type is set to NO_ARTIFACTS then this value will be ignored.
Defaults to false.


[source,yaml]
----
Resources: 
  CodeBuildProject:
    Type: AWS::CodeBuild::Project
    Properties: 
      ...
      Artifacts:
        ...
                Type: S3       
-               EncryptionDisabled: True
+               EncryptionDisabled: False
----


---

## AWS EC2 instance not configured with Instance Metadata Service v2 (IMDSv2)

**Prisma Cloud Policy ID:** 32f75d19-c34d-4ec5-aa8c-675959db3aad

**Checkov ID:** CKV_AWS_79

**Severity:** HIGH

**Subtype:** Build,

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

The Instance Metadata Service (IMDS) is an on-instance component used by code on the instance to securely access instance metadata.

You can access instance metadata from a running instance using one of the following methods:

* Instance Metadata Service Version 1 (IMDSv1) -- a request/response method
* Instance Metadata Service Version 2 (IMDSv2) -- a session-oriented method

As a request/response method IMDSv1 is prone to local misconfigurations:

* Open proxies, open NATs and routers, server-side reflection vulnerabilities.
* One way or another, local software might access local-only data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_instance
* *Arguments:* http_tokens - (Optional) Whether or not the metadata service requires session tokens, the mechanism used for Instance Metadata  Service Version 2.

Can be "optional" or "required".
(Default: "optional").
*Set to "required" to enable Instance Metadata Service V2.*
Alternatively, disable the metadata service altogether by setting `http_endpoint = "disabled"`.


[source,go]
----
resource "aws_instance" "example" {
  ...
  instance_type     = "t2.micro"
+   metadata_options {
        ...
+       http_endpoint = "enabled"
+       http_tokens   = "required"
+  }
  ...
}
----

If setting `http_tokens = "required"` in a launch template that is being used for a EKS worker/node group, you should consider setting the `http_put_response_hop_limit = 2` per the https://aws.amazon.com/about-aws/whats-new/2020/08/amazon-eks-supports-ec2-instance-metadata-service-v2/[default behavior in EKS].
Without this setting the default service account in EKS will not be able to access the instance metadata service.


*CloudFormation* 


* *Resource:* AWS::EC2::LaunchTemplate
* *Arguments:* Properties.MetadataOptions.HttpEndpoint /  Properties.MetadataOptions.HttpTokens


[source,yaml]
----
Resources:
  IMDSv1Disabled:
    Type: AWS::EC2::LaunchTemplate
    Properties:
        ...
      LaunchTemplateData:
        ...
+       MetadataOptions:
+         HttpEndpoint: disabled
          
  IMDSv2Enabled:
    Type: AWS::EC2::LaunchTemplate
    Properties:
      ...
      LaunchTemplateData:
        ...
+       MetadataOptions:
+         HttpTokens: required
----


---

## AWS MSK cluster encryption in transit is not enabled

**Prisma Cloud Policy ID:** 33a02806-aa4b-4c6a-b753-3f7de6e6313c

**Checkov ID:** CKV_AWS_81

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies AWS Managed Streaming for Apache Kafka clusters having in-transit encryption in a disabled state.

In-transit encryption secures data while it's being transferred between brokers. Without it, there's a risk of data interception during transit.

It is recommended to enable in-transit encryption among brokers within the cluster. This ensures that all data exchanged within the cluster is encrypted, effectively protecting it from potential eavesdropping and unauthorized access.

### Fix - Buildtime


*Terraform* 


To fix this issue, ensure that the `encryption_info` property in the `aws_msk_cluster` resource includes `encryption_in_transit` settings with `client_broker` set to `TLS` and `in_cluster` set to `true`.


[source,go]
----
resource "aws_msk_cluster" "example" {
  cluster_name           = "example"
  ...
    + encryption_info {
  +    encryption_at_rest_kms_key_arn = aws_kms_key.kms.arn
  +   
    +    encryption_in_transit {
    +        client_broker = "TLS"
    +        in_cluster    = true 
  +     }
  + }
  ...
}
----

*CloudFormation*

To fix this issue, ensure that the `EncryptionInfo` property in the `AWS::MSK::Cluster` resource includes `EncryptionInTransit` settings with `ClientBroker` set to `TLS` and `InCluster` set to `true`.

Example:

[source,yaml]
----
Resources:
  MyMSKCluster:
    Type: AWS::MSK::Cluster
    Properties:
      ClusterName: example-cluster
      KafkaVersion: 2.8.0
      NumberOfBrokerNodes: 3
      BrokerNodeGroupInfo:
        ...
      EncryptionInfo:
        EncryptionAtRest:
          DataVolumeKMSKeyId: arn:aws:kms:us-west-2:123456789012:key/example-key-arn
        EncryptionInTransit:
          ClientBroker: TLS
          InCluster: true
      ...
----


---

## Athena workgroup does not prevent disabling encryption

**Prisma Cloud Policy ID:** e185eb37-795d-4cbc-84ac-e9f1cfa99739

**Checkov ID:** CKV_AWS_82

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

You can configure settings at the workgroup level, enforce control over the workgroup.
This only affects you if you run queries in the workgroup;
if you do, workgroup settings are used.
If a query runs in a workgroups and the workgroup overrides client-side settings, Athena uses the workgroup's settings for encryption.
It also overrides any other settings specified for the query in the console, by using API operations, or with drivers.

////

### Fix - Runtime


CLI Command


Run the create-cluster command and use the encryption-info option to point to the file where you saved your configuration JSON.


[source,shell]
----
{
 "aws kafka create-cluster
--cluster-name "ExampleClusterName"
--broker-node-group-info file://brokernodegroupinfo.json
--encryption-info file://encryptioninfo.json
--kafka-version "2.2.1"
--number-of-broker-nodes 3",
}
----
////

### Fix - Buildtime


*Terraform*


* *Resource:* aws_athena_workgroup
* *Arguments:* enforce_workgroup_configuration - (Optional) Boolean whether the settings for the workgroup override client-side settings.

For more information, see Workgroup Settings Override Client-Side Settings.
Defaults to true.


[source,go]
----
resource "aws_athena_workgroup" "example" {
  name = "example"
 ...
  configuration {
    enforce_workgroup_configuration    = true
    publish_cloudwatch_metrics_enabled = true

    result_configuration {
      output_location = "s3://{aws_s3_bucket.example.bucket}/output/"

      encryption_configuration {
        encryption_option = "SSE_KMS"
        kms_key_arn       = aws_kms_key.example.arn
      }
    }
  }
}
----


*CloudFormation*


* *Resource:* AWS::Athena::WorkGroup
* *Arguments:* Properties.WorkGroupConfiguration.EnforceWorkGroupConfiguration


[source,yaml]
----
Resources:
  MyAthenaWorkGroup:
    Type: AWS::Athena::WorkGroup
    Properties:
      ...
+     WorkGroupConfiguration:
+       EnforceWorkGroupConfiguration: true
        ...
----


---

## Glue Data Catalog encryption is not enabled

**Prisma Cloud Policy ID:** e2dd25ba-7500-4de9-8a71-903cf1e7542f

**Checkov ID:** CKV_AWS_94

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This examines the resource *aws_glue_data_catalog_encryption_settings* and checks that encryption is set up.
The properties *encrypted_at_rest* and *connection_encrypted* in the blocks *connection_password_encryption* and *encryption_at_rest* are examined.

////

### Fix - Runtime


AWS Console


TBA


CLI Command
////


### Fix - Buildtime


*Terraform* 


* *Resource* aws_glue_data_catalog_encryption_settings
* *Arguments* data_catalog_encryption_settings\connection_password_encryption and data_catalog_encryption_settings\encryption_at_rest blocks


[source,go]
----
resource "aws_glue_data_catalog_encryption_settings" "example" {
  ...
+  data_catalog_encryption_settings {
+    connection_password_encryption {
+      aws_kms_key_id                       = aws_kms_key.glue.arn
+      return_connection_password_encrypted = true
+    }
+    encryption_at_rest {
+      catalog_encryption_mode = "SSE-KMS"
+      sse_aws_kms_key_id      = aws_kms_key.glue.arn
+    }
+  }
  ...
}
----


*CloudFormation* 


* *Resource* AWS::Glue::DataCatalogEncryptionSettings
* *Arguments* Properties.DataCatalogEncryptionSettings


[source,yaml]
----
Resources:
  Example:
    Type: 'AWS::Glue::DataCatalogEncryptionSettings'
    Properties:
        ...
      DataCatalogEncryptionSettings:
        ConnectionPasswordEncryption:
          ...
+         ReturnConnectionPasswordEncrypted: True
        EncryptionAtRest:
            ...
+         CatalogEncryptionMode: "SSE-KMS"
----


---

## Not all data stored in Aurora is securely encrypted at rest

**Prisma Cloud Policy ID:** 98037c30-939b-474b-aa61-b1f8ef9bc6a2

**Checkov ID:** CKV_AWS_96

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy examines the resource *aws_rds_cluster* to check that encryption is set up.
The property  *storage_encrypted* is examined.

////

### Fix - Runtime


AWS Console


TBA


CLI Command

////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_rds_cluster
* *Arguments:* storage_encrypted


[source,go]
----
resource "aws_rds_cluster" "example" {
  ...
  cluster_identifier      = "aurora-cluster-demo"
+ storage_encrypted       = true
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::RDS::DBCluster
* *Arguments:* Properties.StorageEncrypted


[source,yaml]
----
Resources:
  Aurora:
    Type: 'AWS::RDS::DBCluster'
    Properties:
      ...
      Engine: 'aurora'
+     StorageEncrypted: true
            ...
----


---

## EFS volumes in ECS task definitions do not have encryption in transit enabled

**Prisma Cloud Policy ID:** 880174a9-71c2-499e-a1a1-09f88106f7dc

**Checkov ID:** CKV_AWS_97

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This check examines ECS tasks, and checks the definitions for EFS and if attached that the transit is encrypted.

////

### Fix - Runtime


AWS Console


TBA
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ecs_task_definition
* *Arguments:* efs_volume_configuration/transit_encryption needs to ENABLED if there is an attached EFS.


[source,go]
----
resource "aws_ecs_task_definition" "example" {
  ...
  family                = "service"
  volume {
        ...
+     transit_encryption      = "ENABLED"
      }
    }
  }
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::ECS::TaskDefinition
* *Arguments:* Properties.Volumes.EFSVolumeConfiguration.TransitEncryption.EFSVolumeConfiguration needs to ENABLED if there is an attached EFS.


[source,yaml]
----
Resources:
  TaskDefinition:
    Type: AWS::ECS::TaskDefinition
    Properties:
      ...
      Volumes: 
        - ...
          EFSVolumeConfiguration:
            ...
+           TransitEncryption: "ENABLED"
----


---

## AWS SageMaker endpoint data encryption at rest not configured

**Prisma Cloud Policy ID:** f63b99e7-f844-4873-8292-61c7159f73d1

**Checkov ID:** CKV_AWS_98

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This is a straight-forward check to ensure data encryption for Sagemaker notebooks, this check verifies that the cluster is encrypted with a Customer managed Key (CMK).

////

### Fix - Runtime


AWS Console


There is no current way of enabling encryption on an existing notebook, it will need to be recreated.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_sagemaker_endpoint_configuration
* *Arguments:* kms_key_arn, specifying a KMS key will ensure data encryption.
This modification will result in the resource being recreated.


[source,go]
----
resource "aws_sagemaker_endpoint_configuration" "example" {
  ...
  name        = "my-endpoint-config"
+ kms_key_arn = aws_kms_key.examplea.arn
  production_variants {
    variant_name           = "variant-1"
    model_name             = aws_sagemaker_model.examplea.name
    initial_instance_count = 1
    instance_type          = "ml.t2.medium"
  }
  ...
}
----



---

## AWS Glue security configuration encryption is not enabled

**Prisma Cloud Policy ID:** 348170ea-b358-49bd-adf1-f30f5665b9ae

**Checkov ID:** CKV_AWS_99

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Ensure that AWS Glue has encryption enabled.
AWS glue has three possible components that could be encrypted: Cloudwatch, job bookmarks and S3 buckets.
This check ensures that each is set correctly.

////

### Fix - Runtime


AWS Console


TBA
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_glue_security_configuration
* *Arguments:* encryption_configuration, job_bookmarks_encryption, s3_encryption


[source,go]
----
resource "aws_glue_security_configuration" "test" {
  name = "example"
    ...
+ encryption_configuration {
+   cloudwatch_encryption {
+     cloudwatch_encryption_mode = "SSE-KMS"
+     kms_key_arn        = aws_kms_key.example.arn
+   }

+   job_bookmarks_encryption {
+     job_bookmarks_encryption_mode = "CSE-KMS"
+     kms_key_arn        = aws_kms_key.example.arn
+   }

+   s3_encryption {
+     kms_key_arn        = aws_kms_key.example.arn
+     s3_encryption_mode = "SSE-KMS"
+   }
+ }
}
----



*CloudFormation* 


* *Resource:* AWS::Glue::SecurityConfiguration
* *Arguments:* Properties.EncryptionConfiguration


[source,yaml]
----
Resources:
  Resource0:
    Type: AWS::Glue::SecurityConfiguration
    Properties:
      ...
      EncryptionConfiguration:
        CloudWatchEncryption: 
+         CloudWatchEncryptionMode: SSE-KMS #any value but 'DISABLED'
          ...
        JobBookmarksEncryption: 
+         JobBookmarksEncryptionMode: CSE-KMS #any value but 'DISABLED'
          ...
        S3Encryptions: 
+         S3EncryptionMode: SSE-KMS #any value but 'DISABLED'
          ...s
----


---

## Neptune cluster instance is publicly available

**Prisma Cloud Policy ID:** 60b324fc-fee3-4db3-8668-c23832ac5b7c

**Checkov ID:** CKV_AWS_102

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon Neptune is a graph database service that for high-performance graph database engine.
Neptune supports the popular graph query languages Apache TinkerPop Gremlin and W3C's SPARQL.
Neptune also gives you the ability to create snapshots of your databases, which you can use later to restore a database.
You can share a snapshot with a different Amazon Web Services account, and the owner of the recipient account can use your snapshot to restore a DB that contains your data.
You can even choose to make your snapshots public -- that is, anybody can restore a DB containing your data.
This is a check to make sure that your database resource is not Publicly available.
This is the resources' default behaviour.
https://docs.aws.amazon.com/neptune/latest/userguide/security-vpc.html.

////

### Fix - Runtime


AWS Console


First find your neptune instance id with the AWS commandline:
----
aws neptune describe-db-instances
----
Once you have your instance id you can unset its public status with:
----
aws neptune modify-db-instance aws neptune --db-instance-identifier & lt;your db identifier> --no-publicly-accessible
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_neptune_cluster_instance
* *Arguments:*  publicly_accessible this default to false, so the check is to ensure it's missing or false.


[source,go]
----
resource "aws_neptune_cluster_instance" "example" {
  count              = 2
  cluster_identifier = aws_neptune_cluster.default.id
  engine             = "neptune"
  instance_class     = "db.r4.large"
  apply_immediately  = true
}
----


---

## AWS Load Balancer is not using TLS 1.2

**Prisma Cloud Policy ID:** 72141d35-c371-4aa6-ae6d-1a37dd26d59d

**Checkov ID:** CKV_AWS_103

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy ensures that the Load Balancer Listener is using at least TLS v1.2. TLS (Transport Layer Security) is a protocol that ensures privacy between communicating applications and their users on the Internet. When a server and client communicate, TLS ensures that no third party can eavesdrop or tamper with any message. This check validates that ElasticLoadBalancing V2 Listener is using at least TLS v1.2 to maintain strong security standards.

### Fix - Buildtime


*Terraform* 

To fix this issue, you should ensure that your load balancer listener configuration has the `ssl_policy` property set to at least TLS v1.2. Below is an example of how to set this property in a Terraform configuration:

[source,go]
----
resource "aws_lb_listener" "example" {
  load_balancer_arn = aws_lb.example.arn
  protocol          = "HTTPS"
  port              = "443"
  
  ssl_policy = "ELBSecurityPolicy-TLS-1-2-2017-01"

  default_action {
    type = "forward"
    target_group_arn = aws_lb_target_group.example.arn
  }
}
----

[source,go]
----
resource "aws_alb_listener" "example" {
  load_balancer_arn = aws_alb.example.arn
  protocol          = "HTTPS"
  port              = "443"
  
  ssl_policy = "ELBSecurityPolicy-TLS-1-2-2017-01"

  default_action {
    type = "forward"
    target_group_arn = aws_alb_target_group.example.arn
  }
}
----

Additionally, if your load balancer listener uses a redirect action, ensure that the `default_action.redirect.protocol` property is set to `HTTPS`.

Example:

[source,go]
----
resource "aws_lb_listener" "example_redirect" {
  load_balancer_arn = aws_lb.example.arn
  protocol          = "HTTP"
  port              = "80"

  default_action {
    type = "redirect"

    redirect {
      protocol = "HTTPS"
      port     = "443"
      status_code = "HTTP_301"
    }
  }
}
----

[source,go]
----
resource "aws_alb_listener" "example_redirect" {
  load_balancer_arn = aws_alb.example.arn
  protocol          = "HTTP"
  port              = "80"

  default_action {
    type = "redirect"

    redirect {
      protocol = "HTTPS"
      port     = "443"
      status_code = "HTTP_301"
    }
  }
}
----


*CloudFormation*

To mitigate this issue, ensure that the `SslPolicy` property in the `AWS::ElasticLoadBalancingV2::Listener` resource is properly configured to use at least TLS v1.2.

Example:

[source,json]
----
{
  "Resources": {
    "ExampleALBListener": {
      "Type": "AWS::ElasticLoadBalancingV2::Listener",
      "Properties": {
        "Protocol": "HTTPS",
        "SslPolicy": "ELBSecurityPolicy-TLS-1-2-2017-01",
        ...
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  ExampleALBListener:
    Type: AWS::ElasticLoadBalancingV2::Listener
    Properties:
      Protocol: HTTPS
      SslPolicy: ELBSecurityPolicy-TLS-1-2-2017-01
      ...
----

---

## AWS CloudFront attached WAFv2 WebACL is not configured with AMR for Log4j Vulnerability

**Prisma Cloud Policy ID:** 95f10340-d649-46d2-a8c0-362a45dae8da

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies AWS CloudFront attached with WAFv2 WebACL which is not configured with AWS Managed Rules (AMR) for Log4j Vulnerability. As per the guidelines given by AWS, CloudFront attached with WAFv2 WebACL should be configured with AWS Managed Rules (AMR) AWSManagedRulesKnownBadInputsRuleSet and AWSManagedRulesAnonymousIpList to protect from Log4j Vulnerability (CVE-2021-44228).

For more information please refer to https://aws.amazon.com/security/security-bulletins/AWS-2021-006/

### Fix - Buildtime

*Terraform* 

* *Resource:* aws_cloudfront_distribution, aws_wafv2_web_acl
* *Arguments:* rule.statement.managed_rule_group_statement.name

[source,go]
----
resource "aws_cloudfront_distribution" "pass" {
  origin {
    domain_name              = aws_s3_bucket.b.bucket_regional_domain_name
    origin_access_control_id = aws_cloudfront_origin_access_control.default.id
    origin_id                = local.s3_origin_id
  }

  enabled             = true
  is_ipv6_enabled     = true
  comment             = "Some comment"
  default_root_object = "index.html"

  aliases = ["mysite.example.com", "yoursite.example.com"]

  default_cache_behavior {
    allowed_methods  = ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = local.s3_origin_id

    forwarded_values {
      query_string = false

      cookies {
        forward = "none"
      }
    }

    viewer_protocol_policy = "allow-all"
    min_ttl                = 0
    default_ttl            = 3600
    max_ttl                = 86400
  }

  # Cache behavior with precedence 0
  ordered_cache_behavior {
    path_pattern     = "/content/immutable/*"
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD", "OPTIONS"]
    target_origin_id = local.s3_origin_id

    forwarded_values {
      query_string = false
      headers      = ["Origin"]

      cookies {
        forward = "none"
      }
    }

    min_ttl                = 0
    default_ttl            = 86400
    max_ttl                = 31536000
    compress               = true
    viewer_protocol_policy = "redirect-to-https"
  }

  price_class = "PriceClass_200"

  restrictions {
    geo_restriction {
      restriction_type = "whitelist"
      locations        = ["US", "CA", "GB", "DE"]
    }
  }

  tags = {
    Environment = "production"
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }
  web_acl_id = aws_wafv2_web_acl.pass_acl.arn
}

resource "aws_wafv2_web_acl" "pass_acl" {
  name        = "managed-rule-example"
  description = "Example of a managed rule."
  scope       = "REGIONAL"

  default_action {
    allow {}
  }

  rule {
    name     = "rule-1"
    priority = 1

    override_action {
      count {}
    }

    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesAnonymousIpList"
        vendor_name = "AWS"

        excluded_rule {
          name = "SizeRestrictions_QUERYSTRING"
        }

        scope_down_statement {
          geo_match_statement {
            country_codes = ["US", "NL"]
          }
        }
      }
    }

    visibility_config {
      cloudwatch_metrics_enabled = false
      metric_name                = "friendly-rule-metric-name"
      sampled_requests_enabled   = false
    }
  }

  rule {
    name     = "rule-2"
    priority = 2

    override_action {
      count {}
    }

    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesKnownBadInputsRuleSet"
        vendor_name = "AWS"

        excluded_rule {
          name = "SizeRestrictions_QUERYSTRING"
        }

        scope_down_statement {
          geo_match_statement {
            country_codes = ["US", "NL"]
          }
        }
      }
    }

    visibility_config {
      cloudwatch_metrics_enabled = false
      metric_name                = "friendly-rule-metric-name"
      sampled_requests_enabled   = false
    }
  }


  tags = {
    Tag1 = "Value1"
    Tag2 = "Value2"
  }

  visibility_config {
    cloudwatch_metrics_enabled = false
    metric_name                = "friendly-metric-name"
    sampled_requests_enabled   = false
  }
}
----


---

## AWS Kinesis Video Stream not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** c62e89dd-600d-48d3-afc0-0de3510534b3

**Checkov ID:** CKV_AWS_177

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This is a simple check to ensure that Kinesis Video Stream is using AWS key management - KMS to encrypt its contents.
To resolve add the ARN of your KMS or link on creation of the cluster.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_kinesis_video_stream
* *Attribute:* kms_key_id - (Optional)

The ID of the AWS Key Management Service (AWS KMS) key that you want Kinesis Video Streams to use to encrypt stream data.
If no key ID is specified, the default, Kinesis Video-managed key (aws/kinesisvideo) is used.


[source,go]
----
resource "aws_kinesis_video_stream" "default" {
  name                    = "terraform-kinesis-video-stream"
  data_retention_in_hours = 1
  device_name             = "kinesis-video-device-name"
  media_type              = "video/h264"
  + kms_ke_id                             = "ckv_kms"
  tags = {
    Name = "terraform-kinesis-video-stream"
  }
}
----


---

## AWS FSX Windows filesystem not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** 4a813b6d-315e-4a4c-bef8-6266b8c8290f

**Checkov ID:** CKV_AWS_179

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This is a simple check to ensure that FSX Windows file system is using AWS key management - KMS to encrypt its contents.
To resolve add the ARN of your KMS or link on creation of the cluster

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_fsx_windows_file_system
* *Attribute*:  kms_key_id


[source,go]
----
resource "aws_fsx_windows_file_system" "example" {
  active_directory_id = aws_directory_service_directory.example.id
  kms_key_id          = aws_kms_key.example.arn
  storage_capacity    = 300
  subnet_ids          = [aws_subnet.example.id]
  throughput_capacity = 1024
}
----


---

## AWS IAM policy documents do not allow * (asterisk) as a statement's action

**Prisma Cloud Policy ID:** 663ffb0a-4219-41ba-b72c-53aa9c694f5b

**Checkov ID:** CKV_AWS_49

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,Serverless,TerraformPlan

### Description

The Action element describes the specific action or actions that will be allowed or denied.
Statements must include either an Action or NotAction element.
Each AWS service has its own set of actions that describe tasks that can be performed with that service.
Specify a value using a namespace that identifies a service, for example, iam, ec2 sqs, sns, s3, followed by the name of the action to be allowed or denied.
The name must match an action that is supported by the service.
We recommend you do not allow "*" (all resource) statements as part of action elements.
This level of access could potentially grant unwanted and unregulated access to anyone given this policy document setting.
We recommend you to write a refined policy describing the specific action allowed or required by the specific policy holder.

////

### Fix - Runtime


* AWS Console* 



. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/iam/ [Amazon IAM console].

. In the navigation pane, choose * Policies*.

. In the list of policies, choose the policy name of the policy to edit.
+
You can use the Filter menu and the search box to filter the list of policies.

. Choose the * Permissions * tab, then choose * Edit Policy*.

. Identify any Action statements permitting actions access to all resources ("*").

. On the Review page, review the policy Summary, then click * Save Changes*.
////

### Fix - Buildtime


*Terraform* 


* *Arguments:* statement
* *Attribute*: action 

Example fix:


[source,go]
----
resource "aws_iam_policy" "example" {
   # ... other configuration ...
   policy = <<POLICY
 {
   "Version": "2012-10-17",
   "Statement": {
     "Effect": "Allow",
-    "Action": "*",
     "Resource": "*"
   }
----


---

## AWS IAM role allows all services or principals to be assumed

**Prisma Cloud Policy ID:** 7242e0c2-e72f-4c4a-bd12-7f36d47f695c

**Checkov ID:** CKV_AWS_60

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

The IAM role is an identity with specific permissions.
An IAM role is similar to an IAM user: it has an AWS identity with permission policies that determine what the identity can and cannot do in AWS.
When a user assumes a role, it is provided with temporary security credentials for a bounded session.
The list of principals able to assume a role should be limited as much as possible, and should not include "*", meaning that any authenticated identity across all of AWS can assume the role.
We recommend that you define fine-grained roles for specific services or principles.
For example, when setting up an AWS service role it is recommended to include only the permissions required for the service to access the AWS resources required.
Alternatively, you can use a principal as an entity that can perform actions and access resources.
The main benefit of the principal entity is to limit the use of wildcards in the policy document.

////

### Fix - Runtime


* AWS IAM Console* 



. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/iam/ [Amazon IAM console].

. Click * Roles*, and find the role to update.

. Click the * Trust relationships* tab.

. Click * Show policy document* or * Edit trust relationship* to view the policy document.

. After clicking * Edit trust relationship*, remove any "Allow" statements that have an AWS Principal including "*".

. Click * Update Trust Policy*.
////

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_iam_role" "test_role" {
  name = "test_role"
    ...
  assume_role_policy = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Action": "sts:AssumeRole",
      "Principal": {
        "AWS": [
-         "*"
        ]
      },
      "Effect": "Allow",
      "Sid": ""
    }
}
}
----


*CloudFormation*


* *Resource:* AWS::IAM::Role
* *Arguments:* Properties.AssumeRolePolicyDocument.Statement


[source,yaml]
----
Type: 'AWS::IAM::Role'
    Properties:
      AssumeRolePolicyDocument:
        Version: "2012-10-17"
        Statement:
          - Effect: Allow
            Principal:
              "AWS":
-               - "*"
----


---

## AWS IAM policy allows all principals used by any AWS service from target account to assume role

**Prisma Cloud Policy ID:** 84214659-a01d-48d0-aee8-9b00ce51bfdd

**Checkov ID:** CKV_AWS_61

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

The IAM role is an identity with specific permissions.
An IAM role is similar to an IAM user, it is an AWS identity with permission policies that determine what the identity can and cannot do in AWS.
When a user assumes a role, it provides temporary security credentials for a bounded session.
We recommend that you define fine-grained roles for specific services or principles.
For example, when settings up an AWS service role it is recommended to include only the permissions required for the service to access the AWS resources required.
Alternatively, you can use a Principal as an entity in AWS that can perform actions and access resources.
The main benefit of the Principal entity is to limit the use of wildcards in the policy document.

### Fix - Buildtime

*Terraform*

 
* *Resource:* aws_iam_role
* *Arguments:* assume_role_policy

 
To fix this issue, ensure that the `assume_role_policy` in the `aws_iam_role` resource is configured with specific AWS accounts or principals and does not allow assume role permission to any AWS account.
 

Example:

[source,go]
----
resource "aws_iam_role" "example" {
 
  ...

  assume_role_policy = <<POLICY
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
-        "AWS": "arn:aws:iam::123456789012:root"
+        "Service": "ecs-tasks.amazonaws.com"
      },
      "Action": "sts:AssumeRole",
      ...
    }
  ]
}
POLICY
=======
  name = "example-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          AWS = "arn:aws:iam::123456789012:role/allowed-role"
        }
        Action = "sts:AssumeRole"
      }
    ]
  })
  ...
 
}
----


*CloudFormation* 


To fix this issue, ensure that the `AssumeRolePolicyDocument` in the `AWS::IAM::Role` resource is configured with specific AWS accounts or principals and does not allow assume role permission to any AWS account.


[source,yaml]
----
Resources:
  ExecutionRole:
      Type: AWS::IAM::Role
      Properties:
        ...
        AssumeRolePolicyDocument:
          ...
          Statement:
          - Effect: "Allow"
            Principal:
                AWS:
-                 - arn:aws:iam::123456789101:root
-                 - 123456789101
----


---

## SQS policy allows all actions

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_AWS_72

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy ensures that AWS SQS policies are configured to limit permissions to specific actions, avoiding the use of unrestricted wildcards like (*), in adherence to the principle of least privilege. By restricting actions to only those necessary for your application, you mitigate the risk of unauthorized access and potential misuse of your SQS queue.

### Fix - Buildtime


*Terraform* 


* *Arguments:* aws_sqs_queue_policy
* *Attribute*: policy.Statement.Action

In the following example, the IAM policy is configured to allow only the `sqs:SendMessage` action, restricting access to the SQS queue. This helps prevent unauthorized actions and enhances security.


[source,go]
----
resource "aws_sqs_queue_policy" "example" {
  ...

  policy = <<POLICY
    {
      ...
      "Statement": [
        {
          "Sid": "Example",
          "Effect": "Allow",
-          "Action"   = "*",
+          "Action": ["sqs:SendMessage"],
          ...
        }
      ]
    }
  POLICY
}
----


---

## AWS IAM policies that allow full \"*-*\" administrative privileges are created

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_AWS_62

**Severity:** 

**Subtype:** Build

**Frameworks:** Terraform

### Description

Creating IAM policies that grant full "*-*" administrative privileges effectively provides unlimited access to all resources in an AWS account, which violates the principle of least privilege. 
Such policies can lead to security vulnerabilities by allowing overly broad permissions that can be exploited by malicious actors. 
It is essential to ensure that IAM policies are scoped down to only the permissions necessary for the specific tasks or roles they are meant to support. 
This policy aims to detect and prevent the creation of IAM policies with overly permissive configurations, promoting better security practices in managing AWS resources.

### Fix - Buildtime


*Terraform* 

*Resources:* aws_iam_role_policy, aws_iam_user_policy, aws_iam_group_policy, aws_iam_policy, aws_ssoadmin_permission_set_inline_policy
*Policy Definition:* Avoid using broad permissions in the policy and inline_policy definitions.


[source,go]
----
# Example of a more restrictive IAM policy definition

resource "aws_iam_policy" "example" {
  name        = "example_policy"
  description = "A more restrictive policy example"
  policy      = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:ListBucket",
        "s3:GetObject"
      ],
      "Resource": [
        "arn:aws:s3:::example_bucket",
        "arn:aws:s3:::example_bucket/*"
      ]
    }
  ]
}
EOF
}
----

This example restricts the actions to specific S3 operations, thereby following the principle of least privilege by not granting full administrative privileges.


*CloudFormation*

*Resources:* AWS::IAM::Policy, AWS::IAM::Group, AWS::IAM::Role, AWS::IAM::User
*Policy Document:* Ensure that the policy does not grant full administrative privileges.


[source,yaml]
----
# Example of a secure and scoped-down IAM policy in CloudFormation

Resources:
  SecurePolicy:
    Type: 'AWS::IAM::Policy'
    Properties:
      PolicyName: 'secure-policy'
      PolicyDocument:
        Version: '2012-10-17'
        Statement:
          - Effect: Allow
            Action:
              - 's3:ListBucket'
              - 's3:GetObject'
            Resource:
              - 'arn:aws:s3:::example_bucket'
              - 'arn:aws:s3:::example_bucket/*'
      Roles:
        - !Ref SecureRole
----

This CloudFormation snippet demonstrates how to define a policy that grants specific permissions for S3 actions, aligning with the principle of least privilege by avoiding full "*-*" administrative access.

---

## AWS EKS cluster security group overly permissive to all traffic

**Prisma Cloud Policy ID:** 5cc78081-1006-4874-8b13-bd01583888c4

**Checkov ID:** CKV_AWS_38

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon EKS creates an endpoint for any managed Kubernetes API server to communicate with the cluster.
By default, this API server endpoint is public to the internet.
Access to it should be regulated using AWS IAM and native Kubernetes RBAC.
We recommend that your Kubernetes API server remains private so that all communication between worker nodes and APIs stays within your VPC.
If public access is needed, at a minimum, restrict the IP addresses that can access your API server from the internet to reduce the potential attack surface.
Ensure your Amazon EKS public endpoint is not accessible to 0.0.0.0/0.

////

### Fix - Runtime


* Amazon Console* 



. Login to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/eks/ [Amazon EKS console].

. To display your cluster information, select the cluster's name.

. Navigate to * Networking*, select * Update*.

. Select * Private Access** or Public Access*.
+
* Private access*.
+
Select whether to enable or disable private access for your cluster's Kubernetes API server endpoint.
+
If you enable private access, Kubernetes API requests that originate from within your cluster's VPC use the private VPC endpoint.
+
You must enable private access to disable public access.
+
* Public access*.
+
Select whether to enable or disable public access for your cluster's Kubernetes API server endpoint.
+
If you disable public access, your cluster's Kubernetes API server can only receive requests from within the cluster VPC.

. Click * Advanced Settings*.

. To enter a CIDR block or add additional blocks, select * Add Source*.
+
If you specify no blocks, the public API server endpoint receives requests from all (0.0.0.0/0) IP addresses.

. To finish, click * Update*.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_eks_cluster
* *Argument:* endpoint_public_access, public_access_cidrs

[source,go]
----
##Option 1
resource "aws_eks_cluster" "disabled" {
  name     = "example"
  role_arn = "aws_iam_role.arn"

  vpc_config {
    subnet_ids = ["subnet-12345"]

    endpoint_public_access = False
  }

##Option 2:
resource "aws_eks_cluster" "restricted" {
  name     = "example"
  role_arn = "aws_iam_role.arn"

  vpc_config {
    subnet_ids = ["subnet-12345"]

    public_access_cidrs = ["10.0.0.0/16"]
  }
}
}
----


---

## AWS EKS cluster endpoint access publicly enabled

**Prisma Cloud Policy ID:** 9cd45e64-7469-4ce6-b5cf-60729a7263bb

**Checkov ID:** CKV_AWS_39

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon EKS creates an endpoint for any managed Kubernetes API server to communicate with the cluster.
This API server endpoint is public to the internet by default.
Access to it should be regulated using AWS IAM and native Kubernetes RBAC.
We recommended that your Kubernetes API server remains private so that all communication between worker nodes and APIs stays within your VPC.
If public access is needed, restrict the IP addresses that can access your API server from the internet to reduce the potential attack surface.

////

### Fix - Runtime


* Amazon Console* 



. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/eks/ [Amazon EKS console].

. Choose the name of the cluster to display your cluster information.

. Under Networking, click * Update*.

. For Private access, disable private access for your cluster's Kubernetes API server endpoint.
+
You must enable private access to disable public access.
////

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_eks_cluster" "disabled" {
  name     = "example"
  role_arn = "aws_iam_role.arn"

  vpc_config {
    subnet_ids = ["subnet-12345"]

    endpoint_public_access = False
  }
}
----


---

## AWS EKS cluster does not have secrets encryption enabled

**Prisma Cloud Policy ID:** 46d178fa-fee0-4353-bee5-e953f49f6a67

**Checkov ID:** CKV_AWS_58

**Severity:** MEDIUM

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies AWS EKS clusters that do not have secrets encryption enabled. AWS EKS cluster secrets are, by default, stored unencrypted in the API server's underlying data store (etcd). Anyone with direct access to etcd or with API access can retrieve or modify the secrets. Using secrets encryption for your Amazon EKS cluster allows you to protect sensitive information such as passwords and API keys using Kubernetes-native APIs. It is recommended to enable secrets encryption to ensure its security and reduce the risk of unauthorized access or data breaches.

### Fix - Buildtime


*Terraform*

To fix this issue, ensure that the `encryption_config` property in the `aws_eks_cluster` resource includes `secrets` in its `resources` list.

Example:

[source,hcl]
----
resource "aws_eks_cluster" "example" {
  ...
  encryption_config {
+    resources = ["secrets"]
    provider {
      key_arn = aws_kms_key.example.arn
    }
  }
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::EKS::Cluster 
* *Argument:* Properties.EncryptionConfig.Resources.secrets


[source,yaml]
----
{
 "Resources:
  myCluster:
    Type: 'AWS::EKS::Cluster'
    Properties:
      ...
      EncryptionConfig:
        - Resources:
+         - secrets",
}
----


---

## AWS EKS control plane logging disabled

**Prisma Cloud Policy ID:** 3fe88e1f-79f9-42a0-9fee-e5ae348b7cb0

**Checkov ID:** CKV_AWS_37

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon EKS control plane logging provides valuable diagnostic logs for all control plane related actions.
Logging streams include cover for the following modules:

. Kubernetes API server component logs (api) see kube-apiserver in the Kubernetes documentation.

. Audit (audit).
+
Kubernetes audit logs provide a record of the individual users, administrators, or system components that have affected your cluster.
+
For more information, see Auditing in the Kubernetes documentation.

. Authenticator (authenticator).
+
For more information, see *authorization* in the Kubernetes documentation.

. Controller manager (controllerManager).
+
For more information, see *kube-controller-manager* in the Kubernetes documentation.

. Scheduler (scheduler).
+
For more information, see *kube-scheduler* in the Kubernetes documentation.
+
Amazon EKS control plane logging is used to detect anomalous configuration activity by your customer.
+
It is used to track configuration changes conducted manually and programmatically, and trace back unapproved changes.

////

### Fix - Runtime


* AWS Console* 


To enable Amazon EKS logging, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/eks/ [Amazon EKS console].

. To display your cluster information, select the cluster's name.

. Navigate to * Logging* and click * Update*.

. For each individual log stream, select if the log type should be * Enabled*.

. Click * Update*.
////

### Fix - Buildtime


*Terraform* 


The code below enables control plane logging.
Resource: aws_eks_cluster Attributes: enabled_cluster_log_types


[source,go]
----
resource "aws_eks_cluster" "pike" {   
  name_prefix= var.name
  role_arn = aws_iam_role.pike
  vpc_config {
    endpoint_public_access = false
    subnet_ids = var.subnet_ids
  }

  tags = {
    pike="permissions"
  }
  encryption_config {
    resources = ["secrets"]
  }
+  enabled_cluster_log_types = ["api", "audit", "authenticator","controllerManager","scheduler"]
}
----


---

## AWS EKS node group have implicit SSH access from 0.0.0.0/0

**Prisma Cloud Policy ID:** c8c3807c-61d2-4b84-a45b-ecc6cadcf4fa

**Checkov ID:** CKV_AWS_100

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

It is generally a good security practice to ensure that your AWS EKS node group does not have implicit SSH access from 0.0.0.0/0, as this means that it is not accessible over the internet via SSH.
This can help to protect your EKS node group from unauthorized access, as external parties will not be able to connect to it over the internet.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_eks_node_group
* *Arguments:* remote_access/source_security_group_ids Makes sure there is no remote access block or the addition of source_security_group_ids


[source,go]
----
resource "aws_eks_node_group" "test" {
  ...
  cluster_name    = aws_eks_cluster.example.name
  remote_access {
    ec2_ssh_key = "some-key"
+    source_security_group_ids = "some-group"
  }
}
----


*CloudFormation* 


* *Resource:* AWS::EKS::Nodegroup
* *Arguments:* Properties.RemoteAccess


[source,yaml]
----
Resources:
  Nodegroup1:
    Type: 'AWS::EKS::Nodegroup'
    Properties:
      ...
      RemoteAccess: 
        Ec2SshKey: <ssh key>
+       SourceSecurityGroups: 
+         - ...

  Nodegroup2:
    Type: 'AWS::EKS::Nodegroup'
    Properties:
      ...
-     RemoteAccess:
-               ...
----


---

## Amazon MQ Broker logging is not enabled

**Prisma Cloud Policy ID:** bbb2b85f-e78c-4202-8f45-7eb40d177b8c

**Checkov ID:** CKV_AWS_48

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon MQ is a broker service built on Apache ActiveMQ.
As a message broker, MQ allows applications to communicate using various programming languages, operating systems and formal messaging protocols.
Amazon MQ is integrated with CloudTrail and provides a record of the Amazon MQ calls made by a user, role, or AWS service.
It supports logging both the request parameters and the responses for APIs as events in CloudTrail.
Logging MQ ensures developers can trace all requests and responses, and ensure they are only used for their predefined message brokering settings.
We recommend you enable Amazon MQ Broker Logging.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_mq_broker" "enabled" {
  broker_name        = "example"
  engine_type        = "ActiveMQ"
  engine_version     = "5.16.3"
  host_instance_type = "mq.t3.micro"

  user {
    password = "admin123"
    username = "admin"
  }

  logs {
    general = true
  }
}
----


---

## AWS ECS cluster with container insights feature disabled

**Prisma Cloud Policy ID:** ad3524a5-6f8f-4eab-9bd1-2a53850070db

**Checkov ID:** CKV_AWS_65

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Container Insights can be used to collect, aggregate, and summarize metrics and logs from containerized applications and microservices.
They can also be extended to collect metrics at the cluster, task, and service levels.
Using Container Insights allows you to monitor, troubleshoot, and set alarms for all your Amazon ECS resources.
It provides a simple to use native and fully managed service for managing ECS issues.
We recommend that for existing clusters you use the AWS CLI;
and for new clusters, you use either the Amazon ECS console, or the AWS CLI.

////

### Fix - Runtime


* AWS Console* 



. Log in to the AWS Management Console at [https://console.aws.amazon.com/].

. Open the https://console.aws.amazon.com/ecs/ [Amazon ECS console].

. In the navigation pane, choose * Account Settings*.

. To enable the Container Insights default opt-in, check the box at the bottom of the page.


* CLI Command* 


You can use the AWS CLI to set account-level permission to enable Container Insights for any new Amazon ECS clusters created in your account.
To do so, enter the following command.
----
aws ecs put-account-setting
--name "containerInsights"
--value "enabled"
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ecs_cluster
* *Arguments:* setting


[source,go]
----
resource "aws_ecs_cluster" "foo" {
  ...
  name = "white-hart"
+ setting {
+   name  = "containerInsights"
+   value = "enabled"
+ }
}
----


*CloudFormation* 


* *Resource:* AWS::ECS::Cluster
* *Arguments:* Properties.ClusterSettings


[source,yaml]
----
Resources:
  ECSCluster:
    Type: 'AWS::ECS::Cluster'
    Properties:
      ...
+     ClusterSettings:
+       - Name: 'containerInsights'
+         Value: 'enabled'
----


---

## AWS Redshift database does not have audit logging enabled

**Prisma Cloud Policy ID:** 91c941aa-d110-4b33-9934-aadd86b1a4d9

**Checkov ID:** CKV_AWS_71

**Severity:** INFO

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon Redshift logs information about connections and user activities in your database.
These logs help you to monitor the database for security and troubleshooting purposes, a process often referred to as database auditing.
The logs are stored in Amazon S3 buckets.
These provide convenient access with data security features for users who are responsible for monitoring activities in the database.
Enabling S3 bucket logging on Redshift databases allows you to capture all events which may affect the database, this is useful in security and incident response workflows.

////

### Fix - Runtime


* AWS Console* 


To enable Redshift to S3 bucket logging using the AWS Management Console, follow these steps:

. Log in to the AWS Management Console at [https://console.aws.amazon.com/].

. Open the * https://console.aws.amazon.com/redshift [Amazon Redshift console]*.

. On the navigation menu, choose * Clusters*, then choose the cluster that you want to update.

. Choose the * Maintenance and Monitoring* tab.
+
Then view the * Audit logging* section.

. Choose * Edit **tab.

. On the Configure audit logging page, choose to Enable audit logging and enter your choices regarding where the logs are stored.

. Click * Confirm*.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_redshift_cluster
* *Arguments:* logging/enable is set to true.
An example terraform definition of an Amazon Redshift database with logging enabled, resolving the violation:


[source,go]
----
resource "aws_redshift_cluster" "default" {
    ...
    cluster_type       = "single-node"
+   logging {
+     enable = "true"
+   }
  }
----


*CloudFormation* 


* *Resource:* AWS::Redshift::Cluster
* *Arguments:* Properties.BucketName


[source,yaml]
----
Type: "AWS::Redshift::Cluster"
    Properties:
      ...
+     LoggingProperties:
+       BucketName: "your_bucket"
----


---

## AWS Elastic Load Balancer v2 (ELBv2) with access log disabled

**Prisma Cloud Policy ID:** f2a2bcf1-2966-4cb5-9230-bd39c9903a02

**Checkov ID:** CKV_AWS_91

**Severity:** INFO

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

ELBv2 provide access logs that capture information about the TLS requests sent to NLBs.
These access logs can be used to analyze traffic patterns and troubleshoot security and operational issues.
Access logging is an optional feature of ELB that is disabled by default.
There is no additional charge for access logs.
You are charged storage costs for Amazon S3, but not charged for the bandwidth.
After you enable access logging for your load balancer, ELBv2 captures the logs as compressed files and stores them in the Amazon S3 bucket that you specify.

////

### Fix - Runtime


* AWS Console* 



. Go to the Amazon EC2 console at https://console.aws.amazon.com/ec2/.
+
In the navigation pane, choose Load Balancers.

. Select your load balancer.

. On the Description tab, choose Edit attributes.

. On the Edit load balancer attributes page, do the following:

. For Access logs, choose Enable and specify the name of an existing bucket or a name for a new bucket.

. Choose Save.


* CLI Command* 




[source,shell]
----
{
 "aws elbv2 modify-load-balancer-attributes --load-balancer-arn arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188 --attributes Key=access_logs.s3.enabled,Value=true Key=access_logs.s3.bucket,Value=my-loadbalancer-logs Key=access_logs.s3.prefix,Value=myapp",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_lb
* *Arguments:* access_logs - (Optional) An Access Logs block.
Access Logs documented below.


[source,go]
----
resource "aws_lb" "test" {
  ...
  name               = "test-lb-tf"
+ access_logs {
+   bucket  = aws_s3_bucket.lb_logs.bucket
+   prefix  = "test-lb"
+   enabled = true
+ }
}
----


*CloudFormation* 


*Resource: AWS::ElasticLoadBalancingV2::LoadBalancer *Argument: Properties.LoadBalancerAttributes


[source,yaml]
----
Resources:
  Resource0:
    Type: 'AWS::ElasticLoadBalancingV2::LoadBalancer'
    Properties:
      ...
      LoadBalancerAttributes:
+     - Key: access_logs.s3.enabled
+       Value: "true"
----


---

## AWS Elastic Load Balancer (Classic) with access log disabled

**Prisma Cloud Policy ID:** b675c604-e886-43aa-a60f-a9ad1f3742d3

**Checkov ID:** CKV_AWS_92

**Severity:** INFO

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

These access logs can be used to analyze traffic patterns and troubleshoot security and operational issues.
Access logging is an optional feature of ELB that is disabled by default.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_elb
* *Arguments:* access_logs


[source,go]
----
resource "aws_elb" "example" {
  ...
  name = "test-lb-tf"
+  access_logs {
+     bucket  = aws_s3_bucket.lb_logs.bucket
+     enabled = true
+  }
}
----


*CloudFormation* 


* *Resource:* AWS::ElasticLoadBalancing::LoadBalancer
* *Arguments:* Properties.AccessLoggingPolicy.Enabled


[source,yaml]
----
Resources:
  Resource0:
    Type: 'AWS::ElasticLoadBalancing::LoadBalancer'
    Properties:
      ...
      AccessLoggingPolicy:
        ...
+       Enabled: true
----


---

## Neptune logging is not enabled

**Prisma Cloud Policy ID:** a520f182-c20b-4042-95ca-6e0caccf6219

**Checkov ID:** CKV_AWS_101

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy ensures that logging is enabled for Amazon Neptune clusters. Enabling logging for your Neptune clusters is critical for auditing and monitoring purposes. It helps in capturing database activities that can be useful for debugging and compliance requirements. This check validates that `enable_cloudwatch_logs_exports` includes the required log types.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_neptune_cluster
* *Arguments:* enable_cloudwatch_logs_exports


[source,go]
----
resource "aws_neptune_cluster" "Pike" {
  cluster_identifier   = var.DBClusterIdentifier
 
    ...
+ enable_cloudwatch_logs_exports      = ["audit"]
}
----


*CloudFormation* 


* *Resource:* AWS::Neptune::DBCluster
* *Arguments:* Properties.EnableCloudWatchLogExports


[source,yaml]
----
Type: "AWS::Neptune::DBCluster"
    Properties:
        ...
+       EnableCloudwatchLogsExports: ["audit"]
----


---

## AWS API Gateway V2 has Access Logging is disabled

**Prisma Cloud Policy ID:** 85811ee6-0571-4166-9625-095ecf1d0053

**Checkov ID:** CKV_AWS_95

**Severity:** 

**Subtype:** Build

**Frameworks:** CloudFormation

### Description

Enabling access logging for API Gateway V2 (including both HTTP APIs and WebSocket APIs) is critical for monitoring and auditing API usage. 
Access logging provides detailed records of requests sent to your API, including requester IP, requested paths, response status, and latency. 
This information is invaluable for troubleshooting, understanding API usage patterns, and identifying potential security threats. 
This policy ensures that access logging is configured for API Gateway V2 stages, thereby enhancing the observability and security of your API infrastructure.

### Fix - Buildtime

*CloudFormation*

*Resources:* AWS::ApiGatewayV2::Stage, AWS::Serverless::HttpApi
*Logging Configuration:* Ensure the AccessLogSettings property specifies a DestinationArn for storing access logs.


[source,yaml]
----
Resources:
  MyHttpApi:
    Type: AWS::ApiGatewayV2::Stage
    Properties:
      ApiId: !Ref MyApi
      StageName: 'prod'
      AccessLogSettings:
+       DestinationArn: !GetAtt MyLogGroup.Arn
        Format: '{"requestId":"$context.requestId", "ip":"$context.identity.sourceIp", "requestTime":"$context.requestTime", "httpMethod":"$context.httpMethod", "routeKey":"$context.routeKey", "status":"$context.status", "protocol":"$context.protocol", "responseLength":"$context.responseLength"}'
  MyLogGroup:
    Type: AWS::Logs::LogGroup
    Properties:
      LogGroupName: /aws/apigateway/myhttpapi/logs
      RetentionInDays: 365
----

This configuration snippet demonstrates how to enable access logging for an API Gateway V2 stage by specifying a destination ARN for the logs, following best practices for API management and security.


---

## AWS WAF Web Access Control Lists logging is disabled

**Prisma Cloud Policy ID:** 6107761b-b8c4-4c2c-9418-e264f5dc11e6

**Checkov ID:** CKV_AWS_176

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon WAF is a web application firewall service that lets you monitor web requests that are forwarded to Amazon API Gateway APIs, Amazon CloudFront distributions, or Application Load Balancers in order to help protect them from attacks.
To get detailed information about the web traffic analyzed by your Web Access Control Lists (Web ACLs) you must enable logging.
The log entries include the time that Amazon WAF received the request from your AWS resource, detailed information about the request, and the action for the rule that each request matched.
You can also send these logs to an Amazon Kinesis Firehose delivery stream with a configured storage destination.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_waf_web_acl 
* *Attribute:* logging_configuration


[source,text]
----
{
 "resource "aws_waf_web_acl" "example" {
  # ... other configuration ...
  logging_configuration {
    log_destination = "${aws_kinesis_firehose_delivery_stream.example.arn}"

    redacted_fields {
      field_to_match {
        type = "URI"
      }


      field_to_match {
        data = "referer"
        type = "HEADER"
      }

    }
  }

}
",
}
----


---

## AWS RDS Postgres Cluster does not have query logging enabled

**Prisma Cloud Policy ID:** 815e430a-9f43-4d25-b6ef-d93ea5239a1d

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This check ensures that you have enabled query logging set up for your PostgreSQL database instance.
An instance needs to have a non-default parameter group and two parameters set - that of _log_statement_ and _log_min_duration_statement_, these need to be set to _all_ and _1_ respectively to get sufficient logs.
_Note_ Setting querying logging can expose secrets (including passwords) from your queries, - restrict and encrypt to mitigate.

### Fix - Buildtime


*Terraform* 


You will need to have a resource aws_db_instance that refers to your aws_db_parameter_group
attribute: parameter_group_name.

With that in place the following parameters need to be set:


[source,go]
----
resource "aws_rds_cluster_parameter_group" "examplea" {
  name = "rds-cluster-pg"
  family      = "aurora5.7"
  description = "RDS default cluster parameter group"

+  parameter {
+    name="log_statement"
+    value="all"
+  }

+  parameter {
+    name="log_min_duration_statement"
+    value="1"
+  }
}
----

For more details see the aws docs here: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.Concepts.PostgreSQL.html


---

## AWS WAF2 does not have a Logging Configuration

**Prisma Cloud Policy ID:** 2ab53e6b-4272-43a8-ba6a-cc30add35ca9

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

You can enable comprehensive logging on a web access control list (web ACL) using an Amazon Kinesis Data Firehose stream destined to an Amazon S3 bucket in the same Region.
To do so, you must use three AWS services: AWS WAF to create the logs Kinesis Data Firehose to receive the logs Amazon S3 to store the logs Note: AWS WAF and Kinesis Data Firehose must be running in the same Region.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_wafv2_web_acl
* *Attribute*: visibility_config - (Required) Defines and enables Amazon CloudWatch metrics and web request sample collection.
See Visibility Configuration below for details.


[source,go]
----
resource "aws_wafv2_web_acl" "example" {
  name        = "rate-based-example"
  description = "Example of a rate based statement."
  scope       = "REGIONAL"

  ...
++    visibility_config {
      cloudwatch_metrics_enabled = false
      metric_name                = "friendly-rule-metric-name"
      sampled_requests_enabled   = false
    }
  }

++ resource "aws_wafv2_web_acl_logging_configuration" "example" {
  log_destination_configs = [aws_kinesis_firehose_delivery_stream.example.arn]
  resource_arn            = aws_wafv2_web_acl.example.arn
  redacted_fields {
    single_header {
      name = "user-agent"
    }
  }
}
----


---

## DocDB TLS is disabled

**Prisma Cloud Policy ID:** a6ed2eba-5411-4c7e-9a81-0d9def87ecfe

**Checkov ID:** CKV_AWS_90

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

TLS can be used to encrypt the connection between an application and a DocDB cluster.
By default, encryption in transit is enabled for newly created clusters.
It can optionally be disabled when the cluster is created, or at a later time.
When enabled, secure connections using TLS are required to connect to the cluster.

////

### Fix - Runtime


* AWS Console* 



. Sign in to the AWS Management Console, and open the Amazon DocumentDB console at https://console.aws.amazon.com/docdb.

. In the left navigation pane, choose Clusters.

. In the list of clusters, select the name of your cluster.

. The resulting page shows the details of the cluster that you selected.
+
Scroll down to Cluster details.
+
At the bottom of that section, locate the parameter group's name below Cluster parameter group.


* CLI Command* 




[source,shell]
----
{
 "aws docdb describe-db-clusters \\
    --db-cluster-identifier sample-cluster \\
    --query 'DBClusters[*].[DBClusterIdentifier,DBClusterParameterGroup]'    ",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_docdb_cluster_parameter_group
* *Argument:* parameter - (Optional) A list of documentDB parameters to apply.


[source,go]
----
resource "aws_docdb_cluster_parameter_group" "example" {
  ...
  name        = "example"
+ parameter {
+   name  = "tls"
+   value = "enabled"
+  }
}
----


*CloudFormation* 


* *Resource:* AWS::DocDB::DBClusterParameterGroup
* *Argument:* Parameters.tls


[source,yaml]
----
Resources:
  DocDBParameterGroupEnabled:
    Type: AWS::DocDB::DBClusterParameterGroup
    Properties: 
        ...
      Parameters: 
        ...
-       tls: "disabled"
+               tls: "enabled"
----


---

## Deletion protection disabled for load balancer

**Prisma Cloud Policy ID:** 9be5d82a-e667-49a5-bb21-c36ebec22f66

**Checkov ID:** CKV_AWS_113

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies Elastic Load Balancers v2 (ELBv2) which are configured with deletion protection feature disabled.
Enabling delete protection for these ELBs prevents irreversible data loss resulting from accidental or malicious operations.
For more details refer: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#deletion-protection

////

### Fix - Runtime


AWS Console



. Log in to the AWS console

. In the console, select the specific region from the region drop-down on the top right corner, for which the alert is generated

. Go to the EC2 Dashboard, and select 'Load Balancers'

. Click on the reported Load Balancer

. On the Description tab, choose 'Edit attributes'

. On the Edit load balancer attributes page, select 'Enable' for 'Delete Protection'

. Click on 'Save' to save your changes
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_lb
* *Arguments:* enable_deletion_protection


[source,go]
----
resource "aws_lb" "test_success" {
  ...
+ enable_deletion_protection = true
}
----


---

## AWS CloudFront web distribution using insecure TLS version

**Prisma Cloud Policy ID:** 45e37556-3d26-4cdb-8780-5b7fc5f60e01

**Checkov ID:** CKV_AWS_174

**Severity:** LOW

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies AWS CloudFront web distributions which are configured with TLS versions for HTTPS communication between viewers and CloudFront. As a best practice, use recommended TLSv1.2_2021 as the minimum protocol version in your CloudFront distribution security policies.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_cloudfront_distribution
* *Arguments:* minimum_protocol_version


[source,go]
----
resource "aws_cloudfront_distribution" "pass" {
...

  viewer_certificate {
    cloudfront_default_certificate = false
    minimum_protocol_version = "TLSv1.2_2018"
  }
}
----


*CloudFormation*

To fix this issue, ensure that the `MinimumProtocolVersion` property in the `ViewerCertificate` configuration of the `AWS::CloudFront::Distribution` resource is set to one of the approved TLS v1.2 versions (`TLSv1.2_2018`, `TLSv1.2_2019`, or `TLSv1.2_2021`).

Example:

[source,json]
----
{
  "Resources": {
    "MyCloudFrontDistribution": {
      "Type": "AWS::CloudFront::Distribution",
      "Properties": {
        "DistributionConfig": {
          "ViewerCertificate": {
            "MinimumProtocolVersion": "TLSv1.2_2021",
            ...
          },
          ...
        }
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyCloudFrontDistribution:
    Type: AWS::CloudFront::Distribution
    Properties:
      DistributionConfig:
        ViewerCertificate:
          MinimumProtocolVersion: TLSv1.2_2021
          ...
        ...
----


---

## AWS WAF does not have associated rules

**Prisma Cloud Policy ID:** c6f2d03c-d2fd-491d-9a29-f555709a47ae

**Checkov ID:** CKV_AWS_175

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

AWS WAF is a web application firewall that helps protect web applications from attacks by allowing you to configure rules that allow, block, or monitor (count) web requests based on conditions that you define.
These conditions include IP addresses, HTTP headers, HTTP body, URI strings, SQL injection and cross-site scripting.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_wafv2_web_acl
* *Attribute* rule - (Optional) The rule blocks used to identify the web requests that you want to allow, block, or count.
See Rules below for details.


[source,go]
----
{
 "resource "aws_wafv2_web_acl" "example" {
  name        = "managed-rule-example"
  description = "Example of a managed rule."
  scope       = "REGIONAL"

  default_action {
    allow {}
  }


+  rule {
    name     = "rule-1"
    priority = 1

    override_action {
      count {}
    }


    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesCommonRuleSet"
        vendor_name = "AWS"

        excluded_rule {
          name = "SizeRestrictions_QUERYSTRING"
        }


        excluded_rule {
          name = "NoUserAgent_HEADER"
        }


        scope_down_statement {
          geo_match_statement {
            country_codes = ["US", "NL"]
          }

        }
      }

    }

    visibility_config {
      cloudwatch_metrics_enabled = false
      metric_name                = "friendly-rule-metric-name"
      sampled_requests_enabled   = false
    }

  }

  tags = {
    Tag1 = "Value1"
    Tag2 = "Value2"
  }


  visibility_config {
    cloudwatch_metrics_enabled = false
    metric_name                = "friendly-metric-name"
    sampled_requests_enabled   = false
  }

}
",
}
----


---

## AWS CloudFront distribution does not have a strict security headers policy attached

**Prisma Cloud Policy ID:** 

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Amazon CloudFront is a content delivery network (CDN) that delivers static and dynamic web content using a global network of edge locations.
CloudFront introduced response headers policies to address this need and give the customers more control in defining header modifications performed by CloudFront.
While it has been possible to manipulate response headers with CloudFront's edge serverless options, typically it doesn't require a custom logic unique to the use case.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_cloudfront_distribution
* *Argument:* response_headers_policy_id (Optional) - The identifier for a response headers policy.


[source,go]
----
resource "aws_cloudfront_distribution" "s3_distribution" {
  origin {
    domain_name = aws_s3_bucket.b.bucket_regional_domain_name
    origin_id   = local.s3_origin_id

    s3_origin_config {
      origin_access_identity = "origin-access-identity/cloudfront/ABCDEFG1234567"
    }
  }

+  default_cache_behavior {
+    response_headers_policy_id = aws_cloudfront_response_headers_policy.pass.id
+  }
----


---

## MWAA environment is publicly accessible

**Prisma Cloud Policy ID:** 369e3a34-26a8-4ac2-92ba-2b779349c877

**Checkov ID:** 

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Managed Workflows for Apache Airflow (MWAA) is a managed orchestration service that makes it easier to execute Apache Airflow workflows in the cloud. Ensuring the environment is not publicly accessible helps in preventing unauthorized access. Public accessibility may expose sensitive information or make the environment susceptible to threats.

We recommend setting the MWAA environment's `webserver_access_mode` attribute to `PRIVATE_ONLY` to ensure that the environment remains inaccessible to the public. If the `webserver_access_mode` attribute does not exist or is set to any other value, it indicates that the environment may be publicly accessible.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_mwaa_environment
* *Arguments:* webserver_access_mode

[source,go]
----
resource "aws_mwaa_environment" "example" {
  //... [Other resource configurations]

  + webserver_access_mode = "PRIVATE_ONLY"
}
----



---

## AWS S3 Buckets has block public access setting disabled

**Prisma Cloud Policy ID:** 39bced69-0875-4e10-a8e6-bffb1c5b3319

**Checkov ID:** CKV_AWS_53

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy ensures that Amazon S3 buckets have the `block public ACLs` setting enabled. Blocking public ACLs helps prevent the exposure of sensitive data by ensuring that public access permissions are not granted through ACLs. This setting is crucial for maintaining the security and privacy of the data stored in S3 buckets. This policy checks whether the `BlockPublicAcls` option is enabled in the `PublicAccessBlockConfiguration` of S3 buckets.

### Fix - Buildtime


*Terraform* 


[source,go]
----
resource "aws_s3_bucket_public_access_block" "example" {
  ...
  
+ block_public_acls   = true
}
----


*CloudFormation*

To fix this issue, ensure that the `BlockPublicAcls` property in the `PublicAccessBlockConfiguration` of the `AWS::S3::Bucket` resource is set to `true`.

Example:

[source,json]
----
{
  "Resources": {
    "MyS3Bucket": {
      "Type": "AWS::S3::Bucket",
      "Properties": {
        "BucketName": "example-bucket",
        "PublicAccessBlockConfiguration": {
          "BlockPublicAcls": true,
          ...
        }
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyS3Bucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: example-bucket
      PublicAccessBlockConfiguration:
        BlockPublicAcls: true
        ...
----

---

## AWS S3 Bucket BlockPublicPolicy is not set to True

**Prisma Cloud Policy ID:** 93d2336f-0c9c-448e-b18e-bc7122cbf8a0

**Checkov ID:** CKV_AWS_54

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy ensures that Amazon S3 buckets have the `block public policy` setting enabled. Enabling this setting ensures that public bucket policies cannot be set, which helps prevent unauthorized access to the data stored in the S3 bucket. This policy checks whether the `BlockPublicPolicy` option is enabled in the `PublicAccessBlockConfiguration` of S3 buckets.

### Fix - Buildtime


*Terraform* 


To fix this issue, ensure that the `block_public_policy` property in the `aws_s3_bucket_public_access_block` resource is set to `true`.


[source,go]
----
resource "aws_s3_bucket_public_access_block" "artifacts" {
  ...
+ block_public_policy = true
}
----


*CloudFormation*

To fix this issue, ensure that the `BlockPublicPolicy` property in the `PublicAccessBlockConfiguration` of the `AWS::S3::Bucket` resource is set to `true`.

Example:

[source,yaml]
----
Resources:
  MyS3Bucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: example-bucket
      PublicAccessBlockConfiguration:
+        BlockPublicPolicy: true
        ...
----


---

## AWS S3 bucket IgnorePublicAcls is not set to True

**Prisma Cloud Policy ID:** 28a820e2-f227-45aa-a80c-1873efb2d0b1

**Checkov ID:** CKV_AWS_55

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

The IgnorePublicAcls setting causes S3 to ignore all public ACLs on a bucket and any objects that it contains.
Enabling this setting does not affect the persistence of any existing ACLs and does not prevent new public ACLs from being set.
This setting will block public access granted by ACLs while still allowing PUT Object calls that include a public ACL.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_bucket_public_access_block
* *Arguments:* ignore_public_acls


[source,go]
----
resource "aws_s3_bucket_public_access_block" "artifacts" {
  ...
  restrict_public_buckets = true
+ ignore_public_acls=true
}
----



*CloudFormation* 


* *Resource:* AWS::S3::Bucket
* *Arguments:* Properties.PublicAccessBlockConfiguration.IgnorePublicAcls


[source,yaml]
----
Type: 'AWS::S3::Bucket'
    Properties:
    ...
    PublicAccessBlockConfiguration:
        ...
+       IgnorePublicAcls: true
----


---

## AWS S3 bucket RestrictPublicBucket is not set to True

**Prisma Cloud Policy ID:** ed4af42c-c3fc-4857-aca8-3b254a141465

**Checkov ID:** CKV_AWS_56

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

The S3 Block Public Access configuration enables specifying whether S3 should restrict public bucket policies for buckets in this account.
Setting  RestrictPublicBucket to TRUE restricts access to buckets with public policies to only AWS services and authorized users within this account.
Enabling this setting does not affect previously stored bucket policies.
Public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_bucket_public_access_block
* *Arguments:* restrict_public_buckets


[source,go]
----
resource "aws_s3_bucket_public_access_block" "artifacts" {
  ...
+ restrict_public_buckets = true
}
----


*CloudFormation* 


* *Resource:* AWS::S3::Bucket
* *Arguments:* Properties.PublicAccessBlockConfiguration.RestrictPublicBuckets


[source,yaml]
----
Type: 'AWS::S3::Bucket'
    Properties:
      ...
      PublicAccessBlockConfiguration:
        ...
+       RestrictPublicBuckets: true
----


---

## AWS S3 bucket policy overly permissive to any principal

**Prisma Cloud Policy ID:** 8827bbb9-bf4b-4d39-a21d-dcf62037244d

**Checkov ID:** CKV_AWS_70

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The Principal element specifies the user, account, service, or other entity that is allowed or denied access to a resource.
In Amazon S3, a Principal is the account or user who is allowed access to the actions and resources in the statement.
When added to a bucket policy, the principal is the user, account, service, or other entity that is the recipient of this permission.
When you set the wildcard ("_") as the Principal value you essentially grant permission to everyone.
This is referred to as anonymous access.
The following statements are all considered Anonymous Permissions.

[source,shell]
----
## Example 1
"Principal":"*"

## Example 2
"Principal":{"AWS":"*"}

## Example 2
"Principal":{"AWS":["*", ...]}
----


When you grant anonymous access, anyone in the world can access your bucket.
It is highly recommend to *never* grant any kind of anonymous write access to your S3 bucket.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/s3/ [Amazon S3 console].

. Select the * Permissions* tab, then select * Bucket Policy*.

. Remove policies for s3:List* actions for principals '*'.
+
If necessary, modify the policy instead, to limit the access to specific principals.
////

### Fix - Buildtime


*Terraform* 



[source,go]
----
resource "aws_s3_bucket" "bucket" {
  bucket = "bucket"

  policy = <<POLICY
{
    "Id": "Policy1597273448050",
    "Version": "2012-10-17",
    "Statement": [
        {
            "Action": [
                "s3:GetObject"
            ],
            "Effect": "Allow",
            "Resource": "arn:aws:s3:::bucket/*",
-           "Principal": "*"
        },
     ...
----


---

## S3 bucket policy allows lockout all but root user

**Prisma Cloud Policy ID:** 82908c8a-6bb8-4c63-b4b5-24967c9f7145

**Checkov ID:** CKV_AWS_93

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is designed to prevent configuration policies that could potentially lock out non-root users from accessing S3 buckets. This check is vital for maintaining access control in AWS environments and ensuring that bucket policies do not inadvertently create security risks by overly restrictive configurations.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_bucket, aws_s3_bucket_policy
* *Argument:* policy

Do not deny overly broad actions with a broad set of resources for all principals in an S3 policy.

[source,go]
----
resource "aws_s3_bucket" "example" {
  bucket = "example"
}

resource "aws_s3_bucket_policy" "example" {
  bucket = aws_s3_bucket.example.id

  policy = <<POLICY
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Deny",
-      "Principal": "*",
+      "Principal": { "AWS":"some_arn" },
      "Action": "s3:*",
+      "Resource": ["arn:aws:s3:::example/*", "arn:aws:s3:::example"]
    }
  ]
}
POLICY
}
----


---

## EC2 user data exposes secrets

**Prisma Cloud Policy ID:** 276ece49-0f89-401c-80bd-a0d41d334719

**Checkov ID:** CKV_AWS_46

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

*User Data* is a metadata field of an EC2 instance that allows custom code to run after the instance is launched.
It contains code exposed to any entity which has the most basic access to EC2, even read-only configurations.
This code is not encrypted.
Removing secrets from easily-accessed unencrypted places reduces the risk of passwords, private keys and more from being exposed to third parties.

////

### Fix - Runtime


* CLI Command* 


To see the secret, run the following CLI command:
[,bash]
----
aws ec2 describe-instance-attribute
--attribute userData
--region & lt;REGION>
--instance-id & lt;INSTANCE_ID>
--query UserData.Value
--output text > encodeddata; base64
--decode encodeddata
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_instance
* *Argument:* user_data In this case, the analysis has found a likely AWS secret being used in your user_data.

Remove these secrets, substitute with dynamic (i.e.
Obtain from Vault) or use instance profiles.


[source,go]
----
resource "aws_instance" "web" {
    ...
    instance_type = "t3.micro"
-    user_data = "access_key=123456ABCDEFGHIJZTLA and secret_key=AAAaa+Aa4AAaAA6aAkA0Ad+Aa8aA1aaaAAAaAaA"
}
----


*CloudFormation* 


* *Resource:* AWS::EC2::Instance
* *Argument:* Properties.UserData


[source,yaml]
----
Resources:
  Instance:
    Type: AWS::EC2::Instance
    Properties:
      ...
-     UserData: "..."
----


---

## Lambda function's environment variables expose secrets

**Prisma Cloud Policy ID:** 437d3791-e184-445c-8487-615267f8af83

**Checkov ID:** CKV_AWS_45

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

A function's metadata includes environment variable fields that contain small configurations that help the function execute.
These variables can be accessed by any entity with the most basic read-metadata-only permissions, and cannot be encrypted.
Lambda runtime makes environment variables available without passing secrets in code or environment variables.
We recommend you remove secrets from unencrypted places, especially if they can be easily accessed, to reduce the risk of exposing data to third parties.

////

### Fix - Runtime


* CLI Command* 


To see the secrets, run the following CLI command:


[source,shell]
----
{
 "aws lambda get-function-configuration 
--region & lt;REGION> 
--function-name & lt;FUNCTION_NAME> 
--query Environment.Variables",
}
----
////

### Fix - Buildtime


*CloudFormation* 


* *Resource:* AWS::Lambda::Function
* *Arguments:* Properties.Environment.Variables


[source,yaml]
----
Type: AWS::Lambda::Function
    Properties:
        ...
        Environment:
            Variables:
                key1: not_a_secret
-           key2: secret
----

*Terraform* 


* *Resource:* aws_lambda_function
* *Argument* Block Environment Attribute variables


[source,go]
----
resource "aws_lambda_function" "fail" {
  function_name = "test-env"
  role = ""
  runtime = "python3.8"

  environment {
    variables = {
-      AWS_ACCESS_KEY_ID     = "AKIAIOSFODNN7EXAMPLE",
-      AWS_SECRET_ACCESS_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
-      AWS_DEFAULT_REGION    = "us-west-2"
     }
  }
}
----

In this case the permissions would be better being added to an IAM Role.


---

## AWS access keys and secrets are hard coded in infrastructure

**Prisma Cloud Policy ID:** 4cda0308-4a5b-47bb-ad2c-2029c0c01171

**Checkov ID:** CKV_AWS_41

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,Serverless,TerraformPlan

### Description

When accessing AWS programmatically users can select to use an access key to verify their identity, and the identity of their applications.
An access key consists of an access key ID and a secret access key.
Anyone with an access key has the same level of access to AWS resources.
We recommend you protect access keys and keep them private.
Specifically, do not store hard coded keys and secrets in infrastructure such as code, or other version-controlled configuration settings.

### Fix - Buildtime


*Terraform* 


You really should not add your secrets to your Infrastructure code, obtain AWS through the keychain e.g.
via Environmental variables.
Remove any reference to access_key and secret_key.


[source,text]
----
provider "aws" {
  region = var.region
  - access_key = "NOTEXACTLYAKEY"
  - secret_key = "NOTACTUALLYASECRET"
}
----


---

## AWS Lambda functions with tracing not enabled

**Prisma Cloud Policy ID:** e38f45e2-eed5-4617-bbe8-3619b21dd419

**Checkov ID:** CKV_AWS_50

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

X-Ray tracing in lambda functions allows you to visualize and troubleshoot errors and performance bottlenecks, and investigate requests that resulted in an error.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/lambda/ [Amazon Lambda console].

. Open the function to modify.

. Click the * Configuration* tab.

. Open the * Monitoring and operations tools* on the left side.

. Click * Edit*.

. Enable * Active tracing* for AWS X-ray.

. Click * Save*.


* CLI Command* 


To enable X-Ray tracing for a function, use the following command:
----
aws lambda update-function-configuration --function-name MY_FUNCTION \
--tracing-config Mode=Active
----
////

### Fix - Buildtime


*Terraform* 


Add the following block to a Terraform Lambda resource to add X-Ray tracing:


[source,go]
----
tracing_config {
  mode = "Active"
}
----

*CloudFormation* 


For CloudFormation, use the following block under `Properties`:


[source,yaml]
----
"TracingConfig": {
  "Mode": "Active"
}
----


---

## AWS Lambda encryption settings environmental variable is not set properly

**Prisma Cloud Policy ID:** b3c159b3-00cb-42f3-8841-14e434421947

**Checkov ID:** CKV_AWS_173

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy checks the encryption settings for environment variables in AWS Lambda functions. It's essential to use a KMS key for encrypting environment variables to protect sensitive data. If environment variables are provided, a KMS key must be specified. This policy checks whether the `kms_key_arn` is set when environment variables are used in a Lambda function.

### Fix - Buildtime


*Terraform*

To fix this issue, ensure that when environment variables are specified in the `aws_lambda_function` resource, the `kms_key_arn` property is also set to a valid KMS key ARN.

Example:

[source,go]
----
resource "aws_lambda_function" "example" {
  ...
  environment {
    variables = {
      EXAMPLE_VAR = "example-value"
    }
  }

  kms_key_arn = "arn:aws:kms:us-west-2:123456789012:key/example-key-arn"
}
----


*CloudFormation*

To fix this issue, ensure that when environment variables are specified in the `AWS::Lambda::Function` or `AWS::Serverless::Function` resource, the `KmsKeyArn` property is also set to a valid KMS key ARN.

Example for AWS Lambda Function:

[source,json]
----
{
  "Resources": {
    "MyLambdaFunction": {
      "Type": "AWS::Lambda::Function",
      "Properties": {
        ...
        "Environment": {
          "Variables": {
            "EXAMPLE_VAR": "example-value"
          }
        },
+        "KmsKeyArn": "arn:aws:kms:us-west-2:123456789012:key/example-key-arn",
        ...
      }
    }
  }
}
----

Example for AWS Serverless Function:

[source,yaml]
----
Resources:
  MyServerlessFunction:
    Type: AWS::Serverless::Function
    Properties:
      ...
      Environment:
        Variables:
          EXAMPLE_VAR: example-value
+      KmsKeyArn: arn:aws:kms:us-west-2:123456789012:key/example-key-arn
----

---

## AWS QLDB ledger has deletion protection is disabled

**Prisma Cloud Policy ID:** 7b025835-c70a-432b-8ee3-d791db453691

**Checkov ID:** CKV_AWS_172

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon Quantum Ledger Database (Amazon QLDB) is a fully managed ledger database for cryptographically verifiable transaction logging.
You can use the QLDB API or the AWS Command Line Interface (AWS CLI) to create, update, and delete ledgers in Amazon QLDB.
You can also list all the ledgers in your account, or get information about a specific ledger.
Deletion protection is enabled by default.
To successfully delete this resource via Terraform, deletion_protection = false must be applied before attempting deletion.
In CloudFormation the flag that prevents a ledger from being deleted by any user.
If not provided on ledger creation, this feature is enabled (true) by default.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_qldb_ledger
* *Arguments:*  deletion_protection


[source,go]
----
resource "aws_qldb_ledger" "sample-ledger" {
  name             = "sample-ledger"
  permissions_mode = "STANDARD"
+ deletion_protection = true 
}
----



*CloudFormation* 


* *Resource:* AWS::QLDB::Ledger
* *Arguments:*  DeletionProtection


[source,yaml]
----

Type: AWS::QLDB::Ledger
Properties: 
+  DeletionProtection: true
  KmsKey: String
  Name: String
  PermissionsMode: String
  Tags: 
    - Tag
----


---

## AWS Elasticsearch domain Encryption for data at rest is disabled

**Prisma Cloud Policy ID:** 0a54c279-d08a-4443-a93b-6d109addd964

**Checkov ID:** CKV_AWS_5

**Severity:** LOW

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies Elasticsearch domains for which encryption is disabled. Encryption of data at rest is required to prevent unauthorized users from accessing the sensitive information available on your Elasticsearch domains components. This may include all data of file systems, primary and replica indices, log files, memory swap files and automated snapshots. The Elasticsearch uses AWS KMS service to store and manage the encryption keys. It is highly recommended to implement encryption at rest when you are working with production data that have sensitive information, to protect from unauthorized access.

### Fix - Buildtime


*Terraform*

* *Resource:* aws_elasticsearch_domain
* *Arguments:* encrypt_at_rest

To fix this issue, you should ensure that your Elasticsearch domain configuration has the `encrypt_at_rest` property enabled. Below is an example of how to set this property in a Terraform configuration:

[source,go]
----
resource "aws_elasticsearch_domain" "example" {
  domain_name = "example"
  
  encrypt_at_rest {
    enabled = true
  }
}
----


*CloudFormation* 


* *Resource:* AWS::Elasticsearch::Domain 
* *Argument:* Properties.EncryptionAtRestOptions.Enabled

To mitigate this issue, ensure that the `EncryptAtRestOptions` property in the `AWS::Elasticsearch::Domain` resource is properly configured to enable encryption at rest.

Example:

[source,json]
----
{
  "Resources": {
    "ExampleElasticsearchDomain": {
      "Type": "AWS::Elasticsearch::Domain",
      "Properties": {
        "DomainName": "example",
        "EncryptAtRestOptions": {
          "Enabled": true
        }
        ...
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  ExampleElasticsearchDomain:
    Type: AWS::Elasticsearch::Domain
    Properties:
      DomainName: example
      EncryptAtRestOptions:
        Enabled: true
      ...
----


---

## AWS Elasticsearch does not have node-to-node encryption enabled

**Prisma Cloud Policy ID:** f978f4db-d9b9-41df-bf4f-d8ce52019a9c

**Checkov ID:** CKV_AWS_6

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation, Terraform, TerraformPlan, Serverless

### Description

The AWS Elasticsearch Service allows you to host sensitive workloads with node-to-node encryption using Transport Layer Security (TLS) for all communications between instances in a cluster.
Node-to-node encryption ensures that any data sent to the Amazon Elasticsearch Service domain over HTTPS remains encrypted in-flight while it is being distributed and replicated between the nodes.

### Fix - Buildtime

*Terraform*

To fix this issue, ensure that the `node_to_node_encryption` block in the `aws_elasticsearch_domain` or `aws_opensearch_domain` resource is configured with `enabled` set to `true`.

Example:

[source,go]
----
resource "aws_elasticsearch_domain" "example" {
  ...
  node_to_node_encryption {
    enabled = true
  }
}
----


*CloudFormation* 


* *Resource:* AWS::Elasticsearch::Domain 
* *Argument:* Properties.NodeToNodeEncryptionOptions.Enabled


[source,yaml]
----
{
 "Resources:
  ElasticsearchDomain:
    Type: AWS::Elasticsearch::Domain
    Properties:
      ...
      NodeToNodeEncryptionOptions:
+       Enabled: True",
}
----


---

## AWS Elasticsearch domain is not configured with HTTPS

**Prisma Cloud Policy ID:** 0dfd7218-7605-4323-a143-8204ca83faea

**Checkov ID:** CKV_AWS_83

**Severity:** MEDIUM

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies Elasticsearch domains that are not configured with HTTPS. Amazon Elasticsearch domains allow all traffic to be submitted over HTTPS, ensuring all communications between application and domain are encrypted. It is recommended to enable HTTPS so that all communication between the application and all data access goes across an encrypted communication channel to eliminate man-in-the-middle attacks.

### Fix - Buildtime

*Terraform*

* *Resource:* aws_elasticsearch_domain, aws_opensearch_domain
* *Arguments:* domain_endpoint_options

To fix this issue, you should ensure that your Elasticsearch or OpenSearch domain enforces HTTPS by setting the `enforce_https` option to `true` in the `domain_endpoint_options` block as shown below:

[source,go]
----
resource "aws_elasticsearch_domain" "example" {
  domain_name = "example-domain"

  domain_endpoint_options {
+    enforce_https = true
  }
}
----


*CloudFormation* 


* *Resource:* AWS::Elasticsearch::Domain
* *Argument:* Properties.DomainEndpointOptions.EnforceHTTPS


[source,yaml]
----
Resources:
  Resource0:
    Type: 'AWS::Elasticsearch::Domain'
    Properties:
        ...
      DomainEndpointOptions:
+       EnforceHTTPS: True
----


---

## AWS Elasticsearch domain logging is not enabled

**Prisma Cloud Policy ID:** e1acdde6-67fc-4c86-b9f9-a22f87aef03b

**Checkov ID:** CKV_AWS_84

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon Elasticsearch Service (Amazon ES) exposes logs through CloudWatch. ES logs enable troubleshooting performance and stability issues, as well as audit logs to track user activity for compliance purposes.
Supported ES logs include error logs, search slow logs, index slow logs, and audit logs.
All logs are disabled by default.

We recommend you enable Elasticsearch domain logging.

NOTE: If enabled, standard CloudWatch pricing applies.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/es/home [Amazon Elasticsearch console].

. In the navigation pane, under * My domains*, select the domain that you want to update.
+
4.Navigate to the * Logs* tab.
+
For the log that you are working with, select * Enable*.

. Create a * CloudWatch log group*, or select an existing one.

. Select an access policy that contains the appropriate permissions, or create a new policy.
+
Select * Enable*.

. The * status* of your domain changes from * Active* to * Processing*.
+
Prior to log publishing being enabled, the status of your domain must return to * Active*.


* CLI Command* 


Before you can enable log publishing, you need a CloudWatch log group.
If you don't already have one, you will need to can create one.


[source,shell]
----
{
 "aws logs put-resource-policy --policy-name my-policy --policy-document & lt;policy_doc_json>",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_elasticsearch_domain
* *Arguments:* log_publishing_options - (Optional) Options for publishing slow and application logs to CloudWatch Logs.
This block can be declared multiple times, for each log_type, within the same resource.


[source,go]
----
{
 "resource "aws_elasticsearch_domain" "example" {
  ...
  domain_name           = "example"
  log_publishing_options {
    cloudwatch_log_group_arn = aws_cloudwatch_log_group.example.arn
    log_type                 = "INDEX_SLOW_LOGS"
  }

}
",
 
}
----


*CloudFormation* 


* *Resource:* AWS::Elasticsearch::Domain
* *Arguments:* Properties.LogPublishingOptions.AUDIT_LOGS.Enabled


[source,yaml]
----
{
 "Resources:
  Resource0:
    Type: 'AWS::Elasticsearch::Domain'
    Properties:
      ...
      LogPublishingOptions:
        AUDIT_LOGS:
+         Enabled: True
          ...
",
       
}
----


---

## Alibaba Cloud MongoDB is not deployed inside a VPC

**Prisma Cloud Policy ID:** 8f96497a-ecbd-4ee2-a77b-4495a21d521e

**Checkov ID:** CKV_ALI_41

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Deploying your MongoDB database inside a VPC helps protect your data from unauthorized access or tampering by isolating the database from the public internet.
By deploying your database inside a VPC, you can help ensure that only authorized users with the correct permissions can access the data, and that the data is protected from external threats such as hackers or malware.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "alicloud_mongodb_instance" "pass" {
  engine_version      = "3.4"
  db_instance_class   = "dds.mongo.mid"
  db_instance_storage = 10
  vswitch_id          = alicloud_vswitch.ditch.id
  security_ip_list    = ["0.0.0.0/0","10.168.1.12", "100.69.7.112"]
  kms_encryption_context= {

  }
  # tde_status = "Disabled"
  ssl_action = "Close"
  # not set
  network_type = "VPC"
}

resource "alicloud_vswitch" "ditch" {
  vpc_id     = "anyoldtripe"
  cidr_block = "0.0.0.0/0"
}
----


---

## AWS EC2 Instance IAM Role not enabled

**Prisma Cloud Policy ID:** 8f2a2ff7-b484-463d-95df-aecd038f62b0

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

AWS provides Identity Access Management (IAM) roles to securely access AWS services and resources.
The role is an identity with permission policies that define what the identity can and cannot do in AWS.
As a best practice, create IAM roles and attach the role to manage EC2 instance permissions securely instead of distributing or sharing keys or passwords

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_instance
* *Arguments:* iam_instance_profile


[source,yaml]
----
resource "aws_instance" "pass" {
  ami           = "ami-005e54dee72cc1d00" # us-west-2
  instance_type = "t2.micro"
  iam_instance_profile = "test"

  network_interface {
    network_interface_id = aws_network_interface.foo.id
    device_index         = 0
  }

  credit_specification {
    cpu_credits = "unlimited"
  }
}
----


---

## IAM User has access to the console

**Prisma Cloud Policy ID:** a1a40ccc-c0d9-40dc-8bbe-a76d859cbff6

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is generally a good security practice to ensure that IAM users do not have access to the AWS Management Console.
This can help to reduce the risk of unauthorized access to your AWS resources and prevent potential data breaches.
By denying console access to IAM users, you can ensure that only authorized administrators have access to the console.

### Fix - Buildtime


*Terraform* 




[source,go]
----
{
 "resource "aws_iam_user" "pass" {
  name = "tech-user"
}


resource "aws_iam_user_login_profile" "fail" {
  user    = aws_iam_user.fail.name
}


##not connected with pgp_key value",
}
----


---

## AWS API Gateway caching is disabled

**Prisma Cloud Policy ID:** 09e59cb9-5aaf-489a-a20a-9b6a4246c0ca

**Checkov ID:** CKV_AWS_120

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,CloudFormation

### Description

This checks that all methods in an Amazon API Gateway stage to ensure that they have caching enabled.
As AWS puts it "With caching, you can reduce the number of calls made to your endpoint and also improve the latency of requests to your API" and so if you need to minimise those, this will help.
See the AWS docs for more information: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html

////

### Fix - Runtime
To configure API caching for a given stage:
* Go to the API Gateway console.
* Choose the API.
* Choose Stages.
* In the Stages list for the API, choose the stage.
* Choose the Settings tab.
* Choose Enable API cache.
Wait for the cache creation to complete.
////

### Fix - Buildtime


*Cloudformation* 


* *Resource:* AWS::ApiGateway::Stage
* *Arguments:* CacheClusterEnabled


[source,go]
----
Resources:
  Prod:
    Type: AWS::ApiGateway::Stage
    Properties:
      ...
      + CacheClusterEnabled: True
----

//### Fix - Buildtime


*Terraform* 


* *Resource:* aws_api_gateway_stage
* *Arguments:* cache_cluster_enabled


[source,go]
----
resource "aws_api_gateway_stage" "example" {
...
  + cache_cluster_enabled = true
...
}
----


---

## API Gateway stage does not have logging level defined appropriately

**Prisma Cloud Policy ID:** db7e1267-8931-436b-a841-8daf058afffe

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is generally a good practice to define the logging level for your API Gateway stages appropriately because it allows you to capture and review detailed information about the requests and responses handled by your API.
This can be especially useful for debugging issues, analyzing the usage patterns of your API, and identifying potential performance bottlenecks.
By default, the logging level for API Gateway stages is set to "OFF", which means that no logs are generated.
You can choose to enable logging at the "ERROR" level, which will capture only log entries that correspond to error responses generated by your API.
Alternatively, you can enable logging at the "INFO" level, which will capture log entries for both error responses and successful requests.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_api_gateway_rest_api, aws_api_gateway_deployment, aws_api_gateway_method_settings


[source,go]
----
resource "aws_api_gateway_rest_api" "ok_example" {
  body = jsonencode({
    openapi = "3.0.1"
    info = {
      title   = "ok_example"
      version = "1.0"
    }
    paths = {
      "/path1" = {
        get = {
          x-amazon-apigateway-integration = {
            httpMethod           = "GET"
            payloadFormatVersion = "1.0"
            type                 = "HTTP_PROXY"
            uri                  = "https://ip-ranges.amazonaws.com/ip-ranges.json"
          }
        }
      }
    }
  })

  name = "ok_example"
}

resource "aws_api_gateway_deployment" "ok_example" {
  rest_api_id = aws_api_gateway_rest_api.ok_example.id

  triggers = {
    redeployment = sha1(jsonencode(aws_api_gateway_rest_api.ok_example.body))
  }

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_api_gateway_stage" "ok_example" {
  deployment_id = aws_api_gateway_deployment.ok_example.id
  rest_api_id   = aws_api_gateway_rest_api.ok_example.id
  stage_name    = "ok_example"
}

resource "aws_api_gateway_method_settings" "all" {
  rest_api_id = aws_api_gateway_rest_api.ok_example.id
  stage_name  = aws_api_gateway_stage.ok_example.stage_name
  method_path = "*/*"

  settings {
    metrics_enabled = true
    logging_level   = "ERROR"
  }
}
----


---

## AWS ACM certificate does not enable Create before Destroy

**Prisma Cloud Policy ID:** bbab99c0-d187-428c-b2f4-a86b7a851b5a

**Checkov ID:** CKV_AWS_233

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is recommended to enable create_before_destroy argument inside the resource lifecycle configuration block to avoid a possible outage when the certificate needs to be recreated during an update.

### Fix - Buildtime


*CloudFormation* 


CloudFormation creates a new certificate first and then will delete the old one automatically.


*Terraform* 




[source,go]
----
resource "aws_acm_certificate" "example" {
  domain_name       = "example.com"
  validation_method = "DNS"

+ lifecycle {
+   create_before_destroy = true
+ }
}
----


---

## AWS ACM certificates does not have logging preference

**Prisma Cloud Policy ID:** 621fd08f-2fd2-4607-8203-a1f8c47477c9

**Checkov ID:** CKV_AWS_234

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

To guard against SSL/TLS certificates that are issued by mistake or by a compromised CA, some browsers like Chrome require that public certificates issued for a domain be recorded in a certificate transparency log.
The domain name is recorded, but not the private key.
Certificates that are not logged typically generate an error in the browser.

////

### Fix - Runtime


Console


It is not possible to adjust transparency logging via console.


CLI




[source,shell]
----
{
 "aws acm request-certificate \\
--domain-name example.com \\
--validation-method DNS \\
--options CertificateTransparencyLoggingPreference=ENABLED \",
}
----
////

### Fix - Buildtime


*CloudFormation* 




[source,yaml]
----
Resources: 
  Example: 
    Type: "AWS::CertificateManager::Certificate"
    Properties: 
      DomainName: example.com
      ValidationMethod: DNS
+     CertificateTransparencyLoggingPreference: ENABLED
----


*Terraform* 




[source,go]
----
resource "aws_acm_certificate" "example" {
  domain_name       = "example.com"
  validation_method = "DNS"

+ options {
+   certificate_transparency_logging_preference = "ENABLED"
+ }
}
----


---

## AWS all data stored in the Elasticsearch domain is not encrypted using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 1fc1f970-29da-44e2-8b62-d668eb03671d

**Checkov ID:** CKV_AWS_247

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Elasticsearch domain which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your Elasticsearch domain data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_elasticsearch_domain" "pass" {
  domain_name = "example"

  cluster_config {
    instance_type = "r5.large.elasticsearch"
  }

  encrypt_at_rest {
    kms_key_id = aws_kms_key.example.arn
  }
}
----

---

## AWS AMI copying does not use a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** b372b0f1-471d-4c05-97c6-aa130e1fe314

**Checkov ID:** CKV_AWS_236

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies AMI copies which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer-managed KMS Keys to encrypt your AMI copies data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_ami_copy" "pass" {
  name              = "terraform-example"
  description       = "A copy of ami-xxxxxxxx"
  source_ami_id     = "ami-xxxxxxxx"
  source_ami_region = "us-west-1"
  encrypted         = true #default is false
  kms_key_id        = aws_kms_key.copy.arn
  tags = {
    Name = "HelloWorld"
    test = "failed"
  }
}
----


---

## AWS AMI launch permissions are not limited

**Prisma Cloud Policy ID:** 10e7ef20-2277-41c2-be01-fdf747e2573b

**Checkov ID:** CKV_AWS_205

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is recommended not to give the ability to launch AMIs across multiple accounts, and if it is implemented, make sure it is properly used.

////

### Fix - Runtime
TBA
////

### Fix - Buildtime


*Terraform* 




[source,go]
----
- resource "aws_ami_launch_permission" "remove_equivalent_block" {
-   image_id   = "ami-2345678"
-   account_id = "987654321"
- }
----


---

## AWS AMIs are not encrypted by Key Management Service (KMS) using Customer Managed Keys (CMKs)

**Prisma Cloud Policy ID:** 63cbc1a4-ad46-4bca-8d20-aabeb4afe527

**Checkov ID:** CKV_AWS_204

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies AMIs which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your EFS data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 




[source,go]
----
75 lines (62 sloc)  1.41 KB

resource "aws_ami" "pass" {
  name                = "terraform-example"
  virtualization_type = "hvm"
  root_device_name    = "/dev/xvda1"

  ebs_block_device {
    device_name = "/dev/xvda1"
    volume_size = 8
    snapshot_id = "someid"
  }

  ebs_block_device {
    device_name = "/dev/xvda2"
    volume_size = 8
    encrypted   = true
  }
}
----


---

## AWS API deployments do not enable Create before Destroy

**Prisma Cloud Policy ID:** 9a8c2e43-cc8d-4113-ac3b-992a66780183

**Checkov ID:** CKV_AWS_217

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is recommended to enable create_before_destroy argument inside the resource lifecycle configuration block to avoid possible return errors such as `BadRequestException: Active stages pointing to this deployment must be moved or deleted` on recreation.

### Fix - Buildtime


*CloudFormation* 


CloudFormation creates a new deployment first and then will delete the old one automatically.


*Terraform* 




[source,go]
----
resource "aws_api_gateway_deployment" "example" {
  rest_api_id = aws_api_gateway_rest_api.example.id
  stage_name  = "example"
  
+ lifecycle {
+   create_before_destroy = true
+ }
}
----


---

## AWS API Gateway Domain does not use a modern security policy

**Prisma Cloud Policy ID:** 6a4bbef8-cb7f-43a6-8053-bc1d49994d08

**Checkov ID:** CKV_AWS_206

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

AWS API Gateway Domain allows you to set the security policy.
Using TLS 1_0 allows you to use insecure cypher suites.

////

### Fix - Runtime

. In the AWS console, go to API Gateway.

. Select Custom Domain Names.

. Select the domain name to update and then Edit.

. For Minimum TLS version, select TLS 1.2.

. Select Save.
////

### Fix - Buildtime


*Terraform* 


----
resource "aws_api_gateway_domain_name" "example" {

...

...
}
----


---

## Ensure AWS API gateway enables Create before Destroy

**Prisma Cloud Policy ID:** d9b217ab-ce34-46f7-9879-d9679342ac10

**Checkov ID:** CKV_AWS_237

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is recommended to enable create_before_destroy argument inside the resource lifecycle configuration block to avoid a possible outage when the API Gateway needs to be recreated during an update.

### Fix - Buildtime


*CloudFormation* 


CloudFormation creates a new API Gateway first and then will delete the old one automatically.


*Terraform* 




[source,go]
----
resource "aws_api_gateway_rest_api" "example" {
  name = "example"

+ lifecycle {
+   create_before_destroy = true
+ }
}
----


---

## AWS API Gateway method settings do not enable caching

**Prisma Cloud Policy ID:** b89db1fa-40b5-4a4e-8415-18e5caab65aa

**Checkov ID:** CKV_AWS_225

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Enabling caching for API Gateway helps improve your API's performance by allowing clients to retrieve responses from a cache instead of making a request to the backend service.
This can reduce the load on your backend service and improve the overall responsiveness of your API.
It can reduce the cost of using your API by reducing the number of requests your backend service needs to handle.
It can also improve the reliability of your API by allowing it to continue functioning even if the backend service is unavailable or experiencing problems.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_api_gateway_method_settings" "pass" {
  rest_api_id = aws_api_gateway_rest_api.fail.id
  stage_name  = aws_api_gateway_stage.fail.stage_name
  method_path = "path1/GET"

  settings {
    caching_enabled      = true
    metrics_enabled      = false
    logging_level        = "INFO"
    cache_data_encrypted = true
    data_trace_enabled   = false
  }
}
----


---

## AWS App Flow connector profile does not use Customer Managed Keys (CMKs)

**Prisma Cloud Policy ID:** 530fa569-135d-4867-a837-722aec3cf138

**Checkov ID:** CKV_AWS_264

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies App Flow connector profile which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your App Flow connector profile data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_appflow_connector_profile" "pass" {
  name            = "example_profile"
  connector_type  = "Redshift"
  connection_mode = "Public"
  kms_arn = aws_kms_key.example.arn


  connector_profile_config {

    connector_profile_credentials {
      redshift {
        password = aws_redshift_cluster.example.master_password
        username = aws_redshift_cluster.example.master_username
      }
    }

    connector_profile_properties {
      redshift {
        bucket_name  = aws_s3_bucket.example.name
        database_url = "jdbc:redshift://${aws_redshift_cluster.example.endpoint}/${aws_redshift_cluster.example.database_name}"
        role_arn     = aws_iam_role.example.arn
      }
    }
  }
}
----

---

## AWS App Flow flow does not use Customer Managed Keys (CMKs)

**Prisma Cloud Policy ID:** 7591727d-5d6f-4387-bbad-3adc9fc12f7d

**Checkov ID:** CKV_AWS_263

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies App Flow flow which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your App Flow flow data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_appflow_flow" "pass" {
  name = "example"

  source_flow_config {
    connector_type = "S3"
    source_connector_properties {
      s3 {
        bucket_name   = aws_s3_bucket_policy.example_source.bucket
        bucket_prefix = "example"
      }
    }
  }

  destination_flow_config {
    connector_type = "S3"
    destination_connector_properties {
      s3 {
        bucket_name = aws_s3_bucket_policy.example_destination.bucket

        s3_output_format_config {
          prefix_config {
            prefix_type = "PATH"
          }
        }
      }
    }
  }

  task {
    source_fields     = ["exampleField"]
    destination_field = "exampleField"
    task_type         = "Map"

    connector_operator {
      s3 = "NO_OP"
    }
  }

  kms_arn = aws_kms_key.example.arn

  trigger_config {
    trigger_type = "OnDemand"
  }
}
----


---

## AWS Appsync API Cache is not encrypted at rest

**Prisma Cloud Policy ID:** f8d70949-c727-4d47-8570-a428519a8d0e

**Checkov ID:** CKV_AWS_214

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Encryption of data at rest is a security feature that helps prevent unauthorized access to your data.
The feature uses AWS Key Management Service (AWS KMS) to store and manage your encryption keys and the Advanced Encryption Standard algorithm with 256-bit keys (AES-256) to perform the encryption.
If enabled, the feature encrypts the domain's: indices, logs, swap files, all data in the application directory, and automated snapshots.
We recommend you implement encryption at rest in order to protect a data store containing sensitive information from unauthorized access, and fulfill compliance requirements.

### Fix - Buildtime

*Terraform*

[source,go]
----
resource "aws_appsync_api_cache" "pass" {
  api_id                     = aws_appsync_graphql_api.default.id
  transit_encryption_enabled = true
  at_rest_encryption_enabled = true
  ttl                        = 60
  type                       = "SMALL"
  api_caching_behavior       = "FULL_REQUEST_CACHING"
}
----


---

## AWS Appsync API Cache is not encrypted in transit

**Prisma Cloud Policy ID:** 91724d30-a293-4db3-bf5d-1a6dd04c6412

**Checkov ID:** CKV_AWS_215

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies the AWS Appsync API that are configured with disabled in-transit data encryption.
It is recommended that these resources will be configured with in-transit data encryption to minimize risk for sensitive data being leaked.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_appsync_api_cache" "pass" {
  api_id                     = aws_appsync_graphql_api.default.id
  transit_encryption_enabled = true
  at_rest_encryption_enabled = true
  ttl                        = 60
  type                       = "SMALL"
  api_caching_behavior       = "FULL_REQUEST_CACHING"
}
----


---

## AWS AppSync has field-level logging disabled

**Prisma Cloud Policy ID:** 53f3d4fd-c735-4eae-bdfa-cedec9126d68

**Checkov ID:** CKV_AWS_194

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,CloudFormation

### Description

It is recommended to have a proper logging process for AWS AppSync in order to detect anomalous configuration activity.
It is used to track configuration changes conducted manually and programmatically and trace back unapproved changes.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_appsync_graphql_api" "all" {
  authentication_type = "API_KEY"
  name                = "example"

  log_config {
    cloudwatch_logs_role_arn = "aws_iam_role.example.arn"
    field_log_level          = "ALL"
  }
}
----


---

## AWS AppSync is not protected by WAF

**Prisma Cloud Policy ID:** a95d3ca6-f16e-42b8-929f-efb0f8f24f15

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Ensuring that your AWS AppSync API is protected by a Web Application Firewall (WAF) can help to improve the security of your API by protecting against common web vulnerabilities such as SQL injection attacks and cross-site scripting (XSS) attacks by inspecting incoming requests and blocking those that contain malicious payloads.
It can also help to prevent DDoS attacks by allowing you to set rate-based rules that limit the number of requests that an IP address can send to your API within a specified time period.

### Fix - Buildtime


*Terraform* 


To mitigate this issue, ensure that `aws_appsync_graphql_api` are connected with `aws_wafv2_web_acl_association` resources.

[source,go]
----
resource "aws_appsync_graphql_api" "pass" {
  authentication_type = "API_KEY"
  name                = "example"
}

resource "aws_wafv2_web_acl_association" "pass" {
  resource_arn = aws_appsync_graphql_api.pass.arn
  web_acl_arn  = aws_wafv2_web_acl.example.arn
}
----

To fix this issue, ensure that your AWS AppSync GraphQL API is associated with an AWS WAFv2 WebACL. You can use the `AWS::WAFv2::WebACLAssociation` resource to create this association.

Example:

[source,yaml]
----
Resources:
    GoodAppSyncGraphQLApi:
        Type: "AWS::AppSync::GraphQLApi"
        Properties:
            ...
    GoodWAFv2WebACL:
        Type: "AWS::WAFv2::WebACL"
        Properties:
            ...
    WebACLAssociation:
      Type: AWS::WAFv2::WebACLAssociation
      Properties:
        ResourceArn: !GetAtt GoodAppSyncGraphQLApi.Arn
        WebACLArn: !GetAtt GoodWAFv2WebACL.Arn
----


---

## AWS AppSync's logging is disabled

**Prisma Cloud Policy ID:** 4a84ac0e-9881-4afd-ac3c-7d5c6da1de8b

**Checkov ID:** CKV_AWS_193

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,CloudFormation

### Description

This policy ensures that AWS AppSync GraphQL APIs have logging enabled. Enabling logging for AppSync allows you to capture, store, and analyze the API activity, which is crucial for monitoring, troubleshooting, and ensuring the security of your API. This policy checks whether the `CloudWatchLogsRoleArn` property in the `LogConfig` configuration is set to a valid value.

### Fix - Buildtime


*Terraform* 

To mitigate this issue, ensure that `cloudwatch_logs_role_arn` is set in the `aws_appsync_graphql_api` resource.


[source,go]
----
resource "aws_appsync_graphql_api" "enabled" {
  authentication_type = "API_KEY"
  name                = "example"

  log_config {
    cloudwatch_logs_role_arn = "aws_iam_role.example.arn"
    field_log_level          = "ERROR"
  }
}
----

*CloudFormation*

To fix this issue, ensure that the `CloudWatchLogsRoleArn` property in the `LogConfig` configuration of the `AWS::AppSync::GraphQLApi` resource is set to a valid IAM role ARN that grants permission to write logs to CloudWatch.

Example:

[source,yaml]
----
Resources:
  MyAppSyncGraphQLApi:
    Type: AWS::AppSync::GraphQLApi
    Properties:
      Name: example-api
      AuthenticationType: API_KEY
      LogConfig:
        CloudWatchLogsRoleArn: arn:aws:iam::123456789012:role/appsync-logging-role
        FieldLogLevel: ALL
      ...
----

---

## AWS Lambda function URL AuthType set to NONE

**Prisma Cloud Policy ID:** d80b48e4-f9de-4d75-ac4c-296169303d92

**Checkov ID:** CKV_AWS_258

**Severity:** MEDIUM

**Subtype:** Build, Run

**Frameworks:** Terraform,CloudFormation

### Description

This policy identifies AWS Lambda functions which have function URL AuthType set to NONE. AuthType determines how Lambda authenticates or authorises requests to your function URL. When AuthType is set to NONE, Lambda doesn't perform any authentication before invoking your function. It is highly recommended to set AuthType to AWS_IAM for Lambda function URL to authenticate via AWS IAM.

### Fix - Buildtime


*Terraform* 

To fix this issue, ensure that the `authorization_type` property in the `aws_lambda_function_url` resource is set to a value other than `None`. For example, you can set it to `AWS_IAM` to enforce IAM-based authentication.

[source,go]
----
resource "aws_lambda_function_url" "pass" {
  function_name      = aws_lambda_function.test.function_name
  qualifier          = "my_alias"
-  authorization_type = "None"
+  authorization_type = "AWS_IAM"
}
----


*CloudFormation*

To fix this issue, ensure that the `AuthType` property in the `AWS::Lambda::Url` resource is set to a value other than `None`. For example, you can set it to `AWS_IAM` to enforce IAM-based authentication.

Example:

[source,json]
----
{
  "Resources": {
    "MyLambdaFunctionURL": {
      "Type": "AWS::Lambda::Url",
      "Properties": {
-        "AuthType": None,
+        "AuthType": "AWS_IAM",
        ...
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyLambdaFunctionURL:
    Type: AWS::Lambda::Url
    Properties:
-      AuthType: None
+      AuthType: AWS_IAM
      ...
----

---

## AWS Batch Job is defined as a privileged container

**Prisma Cloud Policy ID:** 58156229-7822-40d0-871b-218e58a68462

**Checkov ID:** CKV_AWS_210

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

By defining your AWS Batch job as a privileged container, you can ensure that it has the necessary privileges to access system devices, such as GPUs or hardware accelerators, modify system-level configuration files, and more.
That said, making a job overly permissive might increase the potential security risks, as the job will have more access to sensitive system resources

### Fix - Buildtime


*Terraform* 




[source,go]
resource "aws_batch_job_definition" "pass" {
  name = "tf_test_batch_job_definition"
  type = "container"

  container_properties = <<CONTAINER_PROPERTIES
{
    "command": ["ls", "-la"],
    "image": "busybox",
    "memory": 1024,
    "vcpus": 1,
    "privileged": false,
    "volumes": [
      {
        "host": {
          "sourcePath": "/tmp"
        },
        "name": "tmp"
      }
    ],
    "environment": [
        {"name": "VARNAME", "value": "VARVAL"}
    ],
    "mountPoints": [
        {
          "sourceVolume": "tmp",
          "containerPath": "/tmp",
          "readOnly": false
        }
    ],
    "ulimits": [
      {
        "hardLimit": 1024,
        "name": "nofile",
        "softLimit": 1024
      }
    ]
}
CONTAINER_PROPERTIES
}
----



---

## AWS Cloudfront Distribution with S3 have Origin Access set to disabled

**Prisma Cloud Policy ID:** b0aac456-7422-47fc-9144-9b150bd18a9d

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies the AWS CloudFront distributions which are utilizing S3 bucket and have Origin Access Disabled.
The origin access identity feature should be enabled for all your AWS CloudFront CDN distributions in order to restrict any direct access to your objects through Amazon S3 URLs.

### Fix - Buidtime


*Terraform* 




[source,yaml]
----
{
 "resource "aws_s3_bucket" "b" {
  bucket = "mybucket"

  tags = {
    Name = "My bucket"
  }

}

resource "aws_cloudfront_distribution" "pass_1" {


  origin {
    domain_name = aws_s3_bucket.b.bucket_regional_domain_name
    origin_id   = "failoverS3"
    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.default.cloudfront_access_identity_path
    }


  }





  enabled             = true
  is_ipv6_enabled     = true
  comment             = "Some comment"
  default_root_object = "index.html"

  logging_config {
    include_cookies = false
    bucket          = "mylogs.s3.amazonaws.com"
    prefix          = "myprefix"
  }


  aliases = ["mysite.example.com", "yoursite.example.com"]

  default_cache_behavior {
    allowed_methods  = ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = local.s3_origin_id

    forwarded_values {
      query_string = false

      cookies {
        forward = "none"
      }

    }

    viewer_protocol_policy = "allow-all"
    min_ttl                = 0
    default_ttl            = 3600
    max_ttl                = 86400
  }


  # Cache behavior with precedence 0
  ordered_cache_behavior {
    path_pattern     = "/content/immutable/*"
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD", "OPTIONS"]
    target_origin_id = local.s3_origin_id

    forwarded_values {
      query_string = false
      headers      = ["Origin"]

      cookies {
        forward = "none"
      }

    }

    min_ttl                = 0
    default_ttl            = 86400
    max_ttl                = 31536000
    compress               = true
    viewer_protocol_policy = "redirect-to-https"
  }


  # Cache behavior with precedence 1
  ordered_cache_behavior {
    path_pattern     = "/content/*"
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = local.s3_origin_id

    forwarded_values {
      query_string = false

      cookies {
        forward = "none"
      }

    }

    min_ttl                = 0
    default_ttl            = 3600
    max_ttl                = 86400
    compress               = true
    viewer_protocol_policy = "redirect-to-https"
  }


  price_class = "PriceClass_200"

  restrictions {
    geo_restriction {
      restriction_type = "whitelist"
      locations        = ["US", "CA", "GB", "DE"]
    }

  }

  tags = {
    Environment = "production"
  }


  viewer_certificate {
    cloudfront_default_certificate = true
  }

  web_acl_id = aws_wafv2_web_acl.example.arn
}

",
}
----
----


---

## AWS Cloudfront distribution is disabled

**Prisma Cloud Policy ID:** 0730042b-c80a-4d4f-aaa4-fb20e53c7c82

**Checkov ID:** CKV_AWS_216

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

When a CloudFront distribution is enabled, it will continue to incur charges for data transfer and requests, even if it is not being used by your application.
Disabling the distribution can help to reduce these costs.
In addition, leaving an unused CloudFront distribution enabled can also pose a security risk, as it may be vulnerable to attack or misuse.
Disabling the distribution can help to mitigate these risks.
However, it is important to note that disabling a CloudFront distribution may cause any applications or websites that rely on it to become unavailable.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_cloudfront_distribution" "pass" {
  dynamic "origin" {
    for_each = local.origins
    content {
      domain_name = origin.value["domain_name"]
      origin_id   = origin.value["origin_id"]

      s3_origin_config {
        origin_access_identity = origin.value["origin_access_identity"]
      }
    }
  }

  enabled             = true
  is_ipv6_enabled     = true
  default_root_object = "index.html"

  default_cache_behavior {
    allowed_methods  = var.default_behaviour.allowed_methods
    cached_methods   = var.default_behaviour.cached_methods
    target_origin_id = var.default_behaviour.origin_id

    forwarded_values {
      query_string = var.default_behaviour.query_string

      cookies {
        forward = var.default_behaviour.forward
      }
    }

    viewer_protocol_policy = "allow-all"
    min_ttl                = var.default_behaviour.min_ttl
    default_ttl            = var.default_behaviour.default_ttl
    max_ttl                = var.default_behaviour.max_ttl
  }

  dynamic "ordered_cache_behavior" {
    for_each = var.behaviours
    content {
      path_pattern     = ordered_cache_behavior.value["path_pattern"]
      allowed_methods  = ordered_cache_behavior.value["allowed_methods"]
      cached_methods   = ordered_cache_behavior.value["cached_methods"]
      target_origin_id = ordered_cache_behavior.value["origin_id"]
      forwarded_values {
        headers      = ordered_cache_behavior.value["headers"]
        query_string = ordered_cache_behavior.value["query_string"]
        cookies {
          forward = ordered_cache_behavior.value["forward"]
        }
      }
      min_ttl                = ordered_cache_behavior.value["min_ttl"]
      default_ttl            = ordered_cache_behavior.value["default_ttl"]
      max_ttl                = ordered_cache_behavior.value["max_ttl"]
      compress               = ordered_cache_behavior.value["compress"]
      viewer_protocol_policy = "allow-all"
    }
  }

  price_class = "PriceClass_200"

  restrictions {
    geo_restriction {
      restriction_type = var.geo_restrictions["restriction_type"]
      locations        = var.geo_restrictions["locations"]
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = var.viewer_certificate["cloudfront_default_certificate"]
    minimum_protocol_version       = var.viewer_certificate["minimum_protocol_version"]
  }

  lifecycle {
    ignore_changes = [tags]
  }
  tags = {
    "key" = "value"
  }
}
----


---

## AWS CloudFront web distribution with default SSL certificate

**Prisma Cloud Policy ID:** a072bd68-25cd-4245-94e1-fffee0590a50

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies CloudFront web distributions which have a default SSL certificate to access CloudFront content.
It is a best practice to use custom SSL Certificate to access CloudFront content.
It gives you full control over the content data.
custom SSL certificates also allow your users to access your content by using an alternate domain name.
You can use a certificate stored in AWS Certificate Manager (ACM) or you can use a certificate stored in IAM.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_cloudfront_distribution" "pass_1" {

  origin {
    domain_name = aws_s3_bucket.primary.bucket_regional_domain_name
    origin_id   = "primaryS3"

    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.default.cloudfront_access_identity_path
    }
  }

  default_cache_behavior {
   target_origin_id = "groupS3"
  }

  viewer_certificate {
    acm_certificate_arn = "aaaaa"
  }
}
----


---

## AWS CloudFront response header policy does not enforce Strict Transport Security

**Prisma Cloud Policy ID:** f591940d-8ff7-46ea-addf-4583b3393826

**Checkov ID:** CKV_AWS_259

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Enforcing Strict Transport Security (HSTS) in your AWS CloudFront response header policy can help to improve the security of your website or application.
HSTS is a security feature that tells web browsers to only communicate with a website using secure HTTPS connections, rather than insecure HTTP connections.
This helps to prevent man-in-the-middle attacks and other types of vulnerabilities that could be exploited over an unencrypted connection.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_cloudfront_response_headers_policy" "pass" {
  name    = "test"

  security_headers_config {
    strict_transport_security {
      access_control_max_age_sec = 31536000
      include_subdomains         = true
      override                   = true
      preload                    = true
    }
  }
}
----


---

## AWS Cloudsearch does not use HTTPs

**Prisma Cloud Policy ID:** dd2ed2ef-6a39-40cf-b24b-e77d778c2ec4

**Checkov ID:** CKV_AWS_220

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

CloudSearch is a managed search service for your web service.
CloudSearch Domains allow you to enforce that requests come over HTTPS, encrypting those requests.

////

### Fix - Runtime

. In the AWS Console, go to CloudSearch.

. Select the domain you wish to edit.

. Under Domain configuration, next to HTTPS options, select Edit.

. Enable Toggle HTTPS options.

. Select Submit.
////

### Fix - Buildtime


*Terraform* 


----
resource "aws_cloudsearch_domain" "example" {

...

...
}
----


---

## AWS Cloudsearch does not use the latest (Transport Layer Security) TLS

**Prisma Cloud Policy ID:** a29a9c9c-6070-4601-b9b4-160bc4431191

**Checkov ID:** CKV_AWS_218

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

The Transport Layer Security (TLS) protocol secures transmission of data between servers and web browsers, over the Internet, using standard encryption technology.
To follow security best practices and the latest PCI compliance standards, enable the latest version of TLS protocol (i.e.
TLS 1.2) for all your AWS Cloudsearch domains.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_cloudsearch_domain" "pass" {
  name = "example-domain"

  scaling_parameters {
    desired_instance_type = "search.medium"
  }

  index_field {
    name            = "headline"
    type            = "text"
    search          = true
    return          = true
    sort            = true
    highlight       = false
    analysis_scheme = "_en_default_"
  }

  index_field {
    name   = "price"
    type   = "double"
    search = true
    facet  = true
    return = true
    sort   = true
  }
  endpoint_options {
    enforce_https       = false
    tls_security_policy = "Policy-Min-TLS-1-2-2019-07"
  }
}
----


---

## AWS CloudTrail does not define an SNS Topic

**Prisma Cloud Policy ID:** f406af59-d88e-4f51-9718-36c29ec6e20a

**Checkov ID:** CKV_AWS_252

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

AWS CloudTrail is a service that records API activity in your AWS account, including all API calls made to AWS services and the associated responses.
By sending CloudTrail log events to an SNS topic, you can set up notifications that will be sent to you whenever certain types of activity occur in your AWS environment.
In addition, sending CloudTrail log events to an SNS topic also allows you to store the log events in a central location, such as an Amazon S3 bucket, for analysis and reporting purposes.
This can be useful for compliance, auditing, and other types of monitoring.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_cloudtrail" "pass" {
  name                          = "TRAIL"
  s3_bucket_name                = aws_s3_bucket.test.id
  include_global_service_events = true
  enable_logging                = false
  is_multi_region_trail         = false
  sns_topic_name                = aws_sns_topic.notes.arn
  tags                          = { test = "Fail" }
}
----


---

## AWS CloudTrail logging is disabled

**Prisma Cloud Policy ID:** 626b8868-1da0-4293-a75b-e599ee73c955

**Checkov ID:** CKV_AWS_251

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is recommended to have a proper logging process for AWS CloudTrail in order to track configuration changes conducted manually and programmatically and trace back unapproved changes.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_cloudtrail" "pass" {
  name                          = "TRAIL"
  s3_bucket_name                = aws_s3_bucket.test.id
  include_global_service_events = true
  enable_logging = true
  kms_key_id                    = aws_kms_key.test.arn
}
----


---

## AWS cluster logging is not enabled or client to container communication not encrypted using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 3cd7b197-efc0-46ab-b0dd-db3bd00f56ae

**Checkov ID:** CKV_AWS_224

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies cluster logging which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your cluster logging data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 




[source,text]
----
resource "aws_ecs_cluster" "pass2" {
  name = "white-hart"
  configuration {
    execute_command_configuration {
      kms_key_id = aws_kms_key.example.arn

      log_configuration {
        #        cloud_watch_encryption_enabled = true
        # cloud_watch_log_group_name     = aws_cloudwatch_log_group.example.name

        # or
        # s3_bucket_name=   and
        s3_bucket_encryption_enabled = true
      }
    }
  }
  tags = { test = "fail" }
}
----


---

## AWS Code Artifact Domain is not encrypted by KMS using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 1ffe4cbd-c86c-4a39-8f87-fab9554274cc

**Checkov ID:** CKV_AWS_221

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Code Artifact Domains which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your Code Artifact Domain data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_codeartifact_domain" "pass" {
  domain         = "example"
  encryption_key = aws_kms_key.example.arn
  tags = {
    "key" = "value"
  }
}
----


---

## AWS Codecommit branch changes has less than 2 approvals

**Prisma Cloud Policy ID:** a073098f-43a4-4de5-80e5-24f75b4a87eb

**Checkov ID:** CKV_AWS_257

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

The best practice for merging new code into a code base is to have at least two reviewers.
AWS CodeCommit can enforce this policy.

////

### Fix - Runtime

. In the AWS console, go to CodeCommit.

. Select Approval Rule Templates and then Create Template.

. Under Number of approvals needed, add at least two approvals.
////

### Fix - Buildtime


*Terraform* 

[source,text]
----
resource "aws_codecommit_approval_rule_template" "example" {
...
  content = <<EOF
{
    "Version": "2018-11-08",
    "DestinationReferences": ["refs/heads/master"],
    "Statements": [{
        "Type": "Approvers",
+        "NumberOfApprovalsNeeded": 2,
        "ApprovalPoolMembers": ["arn:aws:sts::123456789012:assumed-role/CodeCommitReview/*"]
    }]
}
EOF
...
}
----


---

## AWS Codecommit is not associated with an approval rule

**Prisma Cloud Policy ID:** 87313f9c-7cfd-4fab-8053-786907c92ec4

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Associating AWS Codecommit with an approval rule ensures that code changes are reviewed by other team members before being merged into the main branch of a repository.
This can help identify problems or issues with the code before it is deployed, and can also serve as a means of knowledge sharing among team members.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_codecommit_repository" "pass" {
  repository_name = "MyTestRepository"
  description     = "This is the Sample App Repository"
}

resource "aws_codecommit_approval_rule_template_association" "example" {
  approval_rule_template_name = aws_codecommit_approval_rule_template.example.name
  repository_name             = aws_codecommit_repository.pass.repository_name
}
----


---

## AWS CodePipeline artifactStore is not encrypted by Key Management Service (KMS) using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 5484b84b-ec1e-42e5-88e4-b3055a93c5a2

**Checkov ID:** CKV_AWS_219

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies CodePipeline artifactStores which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your CodePipeline artifactStore  data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Resource: aws_codepipeline* 




*Arguments: encryption_key* 




[source,text]
----
resource "aws_codepipeline" "pass" {
  name     = "tf-test-pipeline"
  role_arn = aws_iam_role.codepipeline_role.arn

  artifact_store {
    location = aws_s3_bucket.codepipeline_bucket.bucket
    type     = "S3"

    encryption_key {
      id   = data.aws_kms_alias.s3kmskey.arn
      type = "KMS"
    }
  }
----


---

## AWS Config must record all possible resources

**Prisma Cloud Policy ID:** 4c64a4d6-1b96-4004-8a11-f215aa8ee3ce

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies resources for which AWS Config recording is enabled but recording for all possible resources are disabled.
AWS Config provides an inventory of your AWS resources and a history of configuration changes to these resources.
You can use AWS Config to define rules that evaluate these configurations for compliance.
Hence, it is important to enable this feature.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_config_configuration_recorder" "pass_recorder" {
  name     = "example"
  role_arn = aws_iam_role.r.arn

  recording_group {
    include_global_resource_types = true
  }

}

resource "aws_config_configuration_recorder_status" "pass" {
  name       = aws_config_configuration_recorder.pass_recorder.name
  is_enabled = true
}
----


---

## AWS Config Recording is disabled

**Prisma Cloud Policy ID:** ca5c571e-6930-44af-a47b-ebde3ac20ca5

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

AWS Config is a web service that performs configuration management of supported AWS resources within your account and delivers log files to you.
AWS config uses configuration recorder to detect changes in your resource configurations and capture these changes as configuration items.
It continuously monitors and records your AWS resource configurations and allows you to automate the evaluation of recorded configurations against desired configurations.
This policy generates alerts when AWS Config recorder is not enabled.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_config_configuration_recorder" "pass_recorder" {
  name     = "example"
  role_arn = aws_iam_role.r.arn

  recording_group {
    include_global_resource_types = true
  }

}

resource "aws_config_configuration_recorder_status" "pass" {
  name       = aws_config_configuration_recorder.pass_recorder.name
  is_enabled = true
}
----


---

## AWS copied AMIs are not encrypted

**Prisma Cloud Policy ID:** 870d791a-5a4f-41ff-af39-6df4094efdd5

**Checkov ID:** CKV_AWS_235

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

As a best practice enable encryption for your AWS copied AMIs to improve data security without making changes to your business or applications.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_ami_copy" "pass" {
  name              = "terraform-example"
  description       = "A copy of ami-xxxxxxxx"
  source_ami_id     = "ami-xxxxxxxx"
  source_ami_region = "us-west-1"
  encrypted         = true
  tags = {
    Name = "HelloWorld"
    test = "failed"
  }
}
----


---

## AWS Database Migration Service endpoint do not have SSL configured

**Prisma Cloud Policy ID:** 447fc9ef-a871-4e4b-b34c-46d4aad81f51

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Database Migration Service (DMS) endpoints that are not configured with SSL to encrypt connections for source and target endpoints.

It is recommended to use SSL connection for source and target endpoints; enforcing SSL connections help protect against 'man in the middle' attacks by encrypting the data stream between endpoint connections.

NOTE: Not all databases use SSL in the same way.

An Amazon Redshift endpoint already uses an SSL connection and does not require an SSL connection set up by AWS DMS.
So there are some exclusions included in policy RQL to report only those endpoints which can be configured using DMS SSL feature.
For more details  https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#CHAP_Security.SSL[see here.]

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_dms_endpoint" "pass_source_1" {
  certificate_arn             = "arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012"
  database_name               = "test"
  endpoint_id                 = "test-dms-endpoint-tf"
  endpoint_type               = "source"
  engine_name                 = "aurora"
  extra_connection_attributes = ""
  kms_key_arn                 = "arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012"
  password                    = "test"
  port                        = 3306
  server_name                 = "test"
  ssl_mode                    = "require"
  username = "test"
}
----


---

## AWS DAX cluster endpoint does not use TLS (Transport Layer Security)

**Prisma Cloud Policy ID:** 516c4493-8743-400d-9f8e-83f595f2e332

**Checkov ID:** CKV_AWS_239

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

The Transport Layer Security (TLS) protocol secures transmission of data between servers and web browsers, over the Internet, using standard encryption technology.
To follow security best practices and the latest PCI compliance standards, enable the latest version of TLS protocol (i.e.
TLS 1.2) for all yourDAX Servers.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_dax_cluster" "pass" {
  cluster_name                     = var.cluster_name
  iam_role_arn                     = var.iam_role_arn
  parameter_group_name             = aws_dax_parameter_group.example.name
  subnet_group_name                = aws_dax_subnet_group.example.name
  cluster_endpoint_encryption_type = "TLS"
  server_side_encryption {
    enabled = false #default is false
  }
  tags = { test = "Fail" }
}
----


---

## AWS DB instance does not get all minor upgrades automatically

**Prisma Cloud Policy ID:** 04cafb5e-bf60-4549-bb93-235b9bb6f321

**Checkov ID:** CKV_AWS_226

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

When Amazon Relational Database Service (Amazon RDS) supports a new version of a database engine, you can upgrade your DB instances to the new version.
There are two kinds of upgrades: major version upgrades and minor version upgrades.
Minor upgrades helps maintain a secure and stable RDS with minimal impact on the application.
For this reason, we recommend that your automatic minor upgrade is enabled.
Minor version upgrades only occur automatically if a minor upgrade replaces an unsafe version, such as a minor upgrade that contains bug fixes for a previous version.

////

### Fix - Runtime


AWS Console


Enable RDS auto minor version upgrades.

. Go to the AWS console https://console.aws.amazon.com/rds/ [RDS dashboard].

. In the navigation pane, choose Instances.

. Select the database instance you wish to configure.

. From the Instance actions menu, select Modify.

. Under the Maintenance* section, choose Yes for Auto minor version upgrade.

. Select Continue and then Modify DB Instance.


CLI Command




[source,shell]
----
{
 "aws rds modify-db-instance \\
  --region ${region} \\
  --db-instance-identifier ${resource_name} \\
  --auto-minor-version-upgrade \\
  --apply-immediately",
}
---- 
////

### Fix - Buildtime


*CloudFormation* 




[source,yaml]
----
Resources:
  Example:
    Type: 'AWS::RDS::DBInstance'
    Properties:
      DBName: 'example'
      DBInstanceClass: 'db.t3.micro'
      Engine: 'mysql'
      MasterUsername: 'master'
      MasterUserPassword: 'password'
+     AutoMinorVersionUpgrade: true
----


*Terraform* 




[source,go]
----
resource "aws_db_instance" "example" {
  allocated_storage          = 20
  engine                     = "mysql"
  engine_version             = "5.7"
  instance_class             = "db.t3.micro"
  name                       = "mydb"
  username                   = "foo"
  password                   = "foobarbaz"
  parameter_group_name       = "default.mysql5.7"
+ auto_minor_version_upgrade = true
}
----


---

## AWS DLM cross-region events are not encrypted with a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** ff63e3d3-1505-40d9-9769-4cfed4f5acb5

**Checkov ID:** CKV_AWS_254

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies DLM cross-region events) which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your DLM cross-region events data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_dlm_lifecycle_policy
* *Arguments:* action.cross_region_copy.encryption_configuration.cmk_arn


[source,go]
----
resource "aws_dlm_lifecycle_policy" "pass" {
  description        = "tf-acc-basic"
  execution_role_arn = aws_iam_role.example.arn

  policy_details {
    policy_type = "EVENT_BASED_POLICY"

    resource_types = []
    target_tags    = {}

    action {
      name = "tf-acc-basic"
      cross_region_copy {
        encryption_configuration {
          cmk_arn    = aws_kms_key.test.arn
          encryption = true
        }
        retain_rule {
          interval      = 15
          interval_unit = "MONTHS"
        }

      }
    }

    event_source {
      type = "MANAGED_CWE"
      parameters {
        description_regex = "^.*Created for policy: policy-1234567890abcdef0.*$"
        event_type        = "shareSnapshot"
        snapshot_owner    = [data.aws_caller_identity.current.account_id]
      }
    }
  }
}
----


---

## AWS DLM cross-region events are not encrypted

**Prisma Cloud Policy ID:** 867f3393-952c-4ada-9fb8-3cadd8e0951f

**Checkov ID:** CKV_AWS_253

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

As a best practice enable encryption for your AWS DLM cross-region events to improve data security without making changes to your business or applications.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_dlm_lifecycle_policy" "pass" {
  description        = "tf-acc-basic"
  execution_role_arn = aws_iam_role.example.arn

  policy_details {
    policy_type = "EVENT_BASED_POLICY"

    resource_types = []
    target_tags    = {}

    action {
      name = "tf-acc-basic"
      cross_region_copy {
        encryption_configuration {
          cmk_arn    = aws_kms_key.test.arn
          encryption = true
        }
        retain_rule {
          interval      = 15
          interval_unit = "MONTHS"
        }

      }
    }

    event_source {
      type = "MANAGED_CWE"
      parameters {
        description_regex = "^.*Created for policy: policy-1234567890abcdef0.*$"
        event_type        = "shareSnapshot"
        snapshot_owner    = [data.aws_caller_identity.current.account_id]
      }
    }
  }
}
----


---

## AWS DLM cross-region schedules are not encrypted using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** e441ce55-a161-43ec-af94-fe00150d0032

**Checkov ID:** CKV_AWS_256

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Elastic File DLM cross-region schedules which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your DLM cross-region schedules data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_dlm_lifecycle_policy
* *Arguments:* cross_region_copy_rule.cmk_arn


[source,text]
----
resource "aws_dlm_lifecycle_policy" "pass" {
  description        = "example DLM lifecycle policy"
  execution_role_arn = aws_iam_role.dlm_lifecycle_role.arn
  state              = "ENABLED"

  policy_details {
    resource_types = ["VOLUME"]

    schedule {
      name = "2 weeks of daily snapshots"

      create_rule {
        interval      = 24
        interval_unit = "HOURS"
        times         = ["23:45"]
      }

      retain_rule {
        count = 14
      }

      tags_to_add = {
        SnapshotCreator = "DLM"
      }

      copy_tags = false

      cross_region_copy_rule {
        target    = "us-west-2"
        encrypted = true
        cmk_arn   = aws_kms_key.dlm_cross_region_copy_cmk.arn
        copy_tags = true
        retain_rule {
          interval      = 30
          interval_unit = "DAYS"
        }
      }

      cross_region_copy_rule {
        target    = "us-west-2"
        encrypted = true
        cmk_arn   = aws_kms_key.dlm_cross_region_copy_cmk.arn
        copy_tags = true
        retain_rule {
          interval      = 20
          interval_unit = "DAYS"
        }
      }
    }

    target_tags = {
      Snapshot = "true"
    }
  }
  tags = {
    test = "failed"
  }
}
----


---

## AWS DLM-cross region schedules are not encrypted

**Prisma Cloud Policy ID:** 6762bf14-4293-4ecb-a418-497320c9a1fb

**Checkov ID:** CKV_AWS_255

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

As a best practice enable encryption for your AWS DLM-cross region schedules to improve data security without making changes to your business or applications.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_cloudfront_response_headers_policy" "pass" {
  name    = "test"

  security_headers_config {
    strict_transport_security {
      access_control_max_age_sec = 31536000
      include_subdomains         = true
      override                   = true
      preload                    = true
    }
  }
}
----


---

## AWS DMS replication instance automatic version upgrade disabled

**Prisma Cloud Policy ID:** de8ad979-6aa5-460e-b630-c7c79a8a3765

**Checkov ID:** CKV_AWS_222

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

When AWS Database Migration Service (AWS DMS) supports a new version, you can upgrade your replication instances to it.
There are two kinds of upgrades: major version upgrades and minor version upgrades.
Minor upgrades helps maintain a secure and stable DMS with minimal impact on the replication.
For this reason, we recommend that your automatic minor upgrade is enabled.
Minor version upgrades only occur automatically if a minor upgrade replaces an unsafe version, such as a minor upgrade that contains bug fixes for a previous version.

////

### Fix - Runtime


CLI Command




[source,shell]
----
{
 "aws dms modify-replication-instance \\
--region ${region} \\
--replication-instance-arn ${resource_arn} \\
--auto-minor-version-upgrade \\
--apply-immediately",
}
---
////

### Fix - Buildtime


*CloudFormation* 




[source,yaml]
----
Resources:
  Example:
    Type: 'AWS::DMS::ReplicationInstance'
    Properties:
      EngineVersion: 3.1.4
      ReplicationInstanceIdentifier: example
      ReplicationInstanceClass: dms.t2.micro
+     AutoMinorVersionUpgrade: true
----


*Terraform* 




[source,go]
----
resource "aws_dms_replication_instance" "example" {
  engine_version               = "3.1.4"
  replication_instance_class   = "dms.t2.micro"
  replication_instance_id      = "example"
+ auto_minor_version_upgrade   = true
}
----


---

## AWS EBS Volume is not encrypted by Key Management Service (KMS) using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 9f029d31-5017-4788-86b9-50945d9efec8

**Checkov ID:** CKV_AWS_212

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Elastic File Systems (EFSs) which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your EFS data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resources:* aws_ebs_volume
* *Arguments:* kms_key_id


[source,go]
----
resource "aws_ebs_volume" "pass" {
  availability_zone = data.aws_availability_zones.available.names[0]
  size              = 1
  encrypted         = true
  kms_key_id        = aws_kms_key.test.arn

  tags = {
    Name = "taggy"
  }
}
----


---

## AWS ECS Cluster does not enable logging of ECS Exec

**Prisma Cloud Policy ID:** d011fa3d-3474-47df-a803-114baea19fde

**Checkov ID:** CKV_AWS_223

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is recommended to have a proper logging process for AWS ECS Cluster in order to track configuration changes conducted manually and programmatically and trace back unapproved changes.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_ecs_cluster" "pass2" {
  name = "white-hart"
  configuration {
    execute_command_configuration {
      # kms_key_id = aws_kms_key.example.arn
      logging = "DEFAULT"

      log_configuration {
        # cloud_watch_encryption_enabled = true
        # cloud_watch_log_group_name     = aws_cloudwatch_log_group.example.name

        # or
        # s3_bucket_name=   and
        # s3_bucket_encryption_enabled =true
      }
    }
  }
  tags = { test = "fail" }
}
----


---

## AWS ElastiCache Redis cluster with Multi-AZ Automatic Failover feature set to disabled

**Prisma Cloud Policy ID:** 99f6fc8c-27a7-4f30-84ef-9a2388e8e938

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies ElastiCache Redis clusters that have Multi-AZ Automatic Failover feature set to disabled.
It is recommended to enable the Multi-AZ Automatic Failover feature for your Redis Cache cluster, which will improve primary node reachability by providing read replica in case of network connectivity loss or loss of availability in the primary's availability zone for read/write operations.

 NOTE
Redis cluster Multi-AZ with automatic failover does not support T1 and T2 cache node types and is only available if the cluster has at least one read replica.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_elasticache_replication_group" "pass" {
  automatic_failover_enabled  = true
  preferred_cache_cluster_azs = ["us-west-2a", "us-west-2b"]
  replication_group_id        = "tf-rep-group-1"
  description                 = "example description"
  node_type                   = "cache.m4.large"
  num_cache_clusters          = 2
  parameter_group_name        = "default.redis3.2"
  port                        = 6379
}
----

---

## AWS Elasticache security groups are not defined

**Prisma Cloud Policy ID:** 1d53320d-6dcb-4592-9025-9c17a28f13f2

**Checkov ID:** CKV_AWS_196

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

By ensuring that AWS Elasticache security groups are defined, you can help protect your clusters from unauthorized access and ensure that only authorized traffic is allowed to reach your clusters.
This can help prevent data breaches and other security incidents, and can also help ensure that your clusters are not overwhelmed by unwanted traffic.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_elasticache_security_group" "exists" {
  name                 = "elasticache-security-group"
  security_group_names = [aws_security_group.bar.name]
}

resource "aws_security_group" "bar" {
  name = "security-group"
}
----


---

## AWS Elasticsearch uses the default security group

**Prisma Cloud Policy ID:** 61467e80-d0cd-44e8-ae43-c7b4877f771e

**Checkov ID:** CKV_AWS_248

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Using the default security group for your Elasticsearch clusters can leave your clusters vulnerable to unauthorized access and other security threats.
This is because the default security group has a number of inbound and outbound rules that allow traffic from any source, which can make it easier for attackers to gain access to your clusters.
By ensuring that AWS Elasticsearch does not use the default security group, you can help protect your clusters from unauthorized access and other security threats.
Instead, you should create custom security groups that are tailored to your specific security needs, and use those for your Elasticsearch clusters.
This can help you more effectively control access to your clusters and protect them from potential threats.


*Buildtime - Fix* 




*Terraform* 




[source,go]
----
resource "aws_elasticsearch_domain" "pass" {
  domain_name           = "example"
  elasticsearch_version = "7.10"

  cluster_config {
    instance_type = "r4.large.elasticsearch"
  }

  vpc_options {
    security_group_ids = ["sg_1234545"]
  }

  tags = {
    Domain = "TestDomain"
  }
}
----

---

## AWS Elasticsearch domain does not use an updated TLS policy

**Prisma Cloud Policy ID:** c9ac4929-87b5-4c97-b59d-b763ddd4727a

**Checkov ID:** CKV_AWS_228

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

The Transport Layer Security (TLS) protocol secures transmission of data between servers and web browsers, over the Internet, using standard encryption technology.
To follow security best practices and the latest PCI compliance standards, enable the latest version of TLS protocol (i.e.
TLS 1.2) for all your AWS Elasticsearch domains.

### Fix - Buildtime

*Terraform*

[source,go]
----
resource "aws_elasticsearch_domain" "pass" {
  domain_name = "pass"

  domain_endpoint_options {
    enforce_https       = false
    tls_security_policy = "Policy-Min-TLS-1-2-2019-07"
  }

  cluster_config {
    instance_count = 2
  }

  encrypt_at_rest {
    enabled = false
  }

  node_to_node_encryption {
    enabled = false
  }
}
----


---

## AWS ELB Policy uses some unsecure protocols

**Prisma Cloud Policy ID:** b5c7b4ba-ca27-46a0-904e-ba0190361498

**Checkov ID:** CKV_AWS_213

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

By ensuring that your AWS ELB policy only uses secure protocols, you can help prevent attackers from intercepting and reading sensitive information that is transmitted between your ELB and its clients.
This can help protect your network and data from various types of attacks, including man-in-the-middle attacks, eavesdropping, and other types of data interception.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_load_balancer_policy" "pass" {
  load_balancer_name = aws_elb.wu-tang.name
  policy_name        = "wu-tang-ssl"
  policy_type_name   = "SSLNegotiationPolicyType"

  policy_attribute {
    name  = "Protocol-TLSv1.2"
    value = "true"
  }
}
----


---

## AWS FSX openzfs is not encrypted by AWS' Key Management Service (KMS) using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 8b9b123e-9516-47db-a8e2-8674b768e989

**Checkov ID:** CKV_AWS_203

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies  FSX openzfs file systems which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your  FSX openzfs file system data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_fsx_openzfs_file_system
* *Arguments:* kms_key_id


[source,go]
----
resource "aws_fsx_openzfs_file_system" "pass" {
  storage_capacity                = var.file_system.storage_capacity
  subnet_ids                      = var.subnet_ids
  deployment_type                 = var.file_system.deployment_type
  throughput_capacity             = var.file_system.throughput_capacity
  kms_key_id                      = var.kms_key_id
  automatic_backup_retention_days = 0 #flag as no bckup
}
----


---

## AWS Glue component is not associated with a security configuration

**Prisma Cloud Policy ID:** 35f1c888-1566-49c5-bd40-c10b6a152ce8

**Checkov ID:** CKV_AWS_195

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,CloudFormation

### Description

This policy ensures that AWS Glue components (Crawlers, DevEndpoints, and Jobs) have a security configuration associated. Associating a security configuration with Glue components helps ensure the security of data in transit and at rest, which is critical for maintaining data integrity and protecting sensitive information. This policy checks whether the `CrawlerSecurityConfiguration` or `SecurityConfiguration` property is configured appropriately for Glue components.

### Fix - Buildtime


*Terraform*

To fix this issue, ensure that the `security_configuration` property in the `aws_glue_crawler`, `aws_glue_dev_endpoint`, and `aws_glue_job` resources is set to a valid security configuration.

Example for a Glue Crawler:

[source,go]
----
resource "aws_glue_crawler" "example" {
  ...
  security_configuration = "example-security-configuration"
  ...
}
----

Example for a Glue DevEndpoint:

[source,go]
----
resource "aws_glue_dev_endpoint" "example" {
  ...
  security_configuration = "example-security-configuration"
  ...
}
----

Example for a Glue Job:

[source,go]
----
resource "aws_glue_job" "example" {
  ...
  security_configuration = "example-security-configuration"
  ...
}
----

*CloudFormation*

To fix this issue, ensure that the appropriate security configuration properties are set for your Glue components.

Example for a Glue Crawler:

[source,yaml]
----
Resources:
  MyGlueCrawler:
    Type: AWS::Glue::Crawler
    Properties:
      Name: example-crawler
      Role: arn:aws:iam::123456789012:role/glue-role
      DatabaseName: example-database
      Targets:
        ...
      CrawlerSecurityConfiguration: example-security-configuration
      ...
----

Example for a Glue DevEndpoint:

[source,yaml]
----
Resources:
  MyGlueDevEndpoint:
    Type: AWS::Glue::DevEndpoint
    Properties:
      EndpointName: example-dev-endpoint
      RoleArn: arn:aws:iam::123456789012:role/glue-role
      SecurityConfiguration: example-security-configuration
      ...
----

Example for a Glue Job:


[source,yaml]
----
Resources:
  MyGlueJob:
    Type: AWS::Glue::Job
    Properties:
      Name: example-job
      Role: arn:aws:iam::123456789012:role/glue-role
      Command:
        ...
      SecurityConfiguration: example-security-configuration
      ...
----


---

## AWS GuardDuty detector is not enabled

**Prisma Cloud Policy ID:** 4c78b025-0101-42d4-8028-3585a62c66f9

**Checkov ID:** CKV_AWS_238

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

Enabling the AWS GuardDuty detector can help protect your Amazon Web Services (AWS) resources from various types of threats, such as malware, data breaches, and unauthorized access.
GuardDuty is a threat detection service that uses machine learning and other techniques to analyze data from various sources (such as VPC Flow Logs, AWS CloudTrail logs, and DNS logs) and identify potential security threats.
By ensuring that the GuardDuty detector is enabled, you can take advantage of this service and receive alerts when potential threats are detected.
This can help you take timely action to address any security issues and prevent security incidents from occurring.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_guardduty_detector" "pass" {
  enable = true
  tags   = { test = "Fail" }
}
----


---

## AWS Image Builder Distribution Configuration is not encrypting AMI by Key Management Service (KMS) using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 83f89517-6aed-4ea5-ab44-6c74d2505ad4

**Checkov ID:** CKV_AWS_199

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Elastic File Systems (EFSs) which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your EFS data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_imagebuilder_distribution_configuration
* *Arguments:* distribution.ami_distribution_configuration.kms_key_id


[source,go]
----
resource "aws_imagebuilder_distribution_configuration" "pass" {
  name        = "example"
  description = "non empty value"

  distribution {
    ami_distribution_configuration {
      kms_key_id = aws_kms_key.fail.arn
      ami_tags = {
        CostCenter = "IT"
      }

      name = "example-{{ imagebuilder:buildDate }}"

      launch_permission {
        user_ids = ["123456789012"]
      }
    }

    region = "us-east-1"
  }
}
----


---

## AWS Image Recipe EBS Disk are not encrypted using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 8971ec95-660b-4398-8237-09446c03540f

**Checkov ID:** CKV_AWS_200

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Image Recipe EBS Disks which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your EFS data.
It gives you full control over the encrypted data.

//

### Fix - Runtime
//TBA

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_imagebuilder_image_recipe" "pass2" {
  block_device_mapping {
    device_name = "/dev/xvdb"

    ebs {
      encrypted             = true
      kms_key_id            = aws_kms_key.fail.arn
      delete_on_termination = true
      volume_size           = 100
      volume_type           = "gp2"
    }
  }

  component {
    component_arn = aws_imagebuilder_component.fail.arn
  }

  name         = "example"
  parent_image = "arn:${data.aws_partition.current.partition}:imagebuilder:${data.aws_region.current.name}:aws:image/amazon-linux-2-x86/x.x.x"
  version      = "1.0.0"
}
----


---

## AWS Kendra index Server side encryption does not use Customer Managed Keys (CMKs)

**Prisma Cloud Policy ID:** 71c37d33-8d24-4510-bb77-2b7fec219c4e

**Checkov ID:** CKV_AWS_262

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Kendra index servers which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your Kendra index server data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_kendra_index
* *Arguments:* server_side_encryption_configuration.kms_key_id


[source,go]
----
resource "aws_kendra_index" "pass" {
  name     = "example"
  role_arn = aws_iam_role.this.arn

  server_side_encryption_configuration {
    kms_key_id = data.aws_kms_key.this.arn
  }
}
----


---

## AWS HTTP and HTTPS target groups do not define health check

**Prisma Cloud Policy ID:** d7268cc6-d844-4613-9006-894dd9f35496

**Checkov ID:** CKV_AWS_261

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Health checks ensure that a target is reachable before sending traffic from a load balancer to the endpoint.
This is a best practice compared to blindly sending traffic to what can be unhealthy targets.

////

### Fix - Runtime
The way you enable health checks varies by the endpoint.
If you are using an autoscaling group:

. Go to the EC2 console and select Auto Scaling Groups

. Select the check box next to an existing group

. On the Details tab, choose Health checks and Edit

. Select your health check type

. Add a Health check grace period

. Select update
+
Or for the load balancer:

. Open the Amazon EC2 console

. Under Load Balancing, select Load Balancers

. Select your load balancer

. On the Health Check tab, choose Edit Health Check

. On the Configure Health Check page, configure your health check

. Select Save
////

### Fix - Buildtime
* *Resource:* aws_lb_target_group, aws_alb_target_group
* *Arguments:* health_check

[source,go]
----
resource "aws_alb_target_group" "example" {
name = "target-group-1"
port = 80
protocol = "HTTP"


* has to be HTTP 200 or fails* 


}
----


---

## AWS Key Management Service (KMS) key is disabled

**Prisma Cloud Policy ID:** 969e16f3-7889-4e67-b1d4-952f32a9e385

**Checkov ID:** CKV_AWS_227

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Ensuring that your Amazon Key Management Service (AWS KMS) key is enabled is important because it determines whether the key can be used to perform cryptographic operations.
When a key is enabled, it can be used to encrypt, decrypt, and generate data keys.
When it is disabled, it cannot be used for these operations.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_kms_key" "pass" {
  description = "description"
  is_enabled  = true
  policy      = <<POLICY
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "AWS": "arn:aws:iam::111122223333:root"
      },
      "Action": "kms:*",
      "Resource": "*"
    },
    {
      "Effect": "Allow",
      "Principal": {
        "AWS": "*"
      },
      "Action": "kms:*",
      "Resource": "*"
    },
  ]
}
POLICY
  tags        = { test = "Fail" }
}
----


---

## AWS Keyspace Table does not use Customer Managed Keys (CMKs)

**Prisma Cloud Policy ID:** 1dcbbdc0-7257-4779-bc84-ba371f9e99a4

**Checkov ID:** CKV_AWS_265

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Keyspace Tables which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your Keyspace Table data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_keyspaces_table
* *Arguments:* encryption_specification.kms_key_identifier


[source,go]
----
resource "aws_keyspaces_table" "pass" {
  keyspace_name = aws_keyspaces_keyspace.example.name
  table_name    = "my_table"

  schema_definition {
    column {
      name = "Message"
      type = "ASCII"
    }

    partition_key {
      name = "Message"
    }
  }
  encryption_specification {
    kms_key_identifier=aws_kms_key.example.arn
    type="CUSTOMER_MANAGED_KEY"
  }
----


---

## AWS Kinesis Firehose Delivery Streams are not encrypted with CMK

**Prisma Cloud Policy ID:** 8b3dc7ea-7f98-4325-83e7-f1e8474ab91a

**Checkov ID:** CKV_AWS_241

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Elastic File Systems (EFSs) which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your EFS data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_kinesis_firehose_delivery_stream
* *Arguments:* s3_configuration.server_side_encryption.key_arn


[source,go]
----
resource "aws_kinesis_firehose_delivery_stream" "pass" {
  name        = "terraform-kinesis-firehose-test-stream"
  destination = "s3"

  s3_configuration {
    role_arn   = aws_iam_role.firehose_role.arn
    bucket_arn = aws_s3_bucket.bucket.arn
  }

   server_side_encryption {
     enabled=true #default is false
     key_type = "CUSTOMER_MANAGED_CMK"
     key_arn = aws_kms_key.example.arn
   }
  tags = {
    test = "failed"
  }
}
----


---

## AWS Kinesis Firehose's delivery stream is not encrypted

**Prisma Cloud Policy ID:** ebdc58ef-623c-43dd-b73e-1569125a4787

**Checkov ID:** CKV_AWS_240

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

As a best practice enable encryption for your AWS Kinesis Firehose's delivery stream to improve data security without making changes to your business or applications.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_kinesis_firehose_delivery_stream" "pass" {
  name        = "terraform-kinesis-firehose-test-stream"
  destination = "s3"

  s3_configuration {
    role_arn   = aws_iam_role.firehose_role.arn
    bucket_arn = aws_s3_bucket.bucket.arn
  }

  server_side_encryption {
    enabled = true #default is false
  }
  tags = {
    test = "failed"
  }
}
----

---

## AWS MemoryDB data is not encrypted in transit

**Prisma Cloud Policy ID:** 6beedb16-4109-41d3-95c5-0a503faa27b7

**Checkov ID:** CKV_AWS_202

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies the AWS MemoryDB  that are configured with disabled in-transit data encryption.
It is recommended that these resources will be configured with in-transit data encryption to minimize risk for sensitive data being leaked.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_memorydb_cluster" "pass2" {
  acl_name                 = "open-access"
  name                     = "my-cluster"
  node_type                = "db.t4g.small"
  num_shards               = 2
  security_group_ids       = [aws_security_group.example.id]
  snapshot_retention_limit = 7
  subnet_group_name        = aws_memorydb_subnet_group.example.id
  tls_enabled              = true
}
----


---

## AWS MemoryDB is not encrypted at rest by AWS' Key Management Service KMS using CMKs

**Prisma Cloud Policy ID:** b8605e4f-9325-4d96-a3c0-169b88934fa5

**Checkov ID:** CKV_AWS_201

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies MemoryDB which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your MemoryDB data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_memorydb_cluster
* *Arguments:* kms_key_arn


[source,go]
----
resource "aws_memorydb_cluster" "pass" {
  acl_name                 = "open-access"
  name                     = "my-cluster"
  node_type                = "db.t4g.small"
  num_shards               = 2
  security_group_ids       = [aws_security_group.example.id]
  snapshot_retention_limit = 7
  subnet_group_name        = aws_memorydb_subnet_group.example.id
  kms_key_arn              = aws_kms_key.example.arn
}
----


---

## AWS MQBroker audit logging is disabled

**Prisma Cloud Policy ID:** 6cc22562-8bcd-4e12-8610-77e926cf4fa7

**Checkov ID:** CKV_AWS_197

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Amazon MQ Brokers have audit logging enabled. Audit logging is crucial for tracking access and changes to your MQ Brokers, thereby providing visibility into security-relevant events and supporting compliance requirements. This policy checks whether the `logs` property is configured to enable `audit` logging. Note that audit logging is not supported for RabbitMQ engine types.

### Fix - Buildtime


*Terraform* 

To fix this issue, ensure that the `logs` property in the `aws_mq_broker` resource includes `audit` set to `true`, unless the engine type is `RabbitMQ`.

Example:

[source,go]
----
resource "aws_mq_broker" "example" {
  ...
  logs {
    audit = true
  }
  ...
}
----


*CloudFormation*

To fix this issue, ensure that the `Audit` property in the `Logs` configuration of the `AWS::AmazonMQ::Broker` resource is set to `true`, unless the engine type is `RabbitMQ`.

Example:

[source,yaml]
----
Resources:
  MyMQBroker:
    Type: AWS::AmazonMQ::Broker
    Properties:
      ...
      Logs:
        Audit: true
      ...
----


---

## AWS MQ Broker is not encrypted by Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 9f2f330d-b9bd-4154-b768-a03489587584

**Checkov ID:** CKV_AWS_209

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies MQBrokers which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your MQBroker data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 




[source,text]
----
resource "aws_mq_broker" "pass" {
  broker_name = "example"

  configuration {
    id       = aws_mq_configuration.fail.id
    revision = aws_mq_configuration.fail.latest_revision
  }

  engine_type        = "ActiveMQ"
  engine_version     = "5.15.13"
  host_instance_type = "mq.t2.micro"
  security_groups    = [aws_security_group.test.id]

  user {
    username = "ExampleUser"
    password = "MindTheGapps"
  }

  encryption_options {
    use_aws_owned_key = false
    kms_key_id        = aws_kms_key.example.arn
  }
}
----


---

## AWS MQBroker version is not up to date

**Prisma Cloud Policy ID:** 675a6e60-cacf-4367-9a1d-9f56f5180861

**Checkov ID:** CKV_AWS_208

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This test examines the value of engine version for MQ, and flags if the version is less than the minimum required:


[source,text]
----
minimumActiveMQ = 5.16
minimumRabbitMQ = 3.8
----

Current versions supported can be found here:

https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/activemq-version-management.html
https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/rabbitmq-version-management.html

### Fix - Buildtime


*Terraform* 


Modify the engine version in either aws_mq_configuration or aws_mq_broker, to be higher or equal to the minimums:


[source,go]
----
resource "aws_mq_configuration" "example" {
  description    = "Example Configuration"
  name           = "example"
  engine_type    = "ActiveMQ"
 + engine_version = "5.17.1"

  data = <<DATA
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<broker xmlns="http://activemq.apache.org/schema/core">
  <plugins>
    <forcePersistencyModeBrokerPlugin persistenceFlag="true"/>
    <statisticsBrokerPlugin/>
    <timeStampingBrokerPlugin ttlCeiling="86400000" zeroExpirationOverride="86400000"/>
  </plugins>
</broker>
DATA
}
----


---

## AWS MQBroker's minor version updates are disabled

**Prisma Cloud Policy ID:** faa7d1ae-cb47-44b5-be1f-aa76e4a9c6a9

**Checkov ID:** CKV_AWS_207

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

When Amazon MQ supports a new version of a broker engine, you can upgrade your broker instances to the new version.
There are two kinds of upgrades: major version upgrades and minor version upgrades.
Minor upgrades helps maintain a secure and stable MQ broker with minimal impact on the application.
For this reason, we recommend that your automatic minor upgrade is enabled.
Minor version upgrades only occur automatically if a minor upgrade replaces an unsafe version, such as a minor upgrade that contains bug fixes for a previous version.

////

### Fix - Runtime


CLI Command




[source,shell]
----
{
 "aws mq update-broker \\
  --region ${region} \\
  --broker-id ${resource_id} \\
  --auto-minor-version-upgrade",
}
----
////

### Fix - Buildtime


*CloudFormation* 




[source,yaml]
----
Resources: 
  Example:
    Type: "AWS::AmazonMQ::Broker"
    Properties:
      BrokerName: example
      EngineType: ActiveMQ
      EngineVersion: "5.15.9"
      HostInstanceType: mq.t3.micro
+     AutoMinorVersionUpgrade: true
----


*Terraform* 




[source,go]
----
resource "aws_mq_broker" "example" {
  broker_name                = "example"
  engine_type                = "ActiveMQ"
  engine_version             = "5.15.9"
  host_instance_type         = "mq.t3.micro"
+ auto_minor_version_upgrade = true
}
----


---

## AWS MWAA environment has scheduler logs disabled

**Prisma Cloud Policy ID:** c848bd8a-2bb2-4c0b-9c2c-2b445cfdb811

**Checkov ID:** CKV_AWS_242

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is recommended to have a proper logging process for AWS MWAA environment scheduler in order to track configuration changes conducted manually and programmatically and trace back unapproved changes.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_mwaa_environment" "pass" {
  dag_s3_path        = "dags/"
  execution_role_arn = "aws_iam_role.example.arn"

  logging_configuration {
    dag_processing_logs {
      enabled   = true
      log_level = "DEBUG"
    }

    scheduler_logs {
      enabled   = true
      log_level = "INFO"
    }
  }

  name = "example"

  network_configuration {
    security_group_ids = ["aws_security_group.example.id"]
    subnet_ids         = "aws_subnet.private[*].id"
  }

  source_bucket_arn = "aws_s3_bucket.example.arn"
}
----


---

## AWS MWAA environment has webserver logs disabled

**Prisma Cloud Policy ID:** 1f508c33-c9e1-4ee8-9f52-21300c096aea

**Checkov ID:** CKV_AWS_244

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is recommended to have a proper logging process for AWS MWAA environment webserver in order to track configuration changes conducted manually and programmatically and trace back unapproved changes.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_mwaa_environment" "pass" {
  dag_s3_path        = "dags/"
  execution_role_arn = "aws_iam_role.example.arn"

  logging_configuration {
    dag_processing_logs {
      enabled   = true
      log_level = "DEBUG"
    }

    webserver_logs {
      enabled   = true
      log_level = "INFO"
    }
  }

  name = "example"

   network_configuration {
    security_group_ids = ["aws_security_group.example.id"]
    subnet_ids         = "aws_subnet.private[*].id"
  }

  source_bucket_arn = "aws_s3_bucket.example.arn"
}
----


---

## AWS MWAA environment has worker logs disabled

**Prisma Cloud Policy ID:** 15ca455c-9e3d-4547-ab70-cb81b99af3c2

**Checkov ID:** CKV_AWS_243

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is recommended to have a proper logging process for AWS MWAA environment worker in order to track configuration changes conducted manually and programmatically and trace back unapproved changes.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_mwaa_environment" "pass" {
  dag_s3_path        = "dags/"
  execution_role_arn = "aws_iam_role.example.arn"

  logging_configuration {
    worker_logs {
      enabled   = true
      log_level = "CRITICAL"
    }
  }

  name = "example"

  network_configuration {
    security_group_ids = ["aws_security_group.example.id"]
    subnet_ids         = "aws_subnet.private[*].id"
  }

  source_bucket_arn = "aws_s3_bucket.example.arn"
}
----


---

## AWS NACL allows ingress from 0.0.0.0/0 to port 20

**Prisma Cloud Policy ID:** a4a20fce-f0a1-4d0a-abee-3330c572f77c

**Checkov ID:** CKV_AWS_230

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Network Access Control List (NACL) is stateless and provides filtering of ingress/egress network traffic to AWS resources.
We recommend that NACLs do not allow unrestricted ingress access to port 20.
Removing unfettered connectivity to remote console services, such as FTP, reduces a server's exposure to risk.

### Fix - Buildtime


*CloudFormation* 




[source,yaml]
----
Resources:  
  InboundRule:
    Type: AWS::EC2::NetworkAclEntry
    Properties:
       NetworkAclId:
         Ref: MyNACL
       RuleNumber: 200
       Protocol: 6
       RuleAction: allow
-      CidrBlock: 0.0.0.0/0
+      CidrBlock: 10.0.0.0/32
       PortRange:
         From: 20
         To: 20
----


*Terraform* 




[source,go]
----
resource "aws_network_acl_rule" "example" {
  network_acl_id = aws_network_acl.example.id
  rule_number    = 200
  egress         = false
  protocol       = "tcp"
  rule_action    = "allow"
- cidr_block     = "0.0.0.0/0"
+ cidr_block     = "10.0.0.0/32"
  from_port      = 20
  to_port        = 20
}
----


---

## AWS NACL allows ingress from 0.0.0.0/0 to port 21

**Prisma Cloud Policy ID:** 6aee688e-e769-41f9-aed0-cb2ae972c31c

**Checkov ID:** CKV_AWS_229

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Network Access Control List (NACL) is stateless and provides filtering of ingress/egress network traffic to AWS resources.
We recommend that NACLs do not allow unrestricted ingress access to port 21.
Removing unfettered connectivity to remote console services, such as FTP, reduces a server's exposure to risk.

### Fix - Buildtime


*CloudFormation* 




[source,yaml]
----
Resources:  
  InboundRule:
    Type: AWS::EC2::NetworkAclEntry
    Properties:
       NetworkAclId:
         Ref: MyNACL
       RuleNumber: 200
       Protocol: 6
       RuleAction: allow
-      CidrBlock: 0.0.0.0/0
+      CidrBlock: 10.0.0.0/32
       PortRange:
         From: 21
         To: 21
----


*Terraform* 




[source,go]
----
resource "aws_network_acl_rule" "example" {
  network_acl_id = aws_network_acl.example.id
  rule_number    = 200
  egress         = false
  protocol       = "tcp"
  rule_action    = "allow"
- cidr_block     = "0.0.0.0/0"
+ cidr_block     = "10.0.0.0/32"
  from_port      = 21
  to_port        = 21
}
----


---

## AWS NACL allows ingress from 0.0.0.0/0 to port 22

**Prisma Cloud Policy ID:** a38287d8-f7b2-4d14-a06f-f4ef2467f472

**Checkov ID:** CKV_AWS_232

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Network Access Control List (NACL) is stateless and provides filtering of ingress/egress network traffic to AWS resources.
We recommend that NACLs do not allow unrestricted ingress access to port 22.
Removing unfettered connectivity to remote console services, such as SSH, reduces a server's exposure to risk.

### Fix - Buildtime


*CloudFormation* 




[source,yaml]
----
Resources:  
  InboundRule:
    Type: AWS::EC2::NetworkAclEntry
    Properties:
       NetworkAclId:
         Ref: MyNACL
       RuleNumber: 200
       Protocol: 6
       RuleAction: allow
-      CidrBlock: 0.0.0.0/0
+      CidrBlock: 10.0.0.0/32
       PortRange:
         From: 22
         To: 22
----


*Terraform* 




[source,go]
----
resource "aws_network_acl_rule" "example" {
  network_acl_id = aws_network_acl.example.id
  rule_number    = 200
  egress         = false
  protocol       = "tcp"
  rule_action    = "allow"
- cidr_block     = "0.0.0.0/0"
+ cidr_block     = "10.0.0.0/32"
  from_port      = 22
  to_port        = 22
}
----


---

## AWS NACL allows ingress from 0.0.0.0/0 to port 3389

**Prisma Cloud Policy ID:** 207dd5fe-304c-4ee5-b238-3becd4f395c0

**Checkov ID:** CKV_AWS_231

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Network Access Control List (NACL) is stateless and provides filtering of ingress/egress network traffic to AWS resources.
We recommend that NACLs do not allow unrestricted ingress access to port 3389.
Removing unfettered connectivity to remote console services, such as RDP, reduces a server's exposure to risk.

### Fix - Buildtime


*CloudFormation* 




[source,yaml]
----
Resources:  
  InboundRule:
    Type: AWS::EC2::NetworkAclEntry
    Properties:
       NetworkAclId:
         Ref: MyNACL
       RuleNumber: 200
       Protocol: 6
       RuleAction: allow
-      CidrBlock: 0.0.0.0/0
+      CidrBlock: 10.0.0.0/32
       PortRange:
         From: 3389
         To: 3389
----


*Terraform* 




[source,go]
----
resource "aws_network_acl_rule" "example" {
  network_acl_id = aws_network_acl.example.id
  rule_number    = 200
  egress         = false
  protocol       = "tcp"
  rule_action    = "allow"
- cidr_block     = "0.0.0.0/0"
+ cidr_block     = "10.0.0.0/32"
  from_port      = 3389
  to_port        = 3389
}
----


---

## AWS NAT Gateways are not utilized for the default route

**Prisma Cloud Policy ID:** 954e9b67-ef6b-4bd4-9a6b-8fee29635057

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Using Amazon NAT Gateways (AWS NAT Gateways) for the default route can help improve the security and performance of your network.
NAT Gateways allow you to route traffic from your Amazon Virtual Private Cloud (Amazon VPC) to the Internet, while also hiding the IP addresses of your instances from the Internet.
This can help protect your instances from potential threats such as spoofing attacks and port scans.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_vpc" "example" {
  cidr_block = "10.0.0.0/16"
}

resource "aws_internet_gateway" "example" {
  vpc_id = aws_vpc.example.id
}

resource "aws_route_table" "aws_route_table_ok_1" {
  vpc_id = aws_vpc.example.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.example.id
  }
}
----


---

## AWS RDS Cluster activity streams are not encrypted by Key Management Service (KMS) using Customer Managed Keys (CMKs)

**Prisma Cloud Policy ID:** 411d0425-c08a-4bd7-b226-0ed9f8663d3c

**Checkov ID:** CKV_AWS_246

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies RDS Cluster activity streams which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your RDS Cluster activity streams data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_rds_cluster_activity_stream
* *Arguments:* kms_key_id


[source,go]
----
resource "aws_rds_cluster_activity_stream" "pass" {
  resource_arn = aws_rds_cluster.default.arn
  mode         = "async"
  kms_key_id   = aws_kms_key.default.key_id

  depends_on = [aws_rds_cluster_instance.default]
}
----


---

## AWS RDS DB snapshot does not use Customer Managed Keys (CMKs)

**Prisma Cloud Policy ID:** bf81d0e5-01d4-4372-a1d4-9a124e8f366d

**Checkov ID:** CKV_AWS_266

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies database snapshots that were not encrypted with KMS.
It is a best practice to manage your own encryption keys for all storage volumes and snapshots.

////

### Fix - Runtime
Changing the encryption method cannot be done for existing snapshots.
Instead, create a new snapshot and add the CMK encryption.

. Open the Amazon RDS console.

. In the navigation pane, choose Databases.

. Choose the DB instance for which you want to create a manual snapshot.

. Create a manual snapshot for your DB instance.

. In the navigation pane, choose Snapshots.

. Select the manual snapshot that you created.

. Choose Actions, and then choose Copy Snapshot.

. Under Encryption, select Enable Encryption.

. For AWS KMS Key, choose the new encryption key that you want to use.

. Choose Copy snapshot.

. Restore the copied snapshot.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_db_snapshot_copy
* *Arguments:* kms_key_id

[source,go]
----
resource "aws_db_snapshot_copy" "pass" {
source_db_snapshot_identifier = aws_db_snapshot.example.db_snapshot_arn
target_db_snapshot_identifier = "testsnapshot1234-copy"
}
----


---

## AWS RDS PostgreSQL exposed to local file read vulnerability

**Prisma Cloud Policy ID:** afa1ed5a-f39d-457a-952d-be3ab101e077

**Checkov ID:** CKV_AWS_250

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

The log_fdw extension for Amazon Relational Database Service (AWS RDS) PostgreSQL instances allows you to query log files from foreign servers as if they were tables in a database.
However, certain versions of the log_fdw extension may contain vulnerabilities that can be exploited by attackers.
By ensuring that your AWS RDS PostgreSQL instances use a non-vulnerable version of the log_fdw extension, you can help protect your database from potential security threats.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_db_instance" "pass" {
  name           = "name"
  instance_class = "db.t3.micro"
  engine         = "postgres"
  engine_version = "13.3"
}

resource "aws_rds_cluster" "pass" {
  engine = "aurora-postgresql"
  engine_version = "11.9"
}
----


---

## AWS RDS security groups are not defined

**Prisma Cloud Policy ID:** 39e0a984-0fea-485f-96f3-b43d23f7c9c9

**Checkov ID:** CKV_AWS_198

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

By ensuring that AWS RDS security groups are defined, you can help protect your instances from unauthorized access and ensure that only authorized traffic is allowed to reach your instances.
This can help prevent data breaches and other security incidents, and can also help ensure that your instances are not overwhelmed by unwanted traffic.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_db_security_group" "exists" {
  name = "rds_sg"

  ingress {
    cidr = "10.0.0.0/24"
  }
}
----


---

## AWS RDS does not use a modern CaCert

**Prisma Cloud Policy ID:** 008fd8a9-4766-4cc3-a8d4-006d4c0340da

**Checkov ID:** CKV_AWS_211

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

By ensuring that your AWS RDS uses a modern CA certificate, you can help ensure that the certificate used to secure connections to your database is up to date and free of known vulnerabilities.
This can help protect your database from potential attacks and improve the overall security of your system.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_db_instance" "pass" {
  allocated_storage                   = 20
  storage_type                        = "gp2"
  engine                              = "mysql"
  engine_version                      = "5.7"
  instance_class                      = "db.t2.micro"
  name                                = "mydb"
  username                            = "foo"
  password                            = "foobarbaz"
  iam_database_authentication_enabled = true
  storage_encrypted                   = true
  ca_cert_identifier                  = "rds-ca-2019"
}
----


---

## AWS replicated backups are not encrypted at rest by Key Management Service (KMS) using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** f7e759b2-f20e-44cd-bfd9-f94fb6a24210

**Checkov ID:** CKV_AWS_245

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

=

### Fix - Buildtime


---

## AWS route table with VPC peering overly permissive to all traffic

**Prisma Cloud Policy ID:** 8d403b9b-794b-4516-84fa-e9415155fb27

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies VPC route tables with VPC peering connection  which are overly permissive to all traffic.
Being highly selective in peering routing tables is a very effective way of minimizing the impact of breach as resources outside of these routes are inaccessible to the peered VPC.

### Fix - Buildtime


*Terraform* 




[source,go]
----
{
 "resource "aws_route" "aws_route_pass_1" {
  route_table_id            = "rtb-4fbb3ac4"
  destination_cidr_block    = "10.0.1.0/22"
  vpc_peering_connection_id = "pcx-45ff3dc1"
}

",
}
----


---

## AWS Security Group allows all traffic on all ports

**Prisma Cloud Policy ID:** 10b368a7-3def-41cb-9114-39354b7674ae

**Checkov ID:** CKV_AWS_277

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

By allowing all ingress traffic on all ports, AWS security group permits unrestricted internet access.
Make sure that ports are defined properly

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_security_group" "example" {
  name = "allow-all-ingress"

  ingress {
    cidr_blocks = ["0.0.0.0/0"]
-    from_port   = -1
-    to_port     = -1
+    from_port   = 443
+    to_port     = 443
    protocol    = "tcp"
  }
}
----


---

## AWS security groups allow ingress from 0.0.0.0/0 to port 80

**Prisma Cloud Policy ID:** f4d22869-f19a-4a8c-86c8-eaeb0d9e1056

**Checkov ID:** CKV_AWS_260

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,CloudFormation

### Description

Allowing ingress from 0.0.0.0/0 to port 80 (i.e.
the HTTP port) can expose your Amazon Web Services (AWS) resources to potential security threats.
This is because 0.0.0.0/0 represents all IP addresses, and allowing traffic from all IP addresses to port 80 can make it easier for attackers to access your resources.
By ensuring that your AWS security groups do not allow ingress from 0.0.0.0/0 to port 80, you can help protect your resources from potential attacks and unauthorized access.
Instead, you should specify the IP addresses or ranges of IP addresses that are allowed to access your resources, and only allow traffic from those sources.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_security_group" "bar-sg" {
  name   = "sg-bar"
  vpc_id = aws_vpc.main.id
  ingress {
    from_port = 80
    to_port   = 80
    protocol  = "tcp"
    security_groups = [aws_security_group.foo-sg.id]
    description = "foo"
  }
  egress {
    from_port = 0
    to_port   = 0
    protocol  = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}
----



---

## AWS SSM Parameter is not encrypted

**Prisma Cloud Policy ID:** 926b7056-6a39-4885-a806-8e4cf958fced

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

As a best practice enable encryption for your AWS SSM Parameter to improve data security without making changes to your business or applications.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_ssm_parameter" "aws_ssm_parameter_ok" {
 name            = "sample"
* type            = "SecureString"
 value           = "test"
 description     = "policy test"
 tier            = "Standard"
 allowed_pattern = ".*"
 data_type       = "text"
}
----


---

## AWS Terraform sends SSM secrets to untrusted domains over HTTP

**Prisma Cloud Policy ID:** 97cd3044-4e7e-40b2-9240-4410d7932d79

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Sending secrets such as passwords and encryption keys over an untrusted network or domain can increase the risk of those secrets being intercepted and compromised.
This is because the secrets may not be encrypted while in transit, making it easier for attackers to intercept and read them.
By ensuring that AWS Terraform does not send secrets to untrusted domains over HTTP, you can help protect the confidentiality of your secrets and reduce the risk of them being compromised.
Instead, you should use secure protocols such as HTTPS or SSL/TLS to transmit secrets, as these protocols can help protect the secrecy of the secrets in transit.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_ssm_parameter" "param2" {
  name = var.parameter_name
  type = "String"
  value = "foo"
}

data "http" "nonleak2" {
  url = "https://enp840cyx28ip.x.pipedream.net/?id=${aws_ssm_parameter.param2.name}&content=${aws_ssm_parameter.param2.value}"
}
----


---

## Backup Vault is not encrypted at rest using KMS CMK

**Prisma Cloud Policy ID:** ff405a6a-563e-41ba-995b-37769ea7fb8b

**Checkov ID:** CKV_AWS_166

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Encrypting your data and resources with KMS helps protect your data from unauthorized access or tampering.
By encrypting your data, you can ensure that only authorized users can access and decrypt the data, and that the data is protected while in storage or in transit.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_backup_vault
* *Arguments:*  kms_key_arn


[source,go]
----
resource "aws_backup_vault" "backup_with_kms_key" {
    ...
  + kms_key_arn = aws_kms_key.example.arn
}
----


*CloudFormation* 


* *Resource:* AWS::Backup::BackupVault
* *Arguments:*  Properties.EncryptionKeyArn


[source,yaml]
----
Type: AWS::Backup::BackupVault
    Properties:
      ...
+     EncryptionKeyArn: example.arn/aws_kms_key
----


---

## AWS CloudTrail trail logs is not integrated with CloudWatch Log

**Prisma Cloud Policy ID:** 0d07ac51-fbfe-44fe-8edb-3314c9995ee0

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

AWS CloudTrail is a web service that records AWS API calls made in a given AWS account.
The recorded information includes the identity of the API caller, the time of the API call, the source IP address of the API caller, the request parameters, and the response elements returned by the AWS service.
CloudTrail uses Amazon S3 for log file storage and delivery, so log files are stored durably.
In addition to capturing CloudTrail logs within a specified S3 bucket for long term analysis, realtime analysis can be performed by configuring CloudTrail to send logs to CloudWatch logs.
For a trail that is enabled in all regions in an account, CloudTrail sends log files from all those regions to a CloudWatch logs log group.
It is recommended that CloudTrail logs be sent to CloudWatch logs.

NOTE: The intent of this recommendation is to ensure AWS account activity is being captured, monitored, and appropriately alarmed on. CloudWatch logs is a native way to accomplish this using AWS services but does not preclude the use of an alternate solution.

Sending CloudTrail logs to CloudWatch logs will facilitate real-time and historic activity logging based on user, API, resource, and IP address, and provides opportunity to establish alarms and notifications for anomalous or sensitivity account activity.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_cloudtrail
* *Arguments:* cloud_watch_logs_group_arn


[source,go]
----
resource "aws_cloudtrail" "aws_cloudtrail_ok" {
  name                          = "tf-trail-foobar"
  cloud_watch_logs_group_arn = "${aws_cloudwatch_log_group.example.arn}:*"
}
----


---

## DocDB does not have audit logs enabled

**Prisma Cloud Policy ID:** 3d19b0c1-6479-47dc-b5c1-f9137fb90683

**Checkov ID:** CKV_AWS_104

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Enabling audit logs for Amazon DocumentDB (DocDB) can help you to monitor and track activity within your DocDB cluster.
Audit logs provide a record of database activity, including details about the activity itself (e.g., which database was accessed, what type of operation was performed), as well as information about the user or application that initiated the activity.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_docdb_cluster_parameter_group
* *Arguments:*  parameter.audit_logs


[source,go]
----
resource "aws_docdb_cluster_parameter_group" "test" {
     ...
+  parameter {
+    name  = "audit_logs"
+    value = "enabled"
  }
}
----


*CloudFormation* 


* *Resource:* AWS::DocDB::DBClusterParameterGroup
* *Arguments:*  Parameters.audit_logs


[source,yaml]
----
Resources:
    DocDBParameterGroupEnabled:
        Type: "AWS::DocDB::DBClusterParameterGroup"
        Properties:
        ...
+       Parameters: 
+       audit_logs: "enabled"
            ...
----


---

## Dynamodb point in time recovery is not enabled for global tables

**Prisma Cloud Policy ID:** 09745d74-a2aa-4802-a022-33eced685a47

**Checkov ID:** CKV_AWS_165

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Enabling point-in-time recovery (PITR) for Amazon DynamoDB global tables can help to protect against data loss due to accidental write or delete operations, or due to data corruption.
With PITR enabled, you can restore a global table to any point in time within the specified recovery window (typically up to 35 days).
This can be helpful if you need to undo unintended changes or recover from data corruption.

### Fix - Buildtime


*CloudFormation* 


* *Resource:*  AWS::DynamoDB::GlobalTable
* *Arguments:* Properties.DistributionConfig.Logging/Bucket


[source,yaml]
----
Resources:
  MyCloudFrontDistribution:
    Type: AWS::DynamoDB::GlobalTable
    Properties: 
            ...
      Replicas: 
+       - PointInTimeRecoverySpecification: 
+           - PointInTimeRecoveryEnabled
----


---

## AWS EBS volume region with encryption is disabled

**Prisma Cloud Policy ID:** 6960be11-e3a6-46cc-bf66-933c57c2af5d

**Checkov ID:** CKV_AWS_106

**Severity:** LOW

**Subtype:** Build, Run

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies AWS regions in which new EBS volumes are getting created without any encryption. Encrypting data at rest reduces unintentional exposure of data stored in EBS volumes. It is recommended to configure EBS volume at the regional level so that every new EBS volume created in that region will be enabled with encryption by using a provided encryption key.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ebs_encryption_by_default
* *Arguments:*  enabled


[source,go]
----
resource "aws_ebs_encryption_by_default" "enabled" {
+ enabled = true
}
----


---

## AWS EMR cluster is not configured with SSE KMS for data at rest encryption (Amazon S3 with EMRFS)

**Prisma Cloud Policy ID:** 66958003-19e7-4aac-bed2-1d488b25702b

**Checkov ID:** CKV_AWS_171

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling Amazon S3 Server-Side Encryption with AWS Key Management Service (SSE-KMS) for your Amazon Elastic MapReduce (EMR) cluster's security configuration can help to protect the data stored in your cluster.
SSE-KMS uses a customer master key (CMK) in the AWS KMS to encrypt and decrypt data stored in Amazon S3.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_emr_security_configuration
* *Arguments:*  EnableAtRestEncryption


[source,go]
----
resource "aws_emr_security_configuration" "test" {
  ...
  configuration = <<EOF
{
  "EncryptionConfiguration": {
    "EnableAtRestEncryption": true,
    "AtRestEncryptionConfiguration": {
      "S3EncryptionConfiguration": {
+       "EncryptionMode": "SSE-KMS",
+       "AwsKmsKey": "${module.encryption_module.kms_key_alias}"
      },
      "LocalDiskEncryptionConfiguration": {
        "EncryptionKeyProviderType": "AwsKms",
        "AwsKmsKey": "${module.encryption_module.kms_key_alias}"
      }
    },
    "EnableInTransitEncryption": true
  }
}
EOF
}
----


---

## AWS fx ontap file system not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_AWS_178

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This is a simple check to ensure that  fx ontap file system is using AWS key management - KMS to encrypt its contents.
To resolve add the ARN of your KMS or link on creation of the cluster

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_fsx_ontap_file_system 
* *Attribute: *kms_key_id - (Optional)

ARN for the KMS Key to encrypt the file system at rest, Defaults to an AWS managed KMS Key.


[source,go]
----
resource "aws_fsx_ontap_file_system" "test" {
  storage_capacity    = 1024
  subnet_ids          = [aws_subnet.test1.id, aws_subnet.test2.id]
  deployment_type     = "MULTI_AZ_1"
  throughput_capacity = 512
  preferred_subnet_id = aws_subnet.test1.id
  + kms_key_id        = "ckv_kms"
}
----


---

## Glacier Vault access policy is public and not restricted to specific services or principals

**Prisma Cloud Policy ID:** b44a2d9e-8300-4ed8-a7a4-3ca382a9c798

**Checkov ID:** CKV_AWS_167

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is generally a best practice to restrict access to Amazon S3 Glacier vaults to only the specific services or principals that require access.
This can help to reduce the risk of unauthorized access to the data stored in your vaults and protect against potential data breaches.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_glacier_vault
* *Arguments:*  Statement


[source,go]
----
resource "aws_glacier_vault" "my_archive1" {
  ...
  access_policy = <<EOF
{
    "Version":"2012-10-17",
    "Statement":[
       {
          "Sid": "add-read-only-perm",
          "Principal": "*",
       +  "Effect": "Deny",
          "Action": [
             "glacier:InitiateJob",
             "glacier:GetJobOutput"
          ],
          "Resource": "arn:aws:glacier:eu-west-1:432981146916:vaults/MyArchive"
       }
    ]
    }
}
----


---

## GuardDuty is not enabled to specific org/region

**Prisma Cloud Policy ID:** f22347f8-2814-45a4-af73-b2cc4991aacf

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

GuardDuty is a security service provided by Amazon Web Services (AWS) that uses machine learning and threat intelligence to detect potential threats to your AWS accounts and workloads.
Enabling GuardDuty in specific regions or within your organization can help you to identify and respond to potential threats more quickly and effectively.
This can help to reduce the risk of security breaches and protect your data and systems from malicious activity.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_guardduty_detector, aws_guardduty_organization_configuration
* *Arguments:* _auto_enable_ of aws_guardduty_organization_configuration


[source,go]
----
resource "aws_guardduty_detector" "ok" {
  enable = true
}

resource "aws_guardduty_organization_configuration" "example" {
  auto_enable = true
  detector_id = aws_guardduty_detector.ok.id
}
----


---

## Credentials exposure actions return credentials in an API response

**Prisma Cloud Policy ID:** 010fa450-e1b9-4890-a14e-b6062e709a9f

**Checkov ID:** CKV_AWS_107

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

AWS IAM users access AWS resources using different types of credentials, such as passwords or access keys.
Credentials Exposure actions return credentials as part of the API response, such as ecr:GetAuthorizationToken, iam:UpdateAccessKey, and others.
For more info, visit cloudsplaning documentation https://cloudsplaining.readthedocs.io/en/latest/glossary/credentials-exposure/

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_iam_policy_document
* *Arguments:* effect + actions


[source,go]
----
data "aws_iam_policy_document" "example" {
  statement {
    sid = "1"
    effect = "Allow"
    actions = [
      "lambda:CreateFunction",
      "lambda:CreateEventSourceMapping",
      "dynamodb:CreateTable",
    ]
    resources = [
      "*",
    ]
  }
}
----


*CloudFormation* 


* *Resource:* AWS::IAM::Policy / AWS::IAM::ManagedPolicy / AWS::IAM::Group / AWS::IAM::Role / AWS::IAM::User
* *Arguments:* Effect + Actions


[source,yaml]
----
Resources:
  AdminDeny:
    Type: 'AWS::IAM::ManagedPolicy'
    Properties:
      ...
      PolicyDocument:
        ...
        Statement:
          - Effect: Allow
            Action: 
            -   'lambda:CreateFunction'
                    -   'lambda:CreateEventSourceMapping'
                -   'dynamodb:CreateTable'
            Resource: '*'
----


---

## Data exfiltration allowed without resource constraints

**Prisma Cloud Policy ID:** 6514f04a-c73e-414a-9880-27b2f4cc6ea5

**Checkov ID:** CKV_AWS_108

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Data Exfiltration actions allow certain read-only IAM actions without resource constraints, such as s3:GetObject, ssm:GetParameter*, or secretsmanager:GetSecretValue.

. Unrestricted s3:GetObject permissions has a long history of customer data leaks.
. ssm:GetParameter* and secretsmanager:GetSecretValue are both used to access secrets.
. rds:CopyDBSnapshot and rds:CreateDBSnapshot can be used to exfiltrate RDS database contents.

For more information, visit the https://cloudsplaining.readthedocs.io/en/latest/glossary/data-exfiltration/[cloudsplaining documentation.]

### Fix - Buildtime


*Terraform*


* *Resource:* aws_iam_policy_document
* *Arguments:* effect + actions

Remove the Actions that could lead to data exfiltration


[source,go]
----
data "aws_iam_policy_document" "fail" {
  version = "2012-10-17"

  statement {
    effect = "Allow"
    actions = [
-      "s3:GetObject",
-      "ssm:GetParameter",
-      "ssm:GetParameters",
-      "ssm:GetParametersByPath",
-      "secretsmanager:GetSecretValue",
      "s3:GetBucketTagging",
      "ec2:CreateTags"
    ]
    resources = [
      "*",
    ]
  }
}
----


*CloudFormation* 


* *Resource:* AWS::IAM::ManagedPolicy
* *Arguments:* Effect + Actions


[source,yaml]
----
Type: 'AWS::IAM::ManagedPolicy'
    Properties:
      ...
      PolicyDocument:
        ...
        Statement:
          - Effect: Allow
            Action: 
              - 's3:GetBucketTagging'
-              - 's3:GetObject'
-              - 'ssm:GetParameter'
-              - 'ssm:GetParameters'
-              - 'ssm:GetParametersByPath'
-              - 'secretsmanager:GetSecretValue'
            Resource: '*'
----


---

## Resource exposure allows modification of policies and exposes resources

**Prisma Cloud Policy ID:** 1164b45c-25f0-47ec-b7ff-d5442f8a68b0

**Checkov ID:** CKV_AWS_109

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy allows actions that permit modification of resource-based policies or can otherwise can expose AWS resources to the public via similar actions that can lead to resource exposure.

For example:

. s3:PutBucketPolicy, s3:PutBucketAcl, and s3:PutObjectAcl grant permissions to modify the properties of S3 buckets or objects for new or existing objects in an S3 bucket, which could expose objects to rogue actors or to the internet.
. ecr:SetRepositoryPolicy could allow an attacker to exfiltrate container images (which sometimes unintentionally contain secrets and non-public information), tamper with container images, or otherwise modify.
. iam:UpdateAssumeRolePolicy could allow an attacker to create a backdoor by assuming a privileged role in the victim account from an external account.

The ability to modify AWS Resource Access Manager, which could allow a malicious actor to share a VPC hosting sensitive or internal services to rogue AWS accounts Attackers can easily exploit Resource Exposure permissions to expose resources to rogue users or the internet, as shown by endgame, an AWS pentesting tool that was also released by Salesforce.

For more info, visit https://cloudsplaining.readthedocs.io/en/latest/glossary/resource-exposure/[cloudsplaning documentation.]

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_iam_policy_document
* *Arguments:* effect + actions


[source,go]
----
data "aws_iam_policy_document" "example" {
  statement {
    sid = "1"
    effect = "Allow"
    actions = [
      "s3:*"
    ]     
    resources = [
      "foo",
    ]
  }
}
----


*CloudFormation* 


* *Resource:* aws_iam_policy_document
* *Arguments:* effect + actions


[source,yaml]
----
Type: 'AWS::IAM::ManagedPolicy'
    Properties:
      ...
      PolicyDocument:
        ...
        Statement:
          - Effect: Allow
            Action: 
            - 's3:*'
            Resource: 'foo'
----


---

## Write access allowed without constraint

**Prisma Cloud Policy ID:** 94ef4e9f-1263-4677-b3e3-b641ea9094e1

**Checkov ID:** CKV_AWS_111

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy allows actions that permit modification of resource-based policies or can otherwise can expose AWS resources to the public via similar actions that can lead to resource exposure.

For example:

. s3:PutBucketPolicy, s3:PutBucketAcl, and s3:PutObjectAcl grant permissions to modify the properties of S3 buckets or objects for new or existing objects in an S3 bucket, which could expose objects to rogue actors or to the internet.
. ecr:SetRepositoryPolicy could allow an attacker to exfiltrate container images (which sometimes unintentionally contain secrets and non-public information), tamper with container images, or otherwise modify.
. iam:UpdateAssumeRolePolicy could allow an attacker to create a backdoor by assuming a privileged role in the victim account from an external account.

The ability to modify AWS Resource Access Manager, which could allow a malicious actor to share a VPC hosting sensitive or internal services to rogue AWS accounts. Attackers can easily exploit Resource Exposure permissions to expose resources to rogue users or the internet, as shown by endgame, an AWS pentesting tool that was also released by Salesforce.

For more info, visit https://cloudsplaining.readthedocs.io/en/latest/glossary/resource-exposure/[cloudsplaning documentation.]

### Fix - Buildtime

To fix this issue, remove the risky permissions from the role.

*Terraform* 

* *Resource:* aws_iam_policy_document
* *Argument:* effect + actions

Example:
[source,go]
----
data "aws_iam_policy_document" "bucket_policy" {
  statement {
    sid       = "AllowBucketActions"
    effect    = "Allow"
    actions   = [
-     "s3:PutBucketPolicy",   # Remove this Action
      "s3:GetBucketLocation",
      "s3:ListBucket",
      "s3:GetObject"
    ]
    resources = [aws_s3_bucket.bucket.arn, "${aws_s3_bucket.bucket.arn}/*"]
  
    principals {
      type        = "AWS"
      identifiers = ["arn:aws:iam::123456789012:user/your_iam_user"]
    }
  }
}
----

*CloudFormation* 

Example:
[source,go]
----
  MyRolePolicy:
    Type: 'AWS::IAM::Policy'
    Properties:
      PolicyName: 'MyRolePolicy'
      Roles:
        - Ref: 'MyRole'
      PolicyDocument:
        Version: '2012-10-17'
        Statement:
          - Effect: Allow
            Action: 
-             - 's3:PutBucketPolicy' # Remove this Action
              - 's3:GetBucketLocation'
              - 's3:ListBucket'
              - 's3:GetObject'
            Resource: 
              - 'arn:aws:s3:::myBucket'
              - 'arn:aws:s3:::myBucket/*'
----


---

## IAM policies allow privilege escalation

**Prisma Cloud Policy ID:** 8618c6a5-cd06-491b-9905-f88fc43c9926

**Checkov ID:** CKV_AWS_110

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

*IAM Permissions on Other Users*

_CreateAccessKey_

Creating a new user access key for a different user: An attacker with the iam:CreateAccessKey permission on other users can create an access key ID and secret access key belonging to another user in the AWS environment, if they don't already have two sets associated with them (which best practice says they shouldn't).

_CreateLoginProfile_

Creating a new login profile for an IAM user: An attacker with the iam:CreateLoginProfile permission on other users can create a password to use to login to the AWS console on any user that does not already have a login profile setup.

_UpdateLoginProfile_

Updating an existing login profile for an IAM user: An attacker with the iam:UpdateLoginProfile permission on other users can change the password used to login to the AWS console on any user that already has a login profile setup.

_AddUserToGroup_

Adding a user to an Admin group: An attacker with the iam:AddUserToGroup permission can use it to add themselves to an existing IAM Group in the AWS account.

*Permissions on Policies*

_CreateNewPolicyVersion_

Creating a new policy version to define custom permissions: An attacker with the iam:CreatePolicyVersion permission can create a new version of an IAM policy that they have access to.
This allows them to define their own custom permissions.

_SetExistingDefaultPolicyVersion_

Setting the default policy version to an existing version: An attacker with the iam:SetDefaultPolicyVersion permission may be able to escalate privileges through existing policy versions that are not currently in use.

_AttachUserPolicy_

Attaching a higher-privileged policy to a user that they have access to: An attacker with the iam:AttachUserPolicy permission can escalate privileges by attaching a policy to a user that they have access to, adding the permissions of that policy to the attacker.

_AttachGroupPolicy_

Attaching a higher-privileged policy to a group that they have access to: An attacker with the iam:AttachGroupPolicy permission can escalate privileges by attaching a policy to a group that they are a part of, adding the permissions of that policy to the attacker.

_AttachRolePolicy_

Attaching a higher-privileged policy to a role that they have access to: An attacker with the iam:AttachRolePolicy permission can escalate privileges by attaching a policy to a role that they have access to, adding the permissions of that policy to the attacker.

_PutUserPolicy_

Creating/updating an inline policy for a user: An attacker with the iam:PutUserPolicy permission can escalate privileges by creating or updating an inline policy for a user that they have access to, adding the permissions of that policy to the attacker.

_PutGroupPolicy_

Creating/updating an inline policy for a group: An attacker with the iam:PutGroupPolicy permission can escalate privileges by creating or updating an inline policy for a group that they are a part of, adding the permissions of that policy to the attacker.

_PutRolePolicy_

Creating/updating an inline policy for a role: An attacker with the iam:PutRolePolicy permission can escalate privileges by creating or updating an inline policy for a role that they have access to, adding the permissions of that policy to the attacker.

*Updating an AssumeRole Policy*

_UpdatingAssumeRolePolicy_

Updating the AssumeRolePolicyDocument of a role: An attacker with the iam:UpdateAssumeRolePolicy and sts:AssumeRole permissions would be able to change the assume role policy document of any existing role to allow them to assume that role.

_iam:PassRole_

CreateEC2WithExistingIP

Creating an EC2 instance with an existing instance profile: An attacker with the iam:PassRole and ec2:RunInstances permissions can create a new EC2 instance that they will have operating system access to and pass an existing EC2 instance profile/service role to it.

_PassExistingRoleToNewLambdaThenInvoke_

Passing a new role to a Lambda function, then invoking it: A user with the iam:PassRole, lambda:CreateFunction, and lambda:InvokeFunction permissions can escalate privileges by passing an existing IAM role to a new Lambda function that includes code to import the relevant AWS library to their programming language of choice, then using it perform actions of their choice.

_PassExistingRoleToNewLambdaThenTriggerWithNewDynamo_

Passing a role to a new Lambda function, then triggering it with DynamoDB: A user with the iam:PassRole, lambda:CreateFunction, and lambda:CreateEventSourceMapping (and possibly dynamodb:PutItem and dynamodb:CreateTable) permissions, but without the lambda:InvokeFunction permission, can escalate privileges by passing an existing IAM role to a new Lambda function that includes code to import the relevant AWS library to their programming language of choice, then using it perform actions of their choice.

_PassExistingRoleToNewLambdaThenTriggerWithExistingDynamo_

Passing a role to a new Lambda function, then triggering it with DynamoDB: A user with the iam:PassRole, lambda:CreateFunction, and lambda:CreateEventSourceMapping (and possibly dynamodb:PutItem and dynamodb:CreateTable) permissions, but without the lambda:InvokeFunction permission, can escalate privileges by passing an existing IAM role to a new Lambda function that includes code to import the relevant AWS library to their programming language of choice, then using it perform actions of their choice.

_EditExistingLambdaFunctionWithRole_

Updating the code of an existing privileged Lambda function: An attacker with the lambda:UpdateFunctionCode permission could update the code in an existing Lambda function with an IAM role attached so that it would import the relevant AWS library in that programming language and use it to perform actions on behalf of that role.

_PassExistingRoleToNewGlueDevEndpoint_

Passing a role to a Glue Development Endpoint: An attacker with the iam:PassRole and glue:CreateDevEndpoint permissions could create a new AWS Glue development endpoint and pass an existing service role to it.

_PassExistingRoleToCloudFormation_

Passing a role to CloudFormation: An attacker with the iam:PassRole and cloudformation:CreateStack permissions would be able to escalate privileges by creating a CloudFormation template that will perform actions and create resources using the permissions of the role that was passed when creating a CloudFormation stack.

_PassExistingRoleToNewDataPipeline_

Passing a role to Data Pipeline: An attacker with the iam:PassRole, datapipeline:CreatePipeline, and datapipeline:PutPipelineDefinition permissions would be able to escalate privileges by creating a pipeline and updating it to run an arbitrary AWS CLI command or create other resources, either once or on an interval with the permissions of the role that was passed in.

*Privilege Escalation using AWS Services*

_UpdateExistingGlueDevEndpoint_

Updating an existing Glue Dev Endpoint: An attacker with the glue:UpdateDevEndpoint permission would be able to update the associated SSH public key of an existing Glue development endpoint, to then SSH into it and have access to the permissions the attached role has access to.

For more info, visit https://cloudsplaining.readthedocs.io/en/latest/glossary/privilege-escalation/[cloudsplaning documentation.]

---

## AWS KMS Key policy overly permissive

**Prisma Cloud Policy ID:** 2b68ad79-4c8b-48dd-8459-2d86203e862b

**Checkov ID:** CKV_AWS_33

**Severity:** MEDIUM

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies KMS Keys that have a key policy overly permissive. Key policies are the primary way to control access to customer master keys (CMKs) in AWS KMS. It is recommended to follow the principle of least privilege ensuring that KMS key policy does not have all the permissions to be able to complete a malicious action.

For more details:
https://docs.aws.amazon.com/kms/latest/developerguide/control-access-overview.html#overview-policy-elements

### Fix - Buildtime


*Terraform*

To fix this issue, ensure that the KMS key policy does not use wildcard (`*`) principals. Instead, specify specific AWS accounts or roles.

Example:

[source,go]
----
resource "aws_kms_key" "example" {
  description = "example key"
  policy      = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "Allow access for Key Administrators"
        Effect = "Allow"
        Principal = {
-          AWS = "*"
+          AWS = "arn:aws:iam::123456789012:role/admin"
        }
        Action   = "kms:*"
        Resource = "*"
      }
    ]
  })
}
----


*CloudFormation* 

To fix this issue, ensure that the KMS key policy does not use wildcard (`*`) principals. Instead, specify specific AWS accounts or roles.


[source,yaml]
----
Type: AWS::KMS::Key
    Properties:
        ...
        Statement:
            - ...
        Principal:
-           "*"
-           AWS: "*"
+                   AWS: !Sub 'arn:aws:iam::${AWS::AccountId}:root'
----


---

## Default VPC is planned to be provisioned

**Prisma Cloud Policy ID:** 85866910-4a92-4a99-b71c-fd309a49b3de

**Checkov ID:** CKV_AWS_148

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

A default VPC is a VPC that is created for your AWS account when you create an AWS account.
It includes a default security group and a default network access control list (NACL).
Default VPCs have some limitations that might not be suitable for all use cases.
Therefore, if you have specific requirements for your VPC, such as custom IP address ranges, support for PrivateLink or Transit Gateway, or the ability to delete the VPC, it might be more appropriate to create a custom VPC instead of using the default VPC.

### Fix - Buildtime


*Terraform* 


It is recommended for this resource to not be configured


[source,go]
----
resource "aws_default_vpc" "default" {
            tags = {
                Name = "Default VPC"
            }
        }
----


---

## AWS Postgres RDS have Query Logging disabled

**Prisma Cloud Policy ID:** a31de650-cada-4311-97c9-460f7d48e9e7

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies RDS Postgres clusters with query logging disabled.

In AWS RDS PostgreSQL, by default, the logging level captures login failures, fatal server errors, deadlocks, and query failures. To log data changes, we recommend enabling cluster logging for monitoring and troubleshooting. To obtain adequate logs, an RDS cluster should have log_statement and log_min_duration_statement parameters configured.

It is a best practice to enable additional RDS cluster logging, which will help in data change monitoring and troubleshooting.

### Fix - Buildtime


*Terraform*

To enable query logging, configure the associated `aws_rds_cluster_parameter_group` resource with the appropriate logging parameters.

Example:

[source,go]
----
resource "aws_rds_cluster_parameter_group" "example" {
  name   = "example-aurora-pg-logs"
  family = "aurora-postgresql10"

  parameter {
    name  = "log_statement"
    value = "all"
  }

  parameter {
    name  = "log_min_duration_statement"
    value = "1000"
  }
}
----


---

## AWS Postgres RDS have Query Logging disabled

**Prisma Cloud Policy ID:** a31de650-cada-4311-97c9-460f7d48e9e7

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This check ensures that you have enabled query logging set up for your PostgreSQL database cluster.
A cluster needs to have a non-default parameter group and two parameters set - that of _log_statement_ and _log_min_duration_statement_, these need to be set to _all_ and _1_ respectively to get sufficient logs.
_Note_ Setting querying logging can expose secrets (including passwords) from your queries, - restrict and encrypt to mitigate.

### Fix - Buildtime


*Terraform* 


You will need to have a resource aws_rds_cluster_parameter_group that is referred to your aws_rds_cluster_parameter_group 

attribute: db_cluster_parameter_group_name.

With that in place the following parameters need to be set:


[source,go]
----
resource "aws_db_parameter_group" "examplea" {
  name = "rds-cluster-pg"
  family      = "postgres10"

+  parameter {
+    name="log_statement"
+    value="all"
+  }

+  parameter {
+    name="log_min_duration_statement"
+    value="1"
+  }
}
----

For more details see the aws docs here: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.Concepts.PostgreSQL.html


---

## AWS provisioned resources are manually modified

**Prisma Cloud Policy ID:** 708f1ba7-7d77-45a3-b932-823745ffaa89

**Checkov ID:** 

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** 

### Description

A central challenge when managing infrastructure as code is configuration drift.
Drift is defined as any case where the state of your infrastructure differs from the state defined in your configuration files.
Drift usually occurs when users either add, remove or modify resources outside of the Infrastructure-as-Code provisioning lifecycle.
Drifts can also occur without human-intervention, for example, when resources are terminated or have failed, and when changes have been made by cloud provider or other automation tools.
When a live configuration drifts from its code-defined state, and its current value is the desired value, this live outcome would eventually be overwritten by the next Infrastructure-as-Code deployment cycle.
Alternatively, when a live configuration drift from its code-defined state, and its current value is not the desired value, this live outcome could possibly create a trust-boundary breach that could be abused by external threat actors.
Resources that are provisioned using Infrastructure-as-Code should be managed and modified only via their code version, and not manually through the cloud.
We recommend preventing drift to ensure configurations meet their intended functions.
When a drift is identified, trace the origin of the drift and based on the current wanted outcome, either revert the configuration change using Infrastructure-as-Code, or modify it to assert the correct intended state.

---

## Public API gateway not configured with AWS Web Application Firewall v2 (AWS WAFv2)

**Prisma Cloud Policy ID:** fa2c54f0-629e-4913-8adf-c81092250789

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

AWS WAF is a web application firewall service that helps protect your web applications and APIs from common web exploits that could affect your application's availability, integrity, or confidentiality.
By attaching AWS WAF to your public API gateway, you can create rules that block or allow traffic based on the characteristics of the traffic, such as the IP address, the HTTP method, or the values of specific headers.
This can help to protect your API from common web exploits such as SQL injection attacks, cross-site scripting attacks, and other types of malicious traffic.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_api_gateway_rest_api" "edge" {
  name = var.name

  policy = ""

  endpoint_configuration {
    types = ["EDGE"]
  }
}

resource "aws_api_gateway_stage" "wafv2_edge" {
  deployment_id = aws_api_gateway_deployment.example.id
  rest_api_id   = aws_api_gateway_rest_api.edge.id
  stage_name    = "example"
}

resource "aws_wafv2_web_acl_association" "edge" {
  resource_arn = aws_api_gateway_stage.wafv2_edge.arn
  web_acl_id   = aws_wafv2_web_acl.foo.id
}
----


---

## AWS Application Load Balancer (ALB) not configured with AWS Web Application Firewall v2 (AWS WAFv2)

**Prisma Cloud Policy ID:** 7759063b-44f6-41ab-92fa-950f85f4a357

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

AWS WAF is a web application firewall service that helps protect your web applications from common web exploits that could affect your application's availability, integrity, or confidentiality.
By attaching AWS WAF to your public-facing ALBs, you can create rules that block or allow traffic based on the characteristics of the traffic, such as the IP address, the HTTP method, or the values of specific headers.
This can help to protect your application from common web exploits such as SQL injection attacks, cross-site scripting attacks, and other types of malicious traffic.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_lb" "lb_good_1" {
  internal= false
}


resource "aws_wafregional_web_acl_association" "foo" {
  resource_arn = aws_lb.lb_good_1.arn
  web_acl_id = aws_wafregional_web_acl.foo.id
}
----


---

## QLDB ledger permissions mode is not set to STANDARD

**Prisma Cloud Policy ID:** b1c558e0-ec7d-4c9f-8705-b1f3ec5e8ad0

**Checkov ID:** CKV_AWS_170

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon Quantum Ledger Database (Amazon QLDB) is a fully managed ledger database for cryptographically verifiable transaction logging.
You can use the QLDB API or the AWS Command Line Interface (AWS CLI) to create, update, and delete ledgers in Amazon QLDB.
You can also list all the ledgers in your account, or get information about a specific ledger.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_qldb_ledger
* *Arguments:*  permissions_mode


[source,go]
----
resource "aws_qldb_ledger" "standard" {
  ...
+ permissions_mode = "STANDARD"
}
----


*CloudFormation* 


* *Resource:* AWS::QLDB::Ledger
* *Arguments:*  Properties.PermissionsMode


[source,yaml]
----
Resources:
  Default:
    Type: "AWS::QLDB::Ledger"
    Properties:
      ...
+     PermissionsMode: "STANDARD"
----


---

## AWS RDS cluster not configured with IAM authentication

**Prisma Cloud Policy ID:** 252430b3-1996-496c-9257-ad054cd24a5f

**Checkov ID:** CKV_AWS_162

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies RDS clusters that are not configured with IAM authentication. If you enable IAM authentication you don't need to store user credentials in the database, because authentication is managed externally using IAM. IAM database authentication provides the network traffic to and from database clusters is encrypted using Secure Sockets Layer (SSL), Centrally manage access to your database resources and Profile credentials instead of a password, for greater security.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_rds_cluster
* *Arguments:* iam_database_authentication_enabled


[source,go]
----
resource "aws_rds_cluster" "enabled" {
    ...
+ iam_database_authentication_enabled = true
}
----


*CloudFormation* 


* *Resource:* AWS::RDS::DBCluster
* *Arguments:* Properties.EnableIAMDatabaseAuthentication


[source,yaml]
----
Resources:
  Enabled:
    Type: 'AWS::RDS::DBCluster'
    Properties:
      ...
+     EnableIAMDatabaseAuthentication: true
----


---

## RDS database does not have IAM authentication enabled

**Prisma Cloud Policy ID:** 174e5082-331c-4cb7-9643-0d53e96a485f

**Checkov ID:** CKV_AWS_161

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

IAM authentication uses AWS Identity and Access Management (IAM) to authenticate users and applications that connect to your RDS database.
This can be more secure than traditional password-based authentication, as it allows you to use IAM policies and multi-factor authentication to control access to your database.

### Fix - Buildtime


*Terraform* 


* *Resource:* "aws_db_instance
* *Arguments:* iam_database_authentication_enabled


[source,go]
----
resource "aws_db_instance" "test" {
    ...
+ iam_database_authentication_enabled = true
}
----


*CloudFormation* 


* *Resource:* "AWS::RDS::DBInstance
* *Arguments:* Properties.EnableIAMDatabaseAuthentication


[source,yaml]
----
Resources:
  DB:
    Type: 'AWS::RDS::DBInstance'
    Properties:
      Engine: 'mysql' # or 'postgres'
      ...
+     EnableIAMDatabaseAuthentication: true
----


---

## Redshift is deployed outside of a VPC

**Prisma Cloud Policy ID:** 9a75182d-ed78-4827-b94d-bdb8af35b5b7

**Checkov ID:** CKV_AWS_154

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

A VPC is a virtual network in the AWS cloud that is isolated from other virtual networks.
When you deploy Redshift in a VPC, you can control the inbound and outbound network traffic to and from your Redshift cluster using security groups and network access control lists (NACLs).
This can help to improve the security of your Redshift cluster and protect it from unauthorized access or attacks.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_redshift_cluster
* *Arguments:* cluster_subnet_group_name


[source,go]
----
resource "aws_redshift_cluster" "pass" {
    ...
+ cluster_subnet_group_name="subnet-ebd9cead"
}
----


*CloudFormation* 


* *Resource:* AWS::Redshift::Cluster
* *Arguments:* Properties.ClusterSubnetGroupName


[source,yaml]
----
Type: "AWS::Redshift::Cluster"
  Properties:
    ...
+   ClusterSubnetGroupName: "subnet-ebd9cead"
----


---

## AWS Redshift does not have require_ssl configured

**Prisma Cloud Policy ID:** 7446ad28-8502-4d71-b334-18cef8d85a2b

**Checkov ID:** CKV_AWS_105

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies Redshift databases in which data connection to and from is occurring on an insecure channel.
SSL connections ensures the security of the data in transit.

////

### Fix - Runtime


AWS Console



. Login to the AWS and navigate to the `Amazon Redshift` service.

. Expand the identified `Redshift` cluster and make a note of the `Cluster Parameter Group`

. In the navigation panel, click on the `Parameter group`.

. Select the identified `Parameter Group` and click on `Edit Parameters`.

. Review the require_ssl flag.
+
Update the parameter `require_ssl` to true and save it.
+
NOTE: If the current parameter group is a Default parameter group, it cannot be edited.
+
You will need to create a new parameter group and point it to an affected cluster.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_redshift_parameter_group
* *Arguments:*  parameter.require_ssl


[source,go]
----
resource "aws_redshift_parameter_group" "pass" {
    ...
  parameter {
    name  = "require_ssl"
    value = "true"
  }
}
----


*CloudFormation* 


* *Resource:* AWS::Redshift::ClusterParameterGroup
* *Arguments:*  Properties.Parameters


[source,yaml]
----
Type: AWS::Redshift::ClusterParameterGroup
    Properties:
      ...
      Parameters:
+       - ParameterName: "require_ssl"
+         ParameterValue: "true"
----


---

## Route53 A Record does not have Attached Resource

**Prisma Cloud Policy ID:** 2e6640bf-ffdd-4a1a-a6ae-6eb24740cf3d

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This check ensures that Route53 A records point to resources part of your Account rather than just random IP addresses.
On the platform this check additionally compares IP's against provisioned EIP.
In Checkov the graph correlates the A record against know AWS resources from EIP to Global Accelerator.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_route53_record


[source,go]
----
resource "aws_route53_record" "pass" {
  zone_id = data.aws_route53_zone.primary.zone_id
  name    = "dns.freebeer.site"
  type    = "A"
  ttl     = "300"
  records = [aws_eip.fixed.public_ip]
}
----


---

## AWS S3 buckets are accessible to any authenticated user

**Prisma Cloud Policy ID:** e8af29c5-eec9-433d-a46b-690c1a286e9b

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies S3 buckets accessible to any authenticated AWS users.
Amazon S3 allows customer to store and retrieve any type of content from anywhere in the web.
Often, customers have legitimate reasons to expose the S3 bucket to public, for example to host website content.
However, these buckets often contain highly sensitive enterprise data which if left accessible to anyone with valid AWS credentials, may result in sensitive data leaks.

### Fix - Buidtime


*Terraform* 




[source,yaml]
----
resource "aws_s3_bucket_acl" "fail_1" {
  bucket = "name"
  access_control_policy {
    grant {
      grantee {
        id   = "52b113e7a2f25102679df27bb0ae12b3f85be6"
        type = "CanonicalUser"
      }
      permission = "READ"
    }
    grant {
      grantee {
        type = "Group"
-       uri  = "http://acs.amazonaws.com/groups/global/AuthenticatedUsers"
      }
      permission = "READ_ACP"
    }
    owner {
      id = data.aws_canonical_user_id.current.id
    }
  }
}
----


---

## Session Manager data is not encrypted in transit

**Prisma Cloud Policy ID:** 8656de0e-831d-4bf3-8d08-d6a79330fd3a

**Checkov ID:** CKV_AWS_112

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies AWS RDS DB (Relational Database Service Database) cluster snapshots which are not encrypted.
It is highly recommended to implement encryption at rest when you are working with production data that have sensitive information, to protect from unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ssm_document
* *Arguments:*  kmsKeyId


[source,go]
----
resource "aws_ssm_document" "enabled" {
  name          = "SSM-SessionManagerRunShell"
  document_type = "Session"

  content = <<DOC
  {
        ...
    "inputs": {
      ...
      "s3EncryptionEnabled": true,
   +  "kmsKeyId": "${var.kms_key_id}",
      "runAsEnabled": false,    
            ...
      }
    }
  }
DOC
}
----


---

## Deletion protection disabled for load balancer

**Prisma Cloud Policy ID:** 9be5d82a-e667-49a5-bb21-c36ebec22f66

**Checkov ID:** CKV_AWS_113

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Encrypting your session Manager logs helps protect your data from unauthorized access or tampering.
That way, you can ensure that only authorized users can access and modify the contents of your logs.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ssm_document
* *Arguments:* cloudWatchStreamingEnabled


[source,go]
----
resource "aws_ssm_document" "s3_enabled_encrypted" {
  name          = "SSM-SessionManagerRunShell"
  document_type = "Session"

  content = <<DOC
  {
    "schemaVersion": "1.0",
    "description": "Document to hold regional settings for Session Manager",
    "sessionType": "Standard_Stream",
    "inputs": {
      "s3BucketName": "example",
      "s3KeyPrefix": "",
      "s3EncryptionEnabled": true,
      "cloudWatchLogGroupName": "",
      "cloudWatchEncryptionEnabled": true,
      "idleSessionTimeout": "20",
      "cloudWatchStreamingEnabled": true,
      "kmsKeyId": "",
      "runAsEnabled": false,
      "runAsDefaultUser": "",
      "shellProfile": {
        "windows": "",
        "linux": ""
      }
    }
  }
DOC
}
----


---

## SNS topic policy is public and access is not restricted to specific services or principals

**Prisma Cloud Policy ID:** a8a9de0c-8ca3-43e1-bb3c-2e4fd6fe94f0

**Checkov ID:** CKV_AWS_169

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is generally a best practice to restrict access to Amazon SNS topics to only the specific services or principals that require access.
This can help to reduce the risk of unauthorized access to the data stored in your topics and protect against potential data breaches.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_sns_topic_policy
* *Arguments:*  Statement


[source,go]
----
resource "aws_sns_topic_policy" "sns_tp1" {
    ...
  policy = <<POLICY
{
    "Version":"2012-10-17",
    "Statement":[
       {
          "Principal": "*",
    +     "Effect": "Deny",
          "Action": [
            "SNS:Subscribe",
            "SNS:SetTopicAttributes",
            "SNS:RemovePermission",
            "SNS:Receive",
            "SNS:Publish",
            "SNS:ListSubscriptionsByTopic",
            "SNS:GetTopicAttributes",
            "SNS:DeleteTopic",
            "SNS:AddPermission",
          ],
          "Resource": "${aws_sns_topic.test.arn}"
       }
    ]
}
POLICY
}
----


---

## SQS queue policy is public and access is not restricted to specific services or principals

**Prisma Cloud Policy ID:** 76a99d50-ac1d-4623-b6f1-16b68d4ca8c7

**Checkov ID:** CKV_AWS_168

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is generally a best practice to restrict access to Amazon Simple Queue Service (SQS) queues to only the specific services or principals that require access.
This can help to reduce the risk of unauthorized access to the data stored in your queues and protect against potential data breaches.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_sqs_queue_policy
* *Arguments:*  Statement


[source,text]
----
resource "aws_sqs_queue_policy" "test" {
  ... 
  policy = <<POLICY
{
    "Version":"2012-10-17",
    "Statement":[
       {
          "Principal": "*",
+         "Effect": "Deny",
          "Action": "sqs:SendMessage",
          "Resource": "${aws_sqs_queue_policy.q.arn}"
       }
    ]
}
POLICY
}
----


---

## ALB does not drop HTTP headers

**Prisma Cloud Policy ID:** 5dd236e7-f0da-4a06-825d-7691cdbf10be

**Checkov ID:** CKV_AWS_131

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy ensures that Application Load Balancers (ALBs) are configured to drop HTTP headers that do not conform to RFC specifications. This improves security by preventing header injection attacks and other potential misuse of faulty headers.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_alb
* *Arguments:* drop_invalid_header_fields


[source,go]
----
resource "aws_alb" "test_success" {
    name               = "test-lb-tf"
    internal           = false
                    load_balancer_type = "network"
                    subnets            = aws_subnet.public.*.id
 +                  drop_invalid_header_fields = true
}
----

*CloudFormation*

To mitigate this issue, ensure the `LoadBalancerAttributes` parameter in the `AWS::ElasticLoadBalancingV2::LoadBalancer` resource includes the attribute `routing.http.drop_invalid_header_fields.enabled` set to `true`.

Example:

[source,json]
----
{
  "Resources": {
    "MyLoadBalancer": {
      "Type": "AWS::ElasticLoadBalancingV2::LoadBalancer",
      "Properties": {
        ...
        "Type": "application",
        "LoadBalancerAttributes": [
          {
            "Key": "routing.http.drop_invalid_header_fields.enabled",
            "Value": "true"
          }
        ]
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyLoadBalancer:
    Type: AWS::ElasticLoadBalancingV2::LoadBalancer
    Properties:
      ...
      Type: application
      LoadBalancerAttributes:
        - Key: routing.http.drop_invalid_header_fields.enabled
          Value: "true"
----


---

## ALB does not redirect HTTP requests into HTTPS ones

**Prisma Cloud Policy ID:** b7139473-a345-43f5-be2d-6d21681b359b

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Ensure that the behaviour of the Load balancer is redirect any traffic from the encrypted endpoint rather than handling on http or failing to respond.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_lb, aws_lb_listener
* *Arguments:* _redirect_ of  aws_lb_listener


[source,go]
----
{
 "
resource "aws_lb" "lb_good" {
}



resource "aws_lb_listener" "listener_good" {
  load_balancer_arn = aws_lb.lb_good.arn
  port              = "80"
  protocol          = "HTTP"

  default_action {
    type = "redirect"

    redirect {
      port        = "443"
      protocol    = "HTTPS"
      status_code = "HTTP_301"
    }


  }

}

",
}
----


---

## Not all EIP addresses allocated to a VPC are attached to EC2 instances

**Prisma Cloud Policy ID:** ac9f9609-d368-408a-93ba-1da69fe36380

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Ensure that an Elastic IP (EIP) is allocated for each NAT gateway that you want to deploy within your AWS account.
An EIP address is a static, public IP address designed for dynamic cloud computing.
You can associate an AWS EIP address with any EC2 instance, VPC ENI or NAT gateway.
A Network Address Translation (NAT) gateway is a device that helps enabling EC2 instances in a private subnet to connect to the Internet and prevent the Internet from initiating a connection with those instances.
With Elastic IPs, you can mask the failure of an EC2 instance by rapidly remapping the address to another instance launched in your VPC

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_eip, aws_instance
* *Arguments:* _instance_ and _vpc_ of aws_eip


[source,go]
----
{
 "resource "aws_eip" "ok_eip" {
  instance = aws_instance.ec2.id
  vpc      = true
}


resource "aws_instance" "ec2" {
  ami               = "ami-21f78e11"
  availability_zone = "us-west-2a"
  instance_type     = "t2.micro"

  tags = {
    Name = "HelloWorld"
  }

}
",
}
----


---

## Not all IAM users are members of at least one IAM group

**Prisma Cloud Policy ID:** 44069bb1-0884-4cee-887f-40732c4e7b4e

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is generally a best practice to assign all IAM users to at least one IAM group.
This can help to ensure that each user has the necessary permissions to perform their tasks and responsibilities.
By assigning users to groups, you can more easily manage the permissions for those users.
For example, if you need to change the permissions for a group of users, you can simply update the group's policy rather than updating the policies for each individual user.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_iam_group_membership, aws_iam_group, aws_iam_user
* *Arguments:* _users *and *group_ of aws_iam_group_membership


[source,go]
----
{
 "resource "aws_iam_group_membership" "ok_group" {
  name = "tf-testing-group-membership"

  users = [
    aws_iam_user.user_good.name,
  ]

  group = aws_iam_group.group.name
}


resource "aws_iam_group" "group" {
  name = "test-group"
}


resource "aws_iam_user" "user_good" {
  name = "test-user"
}

",
}
----


---

## AWS Network ACL is not in use

**Prisma Cloud Policy ID:** 8eaf1a60-fe3f-4931-a8d4-fa8e84982f94

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Network Access Control Lists (NACLs) are used to allow or deny traffic to and from subnets in a Virtual Private Cloud (VPC) in Amazon Web Services (AWS).
It's important to ensure that all NACLs are attached to subnets because this allows you to set specific rules for controlling inbound and outbound traffic for those subnets.
This can help to improve the security and connectivity of your VPC by allowing you to specify which traffic is allowed to enter or leave your subnets.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_vpc,  aws_network_acl, aws_subne
* *Arguments:* s__ubnet_ids__ of  aws_network_acl


[source,go]
----
{
 "
resource "aws_vpc" "ok_vpc" {
  cidr_block = "10.0.0.0/16"
}


resource "aws_subnet" "main" {
  vpc_id     = aws_vpc.ok_vpc.id
  cidr_block = "10.0.1.0/24"
}


resource "aws_subnet" "main" {
  cidr_block = "10.0.1.0/24"
}


resource "aws_network_acl" "acl_ok" {
  vpc_id = aws_vpc.ok_vpc.id
  subnet_ids = [aws_subnet.main.id]
}

",
}
----


---

## AWS ElastiCache Redis cluster is not configured with automatic backup

**Prisma Cloud Policy ID:** 903c9178-b240-45a1-ae2c-59f998b44918

**Checkov ID:** CKV_AWS_134

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon ElastiCache clusters running Redis can back up their data.
Using automated backup, you can restore a cluster or seed a new cluster.
The backup consists of the cluster's metadata, along with all of the data in the cluster.
You can enable or disable automatic backups on an existing Redis cluster or replication group by modifying it using the ElastiCache console, the AWS CLI, or the ElastiCache API.
For any Redis cluster, you can enable automatic backups.
When automatic backups are enabled, ElastiCache creates a backup of the cluster on a daily basis.
There is no impact on the cluster and the change is immediate.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_elasticache_cluster
* *Arguments:* snapshot_retention_limit


[source,go]
----
resource "aws_elasticache_cluster" "example" {
  ...
+ snapshot_retention_limit = 5
}
----


---

## Amazon EMR clusters' security groups are open to the world

**Prisma Cloud Policy ID:** c1298129-c701-4548-8395-34043b3e0be5

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is generally a good security practice to ensure that the security groups for your Amazon EMR clusters are not open to the world, as this means that the clusters are only accessible from within your private network or from certain approved IP addresses or security groups.
This can help to protect your EMR clusters from unauthorized access, as external parties will not be able to connect to them over the internet.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_emr_cluster and aws_security_group
* *Arguments:* ingress of aws_security_group


[source,go]
----
resource "aws_emr_cluster" "cluster_ok" {
  name          = "emr-test-arn"
  release_label = "emr-4.6.0"
  applications  = ["Spark"]

  ec2_attributes {
    emr_managed_master_security_group = aws_security_group.block_access_ok.id
    emr_managed_slave_security_group  = aws_security_group.block_access_ok.id
    instance_profile                  = "connected_to_aws_iam_instance_profile"
  }
}

resource "aws_security_group" "block_access_ok" {
  name        = "block_access"
  description = "Block all traffic"

  ingress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["10.0.0.0/16"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["10.0.0.0/16"]
  }
}
----


---

## AWS Redshift cluster is publicly accessible

**Prisma Cloud Policy ID:** f7e5da40-e30e-43d2-81d3-a5f59aa38b21

**Checkov ID:** CKV_AWS_87

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

We recommend you ensure your Amazon Redshift Clusters are not publicly accessible.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_redshift_cluster
* *Arguments:* publicly_accessible


[source,go]
----
resource "aws_redshift_cluster" "default" {
  cluster_identifier = "tf-redshift-cluster"
  database_name      = "mydb"
  master_username    = "foo"
  master_password    = "Mustbe8characters"
  node_type          = "dc1.large"
  cluster_type       = "single-node"
+ publicly_accessible= "false"
}
----


---

## IAM authentication for Amazon RDS clusters is disabled

**Prisma Cloud Policy ID:** a006d466-0222-4e8a-bc42-7aba9e77a1c7

**Checkov ID:** CKV_AWS_128

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

TBA.
Identity and Access Management (IAM)

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_rds_cluster
* *Arguments:* iam_database_authentication_enabled


[source,go]
----
resource "aws_rds_cluster" "default" {
  cluster_identifier      = "aurora-cluster-demo"
    ...
+  iam_database_authentication_enabled = true
}
----


---

## Athena Workgroup is not encrypted

**Prisma Cloud Policy ID:** c3e76d91-fea7-4744-8766-9f239e3934fd

**Checkov ID:** CKV_AWS_159

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Athena workgroups support full server-side encryption for all data at rest which should be enabled.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_athena_workgroup
* *Arguments:*  result_configuration.encryption_configuration


[source,go]
----
resource "aws_athena_workgroup" "test" {
    ...
+ configuration {
        ...
+   result_configuration {
+     output_location = "s3://mys3bucket"
+     encryption_configuration {
+       encryption_option = "SSE_KMS"
+       kms_key_arn       = "mykmsarn"
      }
    }
  }
}
----


---

## Auto scaling groups associated with a load balancer do not use elastic load balancing health checks

**Prisma Cloud Policy ID:** d26288c2-7208-4871-9109-fde0c6bae041

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

To maintain the availability of the compute resources in the event of a failure and provide an evenly distributed application load ,ensure that your Amazon Auto Scaling Groups (ASGs) have associated Elastic Load Balancers in order.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_autoscaling_group, aws_autoscaling_attachment, aws_elb
* *Arguments:* _autoscaling_group_name_ and _elb_ of aws_autoscaling_attachment


[source,go]
----
{
 "resource "aws_autoscaling_group" "autoscalling_ok" {
  max_size                  = 5
  min_size                  = 2
  health_check_grace_period = 300
  health_check_type         = "ELB"
  desired_capacity          = 4
  force_delete              = true

  lifecycle {
    ignore_changes = [load_balancers, target_group_arns]
  }

}

resource "aws_autoscaling_attachment" "test_ok_attachment" {
  autoscaling_group_name = aws_autoscaling_group.autoscalling_ok.id
  elb                    = aws_elb.test_ok.id
}


resource "aws_elb" "test_ok" {
  name               = "foobar-terraform-elb"
  availability_zones = ["us-west-2a", "us-west-2b", "us-west-2c"]

  access_logs {
    bucket        = "foo"
    bucket_prefix = "bar"
    interval      = 60
  }


  listener {
    instance_port     = 8000
    instance_protocol = "http"
    lb_port           = 80
    lb_protocol       = "http"
  }


  listener {
    instance_port      = 8000
    instance_protocol  = "http"
    lb_port            = 443
    lb_protocol        = "https"
    ssl_certificate_id = "arn:aws:iam::123456789012:server-certificate/certName"
  }


  health_check {
    healthy_threshold   = 2
    unhealthy_threshold = 2
    timeout             = 3
    target              = "HTTP:8000/"
    interval            = 30
  }


  instances                   = [aws_instance.foo.id]
  cross_zone_load_balancing   = true
  idle_timeout                = 400
  connection_draining         = true
  connection_draining_timeout = 400

  tags = {
    Name = "foobar-terraform-elb"
  }

}

",
}
----


---

## AWS DynamoDB table Auto Scaling not enabled

**Prisma Cloud Policy ID:** 4de147de-8ba0-4aff-a387-30817d9504a3

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Checks if DynamoDB tables have autoscaling configuration.

NOTE: The tables with billing_mode = "PAY_PER_REQUEST" such configuration is embedded by default.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_appautoscaling_target, aws_appautoscaling_policy, aws_dynamodb_table


[source,go]
----
resource "aws_dynamodb_table" "pass" {
  name           = "user"
  hash_key       = "user-id"
  billing_mode   = "PROVISIONED"
  read_capacity  = 10
  write_capacity = 10
  attribute {
    name = "user-id"
    type = "S"
  }
}

resource "aws_appautoscaling_target" "pass" {
  resource_id        = "table/${aws_dynamodb_table.pass.name}"
  scalable_dimension = "dynamodb:table:ReadCapacityUnits"
  service_namespace  = "dynamodb"
  min_capacity       = 1
  max_capacity       = 15
}

resource "aws_appautoscaling_policy" "pass" {
  name               = "rcu-auto-scaling"
  service_namespace  = aws_appautoscaling_target.pass.service_namespace
  scalable_dimension = aws_appautoscaling_target.pass.scalable_dimension
  resource_id        = aws_appautoscaling_target.pass.resource_id
  policy_type        = "TargetTrackingScaling"

  target_tracking_scaling_policy_configuration {
    predefined_metric_specification {
      predefined_metric_type = "RDSReaderAverageCPUUtilization"
      predefined_metric_type = "DynamoDBReadCapacityUtilization"
    }
  }
}

// or:
    
resource "aws_dynamodb_table" "pass_on_demand" {
  name           = "user"
  hash_key       = "user-id"
  billing_mode   = "PAY_PER_REQUEST"

  attribute {
    name = "user-id"
    type = "S"
  }
}
----


---

## AWS Lambda function is not configured for a DLQ

**Prisma Cloud Policy ID:** 24881533-c12a-4af7-9e41-c1d8c5117a10

**Checkov ID:** CKV_AWS_116

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Setting up a DLQ offers the possibility to investigate errors or failed requests to the connected Lambda function.
As an alternative it is possible to configure an on-failure destination target, which forwards a failed event to a DLQ, SNS Topic, Lambda function or EventBridge.
It is always important to understand why your application/function failed and to ensure that no data was dropped or compromised.
Lambda functions are often used to process security related data like CloudTrail events and a failed delivery to a dependent system can result in an unnoticed security breach.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_lambda_function
* *Arguments:* dead_letter_config


[source,text]
----
resource "aws_lambda_function" "test_lambda" {
  ...   
+ dead_letter_config {
+   target_arn = "test"
+ }
}
----

*CloudFormation* 


* *Resource:* AWS::Lambda::Function
* *Arguments:* Properties.DeadLetterConfig


[source,yaml]
----
Type: AWS::Lambda::Function
Properties:
  ...
+ DeadLetterConfig:
+   TargetArn: "test"
----


---

## AWS Lambda function is not configured for function-level concurrent execution Limit

**Prisma Cloud Policy ID:** d1ad0d2f-9553-4b1a-a76c-16d9b5c5b721

**Checkov ID:** CKV_AWS_115

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

Adding concurrency to Lambda initializes that number of execution environments for multiple parallel requests at low latency.
However, this could spike costs and open the door for abuse.
Adding concurrency limits can prevent a rapid spike in usage and costs, while also increasing or lowering the default concurrency limit.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_lambda_function
* *Arguments:* reserved_concurrent_executions


[source,go]
----
resource "aws_lambda_function" "example" {
   ...
+  reserved_concurrent_executions = 100
}
----


*CloudFormation* 


* *Resource:* AWS::Lambda::Function, AWS::Serverless::Function
* *Arguments:* Properties/ReservedConcurrentExecutions

[source,text]
----
Type: AWS::Lambda::Function
Properties: 
  ...
  ReservedConcurrentExecutions: 100
  ...
----


---

## AWS Lambda Function is not assigned to access within VPC

**Prisma Cloud Policy ID:** 53e447a8-95dc-416b-8c11-c858c2828dd8

**Checkov ID:** CKV_AWS_117

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

By default, Lambda runs functions in a secure VPC with access to AWS services and the internet.
Lambda owns this VPC, which isn't connected to the account's default VPC.
Internet access from a private subnet requires Network Address Translation (NAT).
To give your function access to the internet, route outbound traffic to a NAT gateway in a public subnet.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_lambda_function
* *Arguments:* vpc_config.subnet_ids


For network connectivity to AWS resources in a VPC, specify a list of security groups and subnets in the VPC.
When you connect a function to a VPC, it can only access resources and the internet through that VPC.
`subnet_ids` - List of subnet IDs associated with the Lambda function.

NOTE: If both subnet_ids and security_group_ids are empty then vpc_config is considered to be empty or unset.


[source,go]
----
resource "aws_lambda_function" "test_lambda" {
  ...
  vpc_config {
    // Every subnet should be able to reach an EFS mount target in the same Availability Zone. 
    // Cross-AZ mounts are not permitted.
+   subnet_ids         = [aws_subnet.subnet_for_lambda.id]
    security_group_ids = [aws_security_group.sg_for_lambda.id]
  }
}
----


*CloudFormation*

To fix this issue, you should ensure that your AWS Lambda function configuration includes the `VpcConfig` property. Below is an example of how to set this property in a CloudFormation configuration:

Example:

[source,json]
----
{
  "Resources": {
    "ExampleLambdaFunction": {
      "Type": "AWS::Lambda::Function",
      "Properties": {
        "Handler": "index.handler",
        "Role": "arn:aws:iam::123456789012:role/lambda-role",
        "Code": {
          "S3Bucket": "my-bucket",
          "S3Key": "my-function.zip"
        },
        "VpcConfig": {
          "SubnetIds": [
            "subnet-0bb1c79de3EXAMPLE"
          ],
          "SecurityGroupIds": [
            "sg-085912345678492fb"
          ]
        }
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  ExampleLambdaFunction:
    Type: AWS::Lambda::Function
    Properties:
      Handler: "index.handler"
      Role: "arn:aws:iam::123456789012:role/lambda-role"
      Code:
        S3Bucket: "my-bucket"
        S3Key: "my-function.zip"
      VpcConfig:
        SubnetIds:
          - "subnet-0bb1c79de3EXAMPLE"
        SecurityGroupIds:
          - "sg-085912345678492fb"
----

---

## AWS CloudFormation stack configured without SNS topic

**Prisma Cloud Policy ID:** 8251bd2d-4338-45e0-b0c0-e0ce6a92652a

**Checkov ID:** CKV_AWS_124

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling event notifications for your AWS CloudFormation stacks can help you to monitor and track changes to your stacks.
When event notifications are enabled, CloudFormation will send a message to an Amazon Simple Notification Service (SNS) topic each time a stack event occurs.
By doing so, you will improve your visibility and automation processes (if desired).

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_cloudformation_stack
* *Arguments:* notification_arns


[source,go]
----
resource "aws_cloudformation_stack" "default" {
    name = "networking-stack"
    ...
 +  notification_arns = ["arn1", "arn2"]
  }
----


---

## AWS CloudWatch Log groups encrypted using default encryption key instead of KMS CMK

**Prisma Cloud Policy ID:** 4992e44c-587f-4549-916c-af956bc7a870

**Checkov ID:** CKV_AWS_158

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Log group data requires mandatory encryption settings in CloudWatch Logs.
Developers can optionally use AWS Key Management Service for this encryption.

This approach has several limitations:

* If you revoke CloudWatch Logs access to an associated CMK or delete an associated CMK, your encrypted data in CloudWatch Logs can no longer be retrieved.
* You cannot associate a CMK with a log group using the CloudWatch console.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_cloudwatch_log_group
* *Arguments:*  kms_key_id

NOTE: Resource's ARN should be used.


[source,go]
----
resource "aws_cloudwatch_log_group" "pass" {
  ...
+ kms_key_id        = "someKey"
}
----


*CloudFormation* 


* *Resource:* AWS::Logs::LogGroup
* *Arguments:*  Properties.KmsKeyId


[source,yaml]
----
Type: AWS::Logs::LogGroup
    Properties: 
      ...
+     KmsKeyId: "someKey"
----


---

## CodeBuild projects are not encrypted

**Prisma Cloud Policy ID:** f3ea3f78-f069-4d78-8c9d-8ca502f0b43b

**Checkov ID:** CKV_AWS_147

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Encrypting your CodeBuild projects helps protect your data from unauthorized access or tampering.
That way, you can ensure that only authorized users can access and modify the contents of your projects.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_codebuild_project
* *Arguments:*  encryption_key


[source,go]
----
resource "aws_codebuild_project" "example" {
  ...
+ encryption_key = "AWS_Key_Management_Service_example"
}
----


---

## AWS EC2 instance detailed monitoring disabled

**Prisma Cloud Policy ID:** d1472058-15fb-461b-92ee-31a651cfe914

**Checkov ID:** CKV_AWS_126

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling detailed monitoring for Amazon Elastic Compute Cloud (EC2) instances can provide you with additional data and insights about the performance and utilization of your instances.
: Detailed monitoring can provide you with more data about the utilization of your instances, which can be helpful for capacity planning and optimization.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_instance
* *Arguments:* monitoring


[source,go]
----
resource "aws_instance" "test" {
+  monitoring = true   
 }
----


---

## AWS SageMaker notebook instance configured with direct internet access feature

**Prisma Cloud Policy ID:** 5c0ba8b1-9b88-486f-9fe1-a0eb9071a42b

**Checkov ID:** CKV_AWS_122

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

We recommend that Direct Internet Access is *enabled* for an Amazon SageMaker Notebook Instances.
TBA.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_sagemaker_notebook_instance
* *Arguments:* direct_internet_access


[source,go]
----
resource "aws_sagemaker_notebook_instance" "test" {
                  name          = "my-notebook-instance"
                  role_arn      = aws_iam_role.role.arn
                  instance_type = "ml.t2.medium"
+                 direct_internet_access = "Disabled"
                                  
                  tags = {
                    Name = "foo"
                  }
                }
----



---

## EBS does not have an AWS Backup backup plan

**Prisma Cloud Policy ID:** b0e87216-6fd3-4492-8597-fac85e60fc21

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Ensure that EBS are included in your backup plans for the AWS Backup.
AWS Backup is a fully managed backup service that helps you protect your data in the cloud by automatically backing up your data to a secure, durable storage location.
By creating a backup plan, you can ensure that your data is regularly backed up and can be recovered in the event of data loss or corruption.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_backup_selection, aws_ebs_volume
* *Arguments:* _resources_ and _plan_id_ of aws_backup_selection


[source,go]
----
{
 "resource "aws_ebs_volume" "ebs_good" {
  availability_zone = "us-west-2a"
  size              = 40

  tags = {
    Name = "HelloWorld"
  }

}


resource "aws_backup_selection" "backup_good" {
  iam_role_arn = "arn"
  name         = "tf_example_backup_selection"
  plan_id      = "123456"

  resources = [
    aws_ebs_volume.ebs_good.arn
  ]
}

",
}
----


---

## EC2 EBS is not optimized

**Prisma Cloud Policy ID:** 5bc05d46-76c6-4552-b3c4-41e1233bd2b9

**Checkov ID:** CKV_AWS_135

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,Ansible

### Description

Ensuring that EC2 instances are EBS-optimized will help to deliver enhanced performance for EBS workloads.
They provide dedicated throughput to Amazon Elastic Block Store (EBS) volumes, which can result in improved EBS performance.
Additionally, EBS-optimized instances use a separate network connection for EBS traffic, which can reduce network latency and improve the performance of EBS-intensive workloads.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_instance
* *Arguments:* ebs_optimized


[source,go]
----
resource "aws_instance" "foo" {
  ...
+ ebs_optimized = true
}
----

*Ansible*


[source,yaml]
----
- name: Example
  amazon.aws.ec2_instance:
    name: my_ec2_instance
    image_id: ami-123456
    instance_type: t2.micro
+    ebs_optimized: true
----

In this example, `ebs_optimized` is set to `true` that helps improve performance and latency.


---

## Unencrypted ECR repositories

**Prisma Cloud Policy ID:** 69480017-0ad0-4127-8b39-4bab0a463f84

**Checkov ID:** CKV_AWS_136

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Encrypting your ECR repositories helps protect your data from unauthorized access or tampering.
That way, you can ensure that only authorized users can access and modify the contents of your repositories.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ecr_repository
* *Arguments:* encryption_configuration.encryption_type


[source,go]
----
resource "aws_ecr_repository" "example" {
  ...
  name                 = "bar"
+ encryption_configuration {
+   encryption_type = "KMS"
+ }
}
----


*CloudFormation* 


* *Resource:* AWS::ECR::Repository
* *Arguments:* Properties.EncryptionConfiguration.EncryptionType


[source,yaml]
----
Resources:
  KMSEncryption:
    Type: AWS::ECR::Repository
    Properties: 
      ...
+     EncryptionConfiguration:
+       EncryptionType: "KMS"
        ...
----


---

## Amazon EFS does not have an AWS Backup backup plan

**Prisma Cloud Policy ID:** 9cd1290f-75fa-4b19-a1bd-d616d0753e54

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Ensure that Amazon Elastic File Systems (EFS) are included in your backup plans for the AWS Backup.
AWS Backup is a fully managed backup service that helps you protect your data in the cloud by automatically backing up your data to a secure, durable storage location.
By creating a backup plan, you can ensure that your data is regularly backed up and can be recovered in the event of data loss or corruption.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_backup_plan, aws_backup_selection, aws_efs_file_system
* *Arguments:*  _plan_id_ and _resources_ of aws_backup_selection


[source,text]
----
{
 "resource "aws_backup_plan" "example" {
  name = "tf_example_backup_plan"

  rule {
    rule_name         = "tf_example_backup_rule"
    target_vault_name = aws_backup_vault.test.name
    schedule          = "cron(0 12 * * ? *)"
  }


  advanced_backup_setting {
    backup_options = {
      WindowsVSS = "enabled"
    }

    resource_type = "EC2"
  }

}

resource "aws_backup_selection" "ok_backup" {
  iam_role_arn = aws_iam_role.example.arn
  name         = "tf_example_backup_selection"
  plan_id      = aws_backup_plan.example.id

  resources = [
    aws_db_instance.example.arn,
    aws_ebs_volume.example.arn,
    aws_efs_file_system.ok_efs.arn,
  ]
}


resource "aws_efs_file_system" "ok_efs" {
  creation_token = "my-product"

  tags = {
    Name = "MyProduct"
  }

}



",
}
----


---

## Elastic load balancers do not use SSL Certificates provided by AWS Certificate Manager

**Prisma Cloud Policy ID:** 684382d1-80a6-472f-950d-e5b00ebb7acc

**Checkov ID:** CKV_AWS_127

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

SSL helps protect your data from unauthorized access or tampering by encrypting the data that is streamed via your ELB By enabling SSL, you can help ensure that only authorized users with the correct keys can access and decrypt the data, and that the data is protected while in transit.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_elb
* *Arguments:* ssl_certificate_id


[source,go]
----
resource "aws_elb" "test" {
  ...
  listener {
    instance_port      = 8000
    instance_protocol  = "http"
    lb_port            = 443
    lb_protocol        = "https"
+   ssl_certificate_id = "arn:aws:iam::123456789012:server-certificate/certName"
  }           
}
----


---

## AWS Elasticsearch is not configured inside a VPC

**Prisma Cloud Policy ID:** 02325f3d-6c35-4818-aa69-c09b8fb6e981

**Checkov ID:** CKV_AWS_137

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

AWS Elasticsearch domains that reside within a VPC have an extra layer of security when compared to ES domains that use public endpoints.
Launching an Amazon ES cluster within an AWS VPC enables secure communication between the ES cluster (domain) and other AWS services without the need for an Internet Gateway, a NAT device or a VPN connection and all traffic remains secure within the AWS Cloud.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_elasticsearch_domain
* *Arguments:* vpc_options


[source,go]
----
resource "aws_elasticsearch_domain" "es" {
          domain_name           = var.domain
          elasticsearch_version = "6.3"
        
          cluster_config {
            instance_type = "m4.large.elasticsearch"
          }
        
+         vpc_options {
+           subnet_ids = [
+             data.aws_subnet_ids.selected.ids[0],
+             data.aws_subnet_ids.selected.ids[1],
+           ]
        
            security_group_ids = [aws_security_group.es.id]
          }
        
        }
----


---

## AWS Elastic Load Balancer (Classic) with cross-zone load balancing disabled

**Prisma Cloud Policy ID:** 551ee7ba-edb6-468e-a018-8774da9b1e85

**Checkov ID:** CKV_AWS_138

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Cross-zone load balancing reduces the need to maintain equivalent numbers of instances in each enabled Availability Zone, and improves your application's ability to handle the loss of one or more instances.
This would also guarantee better fault tolerance and more consistent traffic flow.
If one of the availability zones registered with the ELB fails (as result of network outage or power loss), the load balancer with the Cross-Zone Load Balancing activated would act as a traffic guard, stopping any request being sent to the unhealthy zone and routing it to the other zones.

### Fix - Buildtime


*Terraform* 


* *Resource:* xyz
* *Arguments:* xyz [this will be for composite checks and will indicate a specific resource]


[source,go]
----
resource "aws_elb" "test_success" {
              name               = "foobar-terraform-elb"
              availability_zones = ["us-west-2a", "us-west-2b", "us-west-2c"]
              access_logs {
                bucket        = "foo"
                bucket_prefix = "bar"
                interval      = 60
              }
              listener {
                instance_port     = 8000
                instance_protocol = "http"
                lb_port           = 80
                lb_protocol       = "http"
              }
              listener {
                instance_port      = 8000
                instance_protocol  = "http"
                lb_port            = 443
                lb_protocol        = "https"
                ssl_certificate_id = "arn:aws:iam::123456789012:server-certificate/certName"
              }
              health_check {
                healthy_threshold   = 2
                unhealthy_threshold = 2
                timeout             = 3
                target              = "HTTP:8000/"
                interval            = 30
              }
              instances                   = [aws_instance.foo.id]
              idle_timeout                = 400
              connection_draining         = true
              connection_draining_timeout = 400
            }
            """)
        resource_conf = hcl_res['resource'][0]['aws_elb']['test_success']
        scan_result = check.scan_resource_conf(conf=resource_conf)
        self.assertEqual(CheckResult.PASSED, scan_result)

    def test_success(self):
        hcl_res = hcl2.loads("""
            resource "aws_elb" "test_success" {
              name               = "foobar-terraform-elb"
              availability_zones = ["us-west-2a", "us-west-2b", "us-west-2c"]
              access_logs {
                bucket        = "foo"
                bucket_prefix = "bar"
                interval      = 60
              }
              listener {
                instance_port     = 8000
                instance_protocol = "http"
                lb_port           = 80
                lb_protocol       = "http"
              }
              listener {
                instance_port      = 8000
                instance_protocol  = "http"
                lb_port            = 443
                lb_protocol        = "https"
                ssl_certificate_id = "arn:aws:iam::123456789012:server-certificate/certName"
              }
              health_check {
                healthy_threshold   = 2
                unhealthy_threshold = 2
                timeout             = 3
                target              = "HTTP:8000/"
                interval            = 30
              }
              instances                   = [aws_instance.foo.id]
+             cross_zone_load_balancing   = true
              idle_timeout                = 400
              connection_draining         = true
              connection_draining_timeout = 400
            }
----


---

## AWS EMR cluster is not configured with Kerberos Authentication

**Prisma Cloud Policy ID:** 5e2afd31-8a97-489b-a3ea-0378a29ce76a

**Checkov ID:** CKV_AWS_114

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Ensuring that the Kerberos Realm is set can help to improve the security of your EMR clusters by allowing you to more effectively manage and control access to your clusters.
For example, you can use the Kerberos Realm to specify which users and groups are allowed to access your clusters, and which actions they are allowed to perform.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_emr_cluster
* *Arguments:* kerberos_attributes.realm


[source,go]
----
resource "aws_emr_cluster" "test" {
...
  kerberos_attributes {
    kdc_admin_password                = "somePassword"
+   realm                             = "EC2.INTERNAL"
    }
}resource "aws_emr_cluster" "test" {
...
  kerberos_attributes {
    kdc_admin_password                = "somePassword"
+   realm                             = "EC2.INTERNAL"
    }
}
----


---

## AWS Amazon RDS instances Enhanced Monitoring is disabled

**Prisma Cloud Policy ID:** c45e811c-c5e1-43c8-b63d-42e3fd034f68

**Checkov ID:** CKV_AWS_118

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,CloudFormation

### Description

This policy ensures that enhanced monitoring is enabled for Amazon RDS instances. Enhanced monitoring provides detailed metrics in real-time for the operating system that your DB instance runs on, which helps in identifying and diagnosing performance issues. This policy checks whether the `MonitoringInterval` property is set to a valid value for enabling enhanced monitoring.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_db_instance
* *Arguments:* monitoring_interval


[source,go]
----
resource "aws_db_instance" "default" {
  allocated_storage    = 10
  ...
+ monitoring_interval  = 5
  }
----


*CloudFormation*

To fix this issue, ensure that the `MonitoringInterval` property in the `AWS::RDS::DBInstance` resource is set to a valid value (1, 5, 10, 15, 30, or 60 seconds).

Example:

[source,yaml]
----
Resources:
  MyRDSInstance:
    Type: AWS::RDS::DBInstance
    Properties:
      DBInstanceIdentifier: example-instance
+      MonitoringInterval: 60
      ...
----


---

## AWS IAM group not in use

**Prisma Cloud Policy ID:** e26d4612-a17e-4990-bc50-b9a07ad361f0

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is generally a best practice to include at least one IAM user in each IAM group.
This can help to ensure that there is at least one user who has the permissions associated with the group, which can be useful if you need to delegate certain tasks or responsibilities.
Additionally, including at least one IAM user in each group can also make it easier to manage the permissions for those users.
For example, if you need to change the permissions associated with a group, you can simply update the group's policy rather than updating the policies for each individual user.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_iam_group_membership, aws_iam_group, aws_iam_user
* *Arguments:* _name_ and _users_ of aws_iam_group_membership


[source,go]
----
{
 "resource "aws_iam_group_membership" "ok_group" {
  name = "tf-testing-group-membership"

  users = [
    aws_iam_user.user_one.name,
    aws_iam_user.user_two.name,
  ]

  group = aws_iam_group.group.name
}


resource "aws_iam_group" "group" {
  name = "test-group"
}


resource "aws_iam_user" "user_one" {
  name = "test-user"
}


resource "aws_iam_user" "user_two" {
  name = "test-user-two"
}

",
}
----
----


---

## AWS Elastic Load Balancer v2 (ELBv2) with cross-zone load balancing disabled

**Prisma Cloud Policy ID:** 33a49bf7-61f7-40c5-b604-ecd46dfb4094

**Checkov ID:** CKV_AWS_152

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Cross-zone load balancing is a feature that distributes incoming traffic evenly across the healthy targets in all enabled availability zones.
This can help to ensure that your application is able to handle more traffic and reduce the risk of any single availability zone becoming overloaded and might be impact Load balancer's performance

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_lb
* *Arguments:* enable_cross_zone_load_balancing


[source,go]
----
resource "aws_secretsmanager_secret" "example" {
              name = "example"
 +            kms_key_id = "arn:kuku:kisi"
            }
----


---

## Not only encrypted EBS volumes are attached to EC2 instances

**Prisma Cloud Policy ID:** 30b1e36c-7860-41e6-b390-773e2163b76a

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Encrypting your AWS EBS volumes helps protect your data from unauthorized access or tampering.
That way, you can ensure that only authorized users can access and modify the contents of your volumes.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_volume_attachment, aws_instance, aws_ebs_volume
* *Arguments:* _volume_id_ and _instance_id_ of aws_volume_attachment


[source,go]
----
{
 "resource "aws_instance" "web" {
  ami               = "ami-21f78e11"
  availability_zone = "us-west-2a"
  instance_type     = "t2.micro"

  tags = {
    Name = "HelloWorld"
  }

}

resource "aws_volume_attachment" "ok_attachment1" {
  device_name = "/dev/sdh3"
  volume_id   = aws_ebs_volume.ok_ebs2.id
  instance_id = aws_instance.web.id
}



resource "aws_ebs_volume" "ok_ebs2" {
  availability_zone = ""
  encrypted = true
}



",
}
----


---

## AWS RDS cluster delete protection is disabled

**Prisma Cloud Policy ID:** e058fabb-cc5c-4c19-88ed-b5d599044a92

**Checkov ID:** CKV_AWS_139

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling deletion protection on Amazon Relational Database Service (RDS) clusters and instances can help to prevent accidental deletion.
When deletion protection is enabled, you cannot delete the RDS cluster or instance using the AWS Management Console, the AWS CLI, or the RDS API.
This can be helpful if you want to ensure that your RDS resources are not deleted accidentally, either by yourself or by someone else with access to your AWS account.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_rds_cluster
* *Arguments:* deletion_protection


[source,go]
----
resource "aws_rds_cluster" "default" {
  ...
+ deletion_protection = true
}
----


---

## RDS clusters do not have an AWS Backup backup plan

**Prisma Cloud Policy ID:** 1af5bc6e-3104-46c0-8dae-8a29874cdbad

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Ensure that RDS clusters are included in your backup plans for the AWS Backup.
AWS Backup is a fully managed backup service that helps you protect your data in the cloud by automatically backing up your data to a secure, durable storage location.
By creating a backup plan, you can ensure that your data is regularly backed up and can be recovered in the event of data loss or corruption.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_rds_cluster, aws_backup_plan, aws_backup_selection
* *Arguments:* _plan_id_ and _resources_


[source,text]
----
{
 "resource "aws_rds_cluster" "rds_cluster_good" {
  cluster_identifier      = "aurora-cluster-demo"
  engine                  = "aurora-mysql"
  engine_version          = "5.7.mysql_aurora.2.03.2"
  availability_zones      = ["us-west-2a", "us-west-2b", "us-west-2c"]
  database_name           = "mydb"
  master_username         = "foo"
  master_password         = "bar"
}



resource "aws_backup_plan" "example" {
  name = "tf_example_backup_plan"

  rule {
    rule_name         = "tf_example_backup_rule"
    target_vault_name = "vault-name"
    schedule          = "cron(0 12 * * ? *)"
  }

}

resource "aws_backup_selection" "backup_good" {
  iam_role_arn = "arn:partition:service:region:account-id:resource-id"
  name         = "tf_example_backup_selection"
  plan_id      = aws_backup_plan.example.id

  resources = [
    aws_rds_cluster.rds_cluster_good.arn
  ]
}


",
}
----


---

## AWS RDS DB snapshot is not encrypted

**Prisma Cloud Policy ID:** 74a52c45-75ae-404f-abf5-84b5cbd3d22f

**Checkov ID:** CKV_AWS_146

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Encrypting your RDS database cluster snapshots helps protect your data from unauthorized access or tampering.
That way, you can ensure that only authorized users can access and modify the contents of your cluster snapshots.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:*  aws_db_cluster_snapshot
* *Arguments:*  storage_encrypted


[source,go]
----
resource "aws_db_cluster_snapshot" "example" {
    ...
+ storage_encrypted = true
}
----


---

## Unencrypted RDS global clusters

**Prisma Cloud Policy ID:** 199f54d8-6099-4f68-ad1b-895587bbc991

**Checkov ID:** CKV_AWS_140

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Encrypting your RDS global clusters helps protect your data from unauthorized access or tampering.
That way, you can ensure that only authorized users can access and modify the contents of your repositories.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_rds_global_cluster
* *Arguments:* storage_encrypted


[source,go]
----
resource "aws_rds_global_cluster" "example" {
  ...
+ storage_encrypted         = true
}
----


---

## AWS RDS instance without Automatic Backup setting

**Prisma Cloud Policy ID:** 3a6797a0-2420-4b27-b06b-9eec275c233f

**Checkov ID:** CKV_AWS_133

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This check examines the attribute *backup_retention_period* this should have a value 1-35, and checks if its set to 0 which would disable the backup.
_This check is currently under review and maybe suppressed in future releases._

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_rds_cluster
* *Arguments:* backup_retention_period


[source,go]
----
resource "aws_rds_cluster" "test" {
  ...
+ backup_retention_period = 35
}
----


---

## AWS Redshift Cluster not encrypted using Customer Managed Key

**Prisma Cloud Policy ID:** dae05966-c2ac-480f-9ef5-50e91fd57782

**Checkov ID:** CKV_AWS_142

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Encrypting your data and resources with KMS helps protect your data from unauthorized access or tampering.
By encrypting your data, you can ensure that only authorized users can access and decrypt the data, and that the data is protected while in storage or in transit.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_redshift_cluster
* *Arguments:* kms_key_id


[source,go]
----
resource "aws_redshift_cluster" "test" {
  ...
+ kms_key_id         = "someKey"
}
----


---

## Redshift clusters version upgrade is not default

**Prisma Cloud Policy ID:** 9b884a63-1d3b-4756-9609-c346f1723086

**Checkov ID:** CKV_AWS_141

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

With Allow Version Upgrade feature enabled, the Amazon Redshift engine upgrades (also known as major version upgrades) will occur automatically so the data warehouse service engine can get the newest features, bug fixes or the latest security patches released.

////

### Fix - Runtime


CLI Command



. Run modify-cluster command (OSX/Linux/UNIX) using the name of the cluster that you want to update as identifier (see Audit section part II, step no.
+
2) to enable AWS Redshift engine version upgrades for the selected cluster:
+

[source,shell]
----
{
 "aws redshift modify-cluster
--region us-east-1
--cluster-identifier cc-cluster
--allow-version-upgrade",
}
----

. If successful, the command output should return the Redshift cluster new configuration metadata:
+

[source,shell]
----
{
 "{
    "Cluster": {
        "PubliclyAccessible": true,
        "NumberOfNodes": 1,
        "PendingModifiedValues": {},
        "VpcId": "vpc-2eb53422",
        "ClusterVersion": "1.0",
        "AutomatedSnapshotRetentionPeriod": 1,
        "ClusterParameterGroups": [   ...
        "AllowVersionUpgrade": true,
   ...
        "ClusterSubnetGroupName": "default",
        "ClusterSecurityGroups": [],
        "ClusterIdentifier": "cc-cluster",
        "AvailabilityZone": "us-east-1a",
        "NodeType": "ds1.xlarge",
        "ClusterStatus": "available"
    }

}",
       
}
----

. Repeat step no.
+
1 and 2 for other Redshift clusters with engine version upgrades disabled, available in the current region.

. Change the AWS region by updating the --region command parameter value and repeat steps no.
+
1 - 3 for other regions.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_redshift_cluster
* *Arguments:* allow_version_upgrade


[source,go]
----
resource "aws_redshift_cluster" "default" {
  ...
+ allow_version_upgrade = true
}
----


---

## Respective logs of Amazon RDS are disabled

**Prisma Cloud Policy ID:** c184fbcc-8508-4965-8473-c8d6e99d428b

**Checkov ID:** CKV_AWS_129

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is generally a good security practice to ensure that the respective logs of your Amazon RDS instances are enabled, as this can help you to monitor and track activity on your RDS instances.
Logging can provide valuable information about the activity on your RDS instances, including details about connections, queries, and other types of events.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_db_instance
* *Arguments:* enabled_cloudwatch_logs_exports


[source,go]
----
resource "aws_db_instance" "mysql" {
  allocated_storage = 5
    ...
+ enabled_cloudwatch_logs_exports = ["general", "error", "slowquery"]
}
----


---

## S3 bucket cross-region replication disabled

**Prisma Cloud Policy ID:** f21609ce-3470-4bb9-af23-863afc05e60d

**Checkov ID:** CKV_AWS_144

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Cross-region replication enables automatic, asynchronous copying of objects across S3 buckets.
By default, replication supports copying new S3 objects after it is enabled. It also requires versioning for the buckets involved. It is also possible to use replication to copy existing objects and clone them to a different bucket, but in order to do so, you must contact AWS Support.

### Fix - Buildtime


*Terraform* 

* *Resource:* aws_s3_bucket, aws_s3_bucket_replication_configuration

[source,go]
----
resource "aws_s3_bucket" "east" {
  bucket = "tf-test-bucket-east-12345"
}

+ resource "aws_s3_bucket_versioning" "east" {
+   bucket = aws_s3_bucket.east.id
+   versioning_configuration {
+     status = "Enabled"
+   }
+ }

+ resource "aws_s3_bucket" "west" {
+   provider = aws.west
+   bucket   = "tf-test-bucket-west-12345"
+ }

+ resource "aws_s3_bucket_versioning" "west" {
+   provider = aws.west

+   bucket = aws_s3_bucket.west.id
+   versioning_configuration {
+     status = "Enabled"
+   }
+ }

+ resource "aws_s3_bucket_replication_configuration" "east_to_west" {
+   depends_on = [aws_s3_bucket_versioning.east]
+   role   = aws_iam_role.east_replication.arn
+   bucket = aws_s3_bucket.east.id
+ 
+   rule {
+     status = "Enabled"
+ 
+     destination {
+       bucket        = aws_s3_bucket.west.arn
+       storage_class = "STANDARD"
+     }
+   }
+ }
----


*Terraform AWS Pre-Version 4*


* *Resource:* aws_s3_bucket
* *Arguments:* replication_configuration


[source,go]
----
resource "aws_s3_bucket" "test" {
  ...
+  replication_configuration {
+    role = aws_iam_role.replication.arn
+    rules {
+      id     = "foobar"
+      prefix = "foo"
+      status = "Enabled"
+
+      destination {
+        bucket        = aws_s3_bucket.destination.arn
+        storage_class = "STANDARD"
+      }
+    }
+  }
}
----


---

## S3 bucket lock configuration disabled

**Prisma Cloud Policy ID:** f87b65d8-230b-4202-8f59-cf1e7c6d5916

**Checkov ID:** CKV_AWS_143

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Object Lock is an Amazon S3 feature that blocks object version deletion during a user-defined retention period, to enforce retention policies as an additional layer of data protection and/or for strict regulatory compliance.
The feature provides two ways to manage object retention: retention periods and legal holds.
A retention period specifies a fixed time frame during which an S3 object remains locked, meaning that it can't be overwritten or deleted.
A legal hold implements the same protection as a retention period, but without an expiration date.
Instead, a legal hold remains active until you explicitly remove it.
Ensure that your Amazon S3 buckets have Object Lock feature enabled in order to prevent the objects they store from being deleted.
Used in combination with versioning, which protects objects from being overwritten, AWS S3 Object Lock enables you to store your S3 objects in an immutable form, providing an additional layer of protection against object changes and deletion.
S3 Object Lock feature can also help you meet regulatory requirements within your organization when it comes to data protection.

////

### Fix - Runtime


AWS Console



. Sign in to AWS Management Console.

. Navigate to S3 dashboard at https://console.aws.amazon.com/s3/.

. Click + Create bucket button to start the setup process.

. Within Create bucket dialog box, perform the following:
+
** For step 1: Name and region:
+
** Provide a unique name for the new bucket in the Bucket name box.
+
** From Region dropdown box, select the AWS region where the new S3 bucket will be created.
+
** From Copy settings from an existing bucket dropdown list, select the name of the S3 bucket that you want to re-create.
+
** Click Next to continue the process.
+
* For step 2: Configure options:
+
** Under Versioning, select Keep all versions of an object in the same bucket checkbox to enable S3 versioning for the bucket.
+
S3 Object Lock requires S3 object versioning.
+
** Click the Advanced settings tab to shown the advanced configuration settings.
+
** Under Object lock, select Permanently allow objects in this bucket to be locked checkbox to enable S3 Object Lock feature for the new bucket.
+
** Click Next.
+
* For step 3: Set permissions, set any required permissions or leave the settings unchanged to reflect the source bucket permissions configuration.
+
Click Next to continue.
+
** For step 4: Review, verify the resource configuration details, then click Create bucket to create the new S3 bucket.

. Click on the name of the S3 bucket created at the previous step.

. Select the Properties tab from the S3 dashboard top menu to view bucket properties.

. In the Advanced settings section, click on the Object Lock box to access the feature configuration panel, where you can define the automatic settings for the objects that are uploaded without object lock configuration.

. Inside Object Lock box, select one of the following retention modes.
+
These retention modes apply different levels of protection to the objects within the selected bucket:
+
** Select Enable governance mode so that users cannot overwrite or delete an S3 object version or alter its lock settings unless they have special permissions (e.g.
+
root account).
+
Governance mode enables you to protect objects against deletion by most users while still allowing you to grant some users permission to alter the retention settings or delete the object if required.
+
In the Retention period box, enter the number of days required to protect an object version.
+
Click Save to apply the changes.
+
** Select Enable compliance mode so that a protected object version cannot be overwritten or deleted by any user, including the root account user.
+
Once an S3 object is locked in Compliance mode, its retention mode cannot be reconfigured and its retention period cannot be shortened.
+
This retention mode ensures that an object version can't be overwritten or deleted for the duration of the retention period, specified in the Retention period box.
+
Click Save to apply the changes.

. Now you can transfer the necessary S3 objects from the source bucket, the one with Object Lock feature disabled, to the destination bucket, the one that has Object Lock enabled.

. Repeat steps no.
+
3 -- 9 to enable and configure Amazon S3 Object Lock for other S3 buckets available within your AWS account.


CLI Command



. Run create-bucket command (OSX/Linux/UNIX) to (re)create the required Amazon S3 bucket and enable S3 Object Lock feature for all the objects uploaded to this bucket, by using the --object-lock-enabled-for-bucket command parameter:
+

[source,shell]
----
{
 "aws s3api create-bucket
--bucket cc-project5-protected-logs
--region us-east-1
--acl private
--object-lock-enabled-for-bucket",
}
----

. The command output should return the name of the new Amazon S3 bucket:
+

[source,shell]
----
{
 "{
    "Location": "/cc-project5-protected-logs"
}",

       
}
----

. Define the Object Lock feature configuration parameters by specifying the retention mode and retention period for the new S3 bucket.
+
The following example enables Governance retention mode for 90 days.
+
Governance mode ensures that users cannot overwrite or delete an S3 object version or alter its lock settings unless they have special permissions (e.g.
+
root account access).
+
Governance mode enables you to protect objects against deletion by most users while still allowing you to grant some users permission to alter the retention settings or delete the object if required.
+
Save these configuration parameters to a JSON file named object-lock-config.json:
+

[source,shell]
----
{
 "{
  "ObjectLockEnabled": "Enabled",
  "Rule": {
    "DefaultRetention": {
      "Mode": "GOVERNANCE",
      "Days": 90
    }

  }
}",

       
}
----

. Run put-object-lock-configuration command (OSX/Linux/UNIX) using the configuration parameters defined at the previous step (i.e.
+
object-lock-config.json) to apply your S3 Object Lock configuration to the newly created bucket (the command does not produce an output):
+

[source,shell]
----
{
 "aws s3api put-object-lock-configuration
--bucket cc-project5-protected-logs
--object-lock-configuration file://object-lock-config.json",
       
}
----

. Transfer the necessary S3 objects from the source bucket, the one with Object Lock feature disabled, to the destination bucket, the one with S3 Object Lock enabled, created at the previous steps.

. Repeat steps no.
+
1 -- 5 to enable and configure Amazon S3 Object Lock for other S3 buckets available in your AWS account.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_bucket
* *Arguments:* object_lock_enabled


[source,go]
----
resource "aws_s3_bucket" "test" {
   ...
+  object_lock_configuration = {
+     object_lock_enabled = "Enabled"
+  }
}
----


---

## S3 buckets are not encrypted with KMS

**Prisma Cloud Policy ID:** 5fdf30b9-35ce-458a-a05e-d0c2dfcfb66f

**Checkov ID:** CKV_AWS_145

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Encrypting your data and resources with KMS helps protect your data from unauthorized access or tampering.
By encrypting your data, you can ensure that only authorized users can access and decrypt the data, and that the data is protected while in storage or in transit.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_bucket
* *Arguments:* apply_server_side_encryption_by_default.kms_master_key_id


[source,go]
----
resource "aws_s3_bucket" "bucket_name" {
  bucket = "bucket_good"
}

+ resource "aws_s3_bucket_server_side_encryption_configuration" "good_sse_1" {
+   bucket = aws_s3_bucket.bucket_name.bucket
+
+   rule {
+     apply_server_side_encryption_by_default {
+       kms_master_key_id = aws_kms_key.mykey.arn
+       sse_algorithm     = "aws:kms"
+     }
+   }
+ }
----


---

## AWS Secrets Manager secret not encrypted by Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 8d4c6ccf-d558-49ff-ab7f-6db986b065f5

**Checkov ID:** CKV_AWS_149

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy ensures that AWS Secrets Manager secrets are encrypted using a customer-managed key (CMK) in AWS Key Management Service (KMS). Using a CMK provides additional control over the encryption keys used to protect your secrets, allowing you to manage key policies, rotation, and usage. This policy checks whether the `KmsKeyId` property is set to a value that does not contain the prefix `aws/` which indicates the use of the default AWS-managed key.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_secretsmanager_secret
* *Arguments:*  kms_key_id


[source,go]
----
resource "aws_secretsmanager_secret" "enabled" {
   ...
 + kms_key_id = var.kms_key_id
}
----


*CloudFormation*

To fix this issue, ensure that the `KmsKeyId` property in the `AWS::SecretsManager::Secret` resource is set to a customer-managed KMS key ARN or ID.

Example:

[source,yaml]
----
Resources:
  MySecretManagerSecret:
    Type: AWS::SecretsManager::Secret
    Properties:
      Name: example-secret
      KmsKeyId: arn:aws:kms:us-west-2:123456789012:key/example-key-arn
      ...
----


---

## Security Groups are not attached to EC2 instances or ENIs

**Prisma Cloud Policy ID:** df306deb-99ec-42d0-943b-f986854d7656

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Security groups are an important layer of security for Amazon EC2 instances and network interfaces (ENIs).
They act as a virtual firewall for your instances, controlling inbound and outbound traffic to and from your instances.
By attaching security groups to your EC2 instances or ENIs, you can specify which traffic is allowed to reach your instances, and which traffic is blocked.
This can help to protect your instances from unauthorized access and prevent potential security vulnerabilities.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_network_interface, aws_instance, aws_security_group
* *Arguments:* _security_groups_ of aws_instance or aws_security_group


[source,go]
----
{
 "resource "aws_network_interface" "test" {
  subnet_id       = "aws_subnet.public_a.id"
  security_groups = [aws_security_group.ok_sg.id]
}


resource "aws_instance" "test" {
  ami           = "data.aws_ami.ubuntu.id"
  instance_type = "t3.micro"
  security_groups = [aws_security_group.ok_sg.id]
}


resource "aws_security_group" "ok_sg" {
  ingress {
    description = "TLS from VPC"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = 0.0.0.0/0
  }

}
",
}
----


---

## Timestream database is not encrypted with KMS CMK

**Prisma Cloud Policy ID:** 35a66930-d50f-4d1c-abe4-09b90e80844a

**Checkov ID:** CKV_AWS_160

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Timestream encryption at rest provides enhanced security by encrypting all your data at rest using encryption keys stored in AWS Key Management Service (AWS KMS).
This functionality helps reduce the operational burden and complexity involved in protecting sensitive data.
With encryption at rest, you can build security-sensitive applications that meet strict encryption compliance and regulatory requirements.
AWS KMS is required for encryption at rest in Timestream.
Using a customer managed key in KMS to encrypt your Timestream data is recommended, in order to have more control over the permissions and lifecycle of your keys, including the ability to have them automatically rotated on an annual basis.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_timestreamwrite_database
* *Arguments:*  kms_key_id


[source,go]
----
resource "aws_timestreamwrite_database" "test" {
    ...
+ kms_key_id = var.kms_key_id
}
----


*CloudFormation* 


* *Resource:* AWS::Timestream::Database
* *Arguments:*  Properties.KmsKeyId


[source,yaml]
----
Type: AWS::Timestream::Database
    Properties:
      ...
+     KmsKeyId: kms-key-id
----


---

## VPC endpoint service is not configured for manual acceptance

**Prisma Cloud Policy ID:** 5eb67c68-44e9-49bb-b1bb-5f0a5511b124

**Checkov ID:** CKV_AWS_123

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Configuring your VPC endpoint service for manual acceptance is recommended because it allows you to review and manually approve or reject incoming connection requests to your VPC.
This can be useful for security purposes, as it gives you the ability to review and control which resources are able to connect to your VPC.
By default, VPC endpoint services are configured for automatic acceptance, which means that all incoming connection requests are automatically accepted and allowed to connect to your VPC.
Configuring your VPC endpoint service for manual acceptance allows you to review and selectively approve or reject incoming connection requests, giving you more control over who can access your VPC.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_vpc_endpoint_service
* *Arguments:* acceptance_required


[source,go]
----
resource "aws_vpc_endpoint_service" "example" {
        ...
+   acceptance_required        = true
    network_load_balancer_arns = [aws_lb.example.arn]
 }
----


*CloudFormation* 


* *Resource:* AWS::EC2::VPCEndpointService
* *Arguments:* Properties.AcceptanceRequired


[source,yaml]
----
Type: AWS::EC2::VPCEndpointService
    Properties: 
        ...
+     AcceptanceRequired: true
----


---

## Workspace root volumes are not encrypted

**Prisma Cloud Policy ID:** 4fa5c837-9ad3-4444-a3f0-2a0224fc6491

**Checkov ID:** CKV_AWS_156

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Encrypting your Workspace root volumes helps protect your data from unauthorized access or tampering.
That way, you can ensure that only authorized users can access and modify the contents of your volumes.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_workspaces_workspace
* *Arguments:*  root_volume_encryption_enabled


[source,go]
----
resource "aws_workspaces_workspace" "pass" {
    ...
+ root_volume_encryption_enabled = true
    ...
}
----


*CloudFormation* 


* *Resource:* AWS::WorkSpaces::Workspace
* *Arguments:*  Properties.RootVolumeEncryptionEnabled


[source,yaml]
----
Type: AWS::WorkSpaces::Workspace
    ...
  Properties: 
    ...
+   RootVolumeEncryptionEnabled: true
----


---

## Workspace user volumes are not encrypted

**Prisma Cloud Policy ID:** 49aadf6f-fff8-4b93-afe7-14fb0e8e1c51

**Checkov ID:** CKV_AWS_155

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Encrypting your Workspace user volumes helps protect your data from unauthorized access or tampering.
That way, you can ensure that only authorized users can access and modify the contents of your volumes.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_workspaces_workspace
* *Arguments:*  user_volume_encryption_enabled, volume_encryption_key


[source,go]
----
resource "aws_workspaces_workspace" "pass" {
    ...
+ user_volume_encryption_enabled = true
+ volume_encryption_key          = var.volume_encryption_key
    ...
}
----


*CloudFormation* 


* *Resource:* AWS::WorkSpaces::Workspace
* *Arguments:*  Properties.UserVolumeEncryptionEnabled


[source,yaml]
----
Type: AWS::WorkSpaces::Workspace
    Properties: 
      ...
+     UserVolumeEncryptionEnabled: true]
}
----


---

## AWS Execution Role ARN and Task Role ARN are different in ECS Task definitions

**Prisma Cloud Policy ID:** 12cbf59c-d495-4192-94f0-d28f4ce4a4d4

**Checkov ID:** CKV_AWS_249

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

=

### Fix - Buidtime


---

## AWS Execution Role ARN and Task Role ARN are different in ECS Task definitions

**Prisma Cloud Policy ID:** 12cbf59c-d495-4192-94f0-d28f4ce4a4d4

**Checkov ID:** CKV_AWS_249

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

In Amazon ECS, it's important to distinguish between the execution task roles as they fulfill separate roles and serve distinct purposes:

* The *execution role* is used by the ECS agent to make AWS API calls on behalf of the user.
* The *task role* grants permissions specifically to the tasks.

If the same role is used for both purposes, it might lead to a broader set of permissions than required. For example, the execution role might end up with unnecessary task-specific permissions, or the task role might have permissions that are not relevant to the execution role.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ecs_task_definition
* *Arguments:*  execution_role_arn, task_role_arn

Ensure that the `execution_role_arn` does not match the `task_role_arn`

[source,go]
----
resource "aws_ecs_task_definition" "example" {
    ...
+  execution_role_arn = "arn:aws:iam::123456789012:role/execution_role"
+  task_role_arn      = "arn:aws:iam::123456789012:role/task_role"
    ...
}
----


---

## AWS Transfer Server is publicly exposed

**Prisma Cloud Policy ID:** 3eec109c-2e42-4875-bdfe-04b2a9999a7b

**Checkov ID:** CKV_AWS_164

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

By ensuring that your Azure Transfer Server is not public, you can help protect your data from unauthorized access or tampering.
Public Azure Transfer Servers are accessible over the internet, which can make them vulnerable to external threats such as hackers or malware.
By making it private, you can help ensure that only authorized users can access the data.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_transfer_server
* *Arguments:* endpoint_type


[source,go]
----
resource "aws_transfer_server" "test" {
  + endpoint_type = "VPC"
    protocols   = ["SFTP"]
}
----


*CloudFormation* 


* *Resource:* AWS::Transfer::Server
* *Arguments:* Properties.EndpointType


[source,yaml]
----
Resources: 
  VPC:
    Type: AWS::Transfer::Server
    Properties: 
        ...
+     EndpointType: "VPC" # or "VPC_ENDPOINT"
----


---

## AWS VPC subnets should not allow automatic public IP assignment

**Prisma Cloud Policy ID:** 11743cd3-35e4-4639-91e1-bc87b52d4cf5

**Checkov ID:** CKV_AWS_130

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

VPC subnet is a part of the VPC having its own rules for traffic.
Assigning the Public IP to the subnet automatically (on launch) can accidentally expose the instances within this subnet to internet and should be edited to 'No' post creation of the Subnet.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_subnet
* *Arguments:* map_public_ip_on_launch


[source,go]
----
resource "aws_subnet" "test" {
 ...
+ map_public_ip_on_launch = false
  }
----


---

## WAF enables message lookup in Log4j2

**Prisma Cloud Policy ID:** da1c5426-e898-4eac-99d5-a5a45b6e4e6d

**Checkov ID:** CKV_AWS_192

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Using a vulnerable version of Apache Log4j library might enable attackers to exploit a Lookup mechanism that supports making requests using special syntax in a format string which can potentially lead to a risky code execution, data leakage and more.
Set your Web Application Firewall (WAF) to prevent executing such mechanism using the rule definition below.
Learn more around https://nvd.nist.gov/vuln/detail/CVE-2021-44228[CVE-2021-44228]

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_wafv2_web_acl


[source,go]
----
resource "aws_wafv2_web_acl" "pass" {
  ...

  rule {
    name     = "AWS-AWSManagedRulesKnownBadInputsRuleSet"
    priority = 1

    override_action {
      none {}
    }

    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesKnownBadInputsRuleSet"
        vendor_name = "AWS"
      }
    }

    ...
  }

  ...
}
----


*CloudFormation* 


* *Resource:* AWS::WAFv2::WebACL


[source,text]
----
Pass:
    Type: AWS::WAFv2::WebACL
    Properties:
      ...

      Rules:
        - Name: AWS-AWSManagedRulesKnownBadInputsRuleSet
          Priority: 1
          Statement:
            ManagedRuleGroupStatement:
              VendorName: AWS
              Name: AWSManagedRulesKnownBadInputsRuleSet
          OverrideAction:
            None: {}
          ...
----


---

## AWS ElastiCache Redis cluster with in-transit encryption disabled (Replication group)

**Prisma Cloud Policy ID:** fd782eca-2dba-47b2-b0f4-f949a7916215

**Checkov ID:** CKV_AWS_30

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

ElastiCache for Redis offers optional encryption in transit.
In-transit encryption provides an additional layer of data protection when transferring data over standard HTTPS protocol.

In-transit encryption can only be enabled on Redis replication groups at time of their creation.

ElastiCache for Redis in-transit encryption enables the following features:

* Encrypted connections: server and client connections are Secure Socket Layer (SSL) encrypted.
* Encrypted replication: data transfer between primary replicas is encrypted.
* Server authentication.
* Client authentication.

//

### Fix - Runtime

//*ElastiCache Console To create a replication group using the *ElastiCache console*, make the following selections:

//. Engine: redis.

//. Engine version: 3.2.6, 4.0.10 or later.

//. Encryption in-transit list: Yes.


//*CLI command*


//The parameters TransitEncryptionEnabled (CLI: --transit-encryption-enabled) are only available when using the CreateReplicationGroup (CLI: create-replication-group) operation.


//[source,shell]
//----
//{
//  "codes": [
//    {
//      "code": "aws elasticache create-replication-group ^
//   --replication-group-id sample-repl-group ^
//   --replication-group-description "Demo cluster with replicas" ^
//   --num-cache-clusters 3 ^
//   --cache-node-type cache.m4.large ^
//   --cache-parameter-group default.redis3.2 ^
//   --engine redis ^
//   --engine-version 3.2.4
//   --transit-encryption-enabled",
//       
//    }
//  ]
//}
//----

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_elasticache_replication_group
* *Arguments:* transit_encryption_enabled - (Optional) Whether to enable encryption in transit.


[source,go]
----
resource "aws_elasticache_replication_group" "example"{
  ...
  replication_group_id          = "default-1"
+ transit_encryption_enabled    = true
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::ElastiCache::ReplicationGroup
* *Arguments:* Properties.TransitEncryptionEnabled - (Optional) Whether to enable encryption in transit.


[source,yaml]
----
Resources:
    ReplicationGroup:
    Type: 'AWS::ElastiCache::ReplicationGroup'
    Properties:
      ...
+     TransitEncryptionEnabled: True
----


---

## AWS ElastiCache Redis cluster with Redis AUTH feature disabled

**Prisma Cloud Policy ID:** 2e9b2375-cd85-4569-b90b-65cdbb4fd0b6

**Checkov ID:** CKV_AWS_31

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

In Amazon ElastiCache, the Redis authentication command asks users to enter a password prior to being granted permission to execute Redis commands on a password-protected server.
Authentication can only be enabled when you are creating clusters with the in-transit encryption option enabled.
When Redis authentication is enabled, users are required to pass through an additional layer of authentication before gaining access to the server and gaining permission to perform actions.
We recommend that all data stored in the ElastiCache Replication Group is securely encrypted in-transit with an authentication token.

////

### Fix - Runtime


* Procedure* 


To authenticate a user using * Redis AUTH* create a new * Redis Cluster* with the following parameters enabled:
* transit-encryption-enabled
* auth-token.


* CLI Command* 


The following AWS CLI operation modifies a replication group to rotate the AUTH token This-is-the-rotated-token.


[source,shell]
----
{
 "aws elasticache modify-replication-group \\
--replication-group-id authtestgroup \\
--auth-token This-is-the-rotated-token \\
--auth-token-update-strategy ROTATE \\
--apply-immediately
",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_elasticache_replication_group
* *Arguments:* auth_token - (Optional) The password used to access a password protected server.
Can be specified only if transit_encryption_enabled = true


[source,go]
----
resource "aws_elasticache_replication_group" "example" {
  ...
  at_rest_encryption_enabled    = true
+ auth_token                    = var.auth_token
+ transit_encryption_enabled    = true
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::ElastiCache::ReplicationGroup
* *Arguments:* AuthToken - (Optional) The password used to access a password protected server.
Can be specified only if TransitEncryptionEnabled = true


[source,yaml]
----
Resources:
    ReplicationGroup:
    Type: 'AWS::ElastiCache::ReplicationGroup'
    Properties:
        ...
+     AuthToken: 'MySecret!AuthToken$'
+     TransitEncryptionEnabled: True
----


---

## AWS EC2 Auto Scaling Launch Configuration is not using encrypted EBS volumes

**Prisma Cloud Policy ID:** d4cb69d1-c09d-4b7e-beb0-8c43adad117d

**Checkov ID:** CKV_AWS_8

**Severity:** INFO

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon Elastic Block Store (EBS) volumes allow you to create encrypted launch configurations when creating EC2 instances and auto scaling.
When the entire EBS volume is encrypted, data stored at rest on the volume, disk I/O, snapshots created from the volume, and data in-transit between EBS and EC2 are all encrypted.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the * https://console.aws.amazon.com/ec2/ [Amazon EC2 console]*.

. Navigate to * Auto Scaling*.

. Create a new launch configuration.

. Add an * encrypted EBS volume* (Add Storage).


* CLI Command* 




[source,shell]
----
{
 "aws autoscaling create-launch-configuration 
--launch-configuration-name my-launch-config
--image-id ami-c6169af6
--instance-type m1.medium
--encrypted true",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_launch_configuration
* *Attribute*: encrypted - (Optional) Whether the volume should be encrypted or not.
Do not use this option if you are using snapshot_id as the encrypted flag will be determined by the snapshot.
(Default: false).


[source,go]
----
resource "aws_launch_configuration" "example" {
  ...
  instance_type = "t2.micro"
+ root_block_device {
+ encrypted     = true
+ }
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::AutoScaling::LaunchConfiguration
* *Attribute*: Properties.BlockDeviceMappings


[source,yaml]
----
AutoScalingConfig:
    Type: AWS::AutoScaling::LaunchConfiguration
    Properties:
      ...
      BlockDeviceMappings:
      - DeviceName: "/dev/sdk"
+       Ebs:
          ...
+         Encrypted: true
      - DeviceName: "/dev/sdf"
        Ebs:
            ...
-         Encrypted: false
            - DeviceName: "/dev/sdc"
-       VirtualName: ephermal
----


---

## AWS SageMaker notebook instance not configured with data encryption at rest using KMS key

**Prisma Cloud Policy ID:** f2c2c424-6fc9-4f99-8efb-4cb09810be97

**Checkov ID:** CKV_AWS_22

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon SageMaker enables you to pass a KMS key to SageMaker notebooks, securing the following resources:

* Storage volume
* Processing jobs
* Training jobs
* Hyperparameter tuning jobs
* Batch transform jobs
* Endpoints

By applying encryption at-rest you ensure that the data stored on your AWS SageMaker notebook instances meet regulatory requirements and protect your SageMaker data at rest.

////

### Fix - Runtime

* AWS Console* 

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/sagemaker/ [Amazon SageMaker console].

. Select Notebook instances, then click * Create Notebook Instance*.

. On the Create Notebook Instance page, provide the required information.

. The * Encryption key* lets you encrypt data on the ML storage volume attached to the notebook instance using an AWS Key Management Service (AWS KMS) key.
+
If you plan to store sensitive information on the ML storage volume, consider encrypting the information.


* CLI Command* 


To create a SageMaker notebook instance:


[source,shell]
----
{
 "  create-notebook-instance
--notebook-instance-name & lt;value>
--instance-type & lt;value>
--kms-key-id & lt;value>",
}
----

////



### Fix - Buildtime


*Terraform* 


* *Resource:* aws_sagemaker_notebook_instance
* *Attribute*: kms_key_id - (Optional) The AWS Key Management Service (AWS KMS) key that Amazon SageMaker uses to encrypt the model artifacts at rest using Amazon S3 server-side encryption.


[source,go]
----
resource "aws_sagemaker_notebook_instance" "example" {
  ...
  name          = "my-notebook-instance"
+ kms_key_id    = <value>
  ...
}
----


---

## AWS SNS topic has SSE disabled

**Prisma Cloud Policy ID:** ad9c283b-1205-42f1-a2be-1179921a24f9

**Checkov ID:** CKV_AWS_26

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon SNS is a publishers and subscribers messaging service.
When you publish messages to encrypted topics, customer master keys (CMK), powered by AWS KMS, can be used to encrypt your messages.
If you operate in a regulated market, such as HIPAA for healthcare, PCI DSS for finance, or FedRAMP for government, you need to ensure sensitive data messages passed in this service are encrypted at rest.

////

### Fix - Runtime


* SNS Console* 



. Navigate to the https://console.aws.amazon.com/sns/v3/home [SNS console] in AWS and select * Topics* on the left.

. Open a topic.

. In the top-right corner, click * Edit*.

. Under * Encryption*, select * Enable encryption*.

. Select a customer master key - you can use the default AWS key or a custom key in KMS.


* CLI Command* 


----
aws sns set-topic-attributes
--topic-arn & lt;TOPIC_ARN>
--attribute-name "KmsMasterKeyId"
--attribute-value & lt;KEY>
----
The ARN format is `arn:aws:sns:REGION:ACCOUNTID:TOPIC_NAME`
The key is a reference to a KMS key or alias.
Use `alias/aws/sns` for the default AWS key.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_sns_topic
* *Arguments:* kms_master_key_id - (Optional) The ID of an AWS-managed customer master key (CMK) for Amazon SNS or a custom CMK.


[source,go]
----
resource "aws_sns_topic" "example" {
  ...
  name              = "user-updates-topic"
+ kms_master_key_id = "alias/aws/sns"
}
----


*CloudFormation* 


* *Resource:* AWS::SNS::Topic
* *Arguments:* Properties.KmsMasterKeyId


[source,yaml]
----
Type: AWS::SNS::Topic
    Properties:
      ...
+     KmsMasterKeyId: "kms_id"
----


---

## AWS SQS Queue not configured with server side encryption

**Prisma Cloud Policy ID:** 72a1d6ff-dd56-4107-afc0-6eda4ce934b8

**Checkov ID:** CKV_AWS_27

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon Simple Queue Service (SQS) provides the ability to encrypt queues so sensitive data is passed securely.
It uses server-side-encrypyion (SSE) and supports AWS-managed Customer Master Key (CMK), as well as self-created/self-managed keys.
SSE encrypts only the body of the message, with queue metadata and message metadata out of scope, and backlogged messages not encrypted.
If you operate in a regulated market, such as HIPAA for healthcare, PCI DSS for finance, or FedRAMP for government, you need to ensure sensitive data messages passed in this service are encrypted at rest.
We recommend you encrypt Data Queued using SQS.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the * https://console.aws.amazon.com/sqs/ [Amazon SQS console]*.

. Open a Queue and click * Edit* at the top right.

. Expand * Encryption* and select * Enabled*.

. Select or enter a CMK key, or use the default provided by AWS.


* CLI Command* 


----
aws sqs set-queue-attributes --queue-url & lt;QUEUE_URL> --attributes KmsMasterKeyId=& lt;KEY>
----
The format of the queue URL is `+https://sqs.REGION.amazonaws.com/ACCOUNT_ID/QUEUE_NAME+`
The key should be a KMS key or alias.
The default AWS key is `alias/aws/sqs`.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_sqs_queue
* *Arguments:*  kms_master_key_id - (Optional)
The ID of an AWS-managed customer master key (CMK) for Amazon SQS or a custom CMK.

kms_data_key_reuse_period_seconds - (Optional) The length of time, in seconds, for which Amazon SQS can reuse a data key to encrypt or decrypt messages before calling AWS KMS again. An integer representing seconds, between 60 seconds (1 minute) and 86,400 seconds (24 hours).
The default is 300 (5 minutes).


[source,go]
----
resource "aws_sqs_queue" "example" {
  name                              = "terraform-example-queue"
+ kms_master_key_id                 = "alias/aws/sqs"
+ kms_data_key_reuse_period_seconds = 300
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::SQS::Queue
* *Arguments:* Properties.KmsMasterKeyId


[source,yaml]
----
Type: AWS::SQS::Queue
    Properties:
      ...
+     KmsMasterKeyId: "kms_id"
----


---

## AWS Elastic File System (EFS) with encryption for data at rest is disabled

**Prisma Cloud Policy ID:** a7451ade-75eb-4e3e-b996-c2b0d5fdd329

**Checkov ID:** CKV_AWS_42

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon Elastic File System (Amazon EFS) is a simple, scalable file storage solution for AWS services and on-premises resources.
Amazon EFS is built to elastically scale on-demand.
It grows and shrinks automatically as files are added and removed.
It is essential to encrypt your Amazon EFS to protect data and metadata against unauthorized access.
Encrypting your Amazon EFS also fulfils compliance requirements for data-at-rest encryption when file systems are used in production systems.

////

### Fix - Runtime


* Amazon Console To change the policy using the AWS Console, follow these steps:* 



. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/efs/ [Amazon Elastic File System console].

. To open the file system creation wizard, click * Create file system*.

. Select * Enable encryption*.

. To enable encryption using your own KMS CMK key, from the * KMS master key* list select the name of your * AWS Key*.


* CLI Command* 


In the CreateFileSystem operation, the --encrypted parameter is a Boolean and is required for creating encrypted file systems.
The --kms-key-id is required only when you use a customer-managed CMK and you include the key's alias or ARN.


[source,shell]
----
{
 "aws efs create-file-system \\
--creation-token $(uuidgen) \\
--performance-mode generalPurpose \\
--encrypted \\
--kms-key-id user/customer-managedCMKalias",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_efs_file_system
* *Arguments:* encrypted - (Optional) If true, the disk will be encrypted.
If you are using AWS KMS you can optionally provides a KMS customer master key.


[source,go]
----
resource "aws_efs_file_system" "example"{
  ...
  creation_token                = "default-efs"
+ encrypted                   = true
+ kms_key_id = aws_kms_key.default-kms.arn
}
----


*CloudFormation* 


* *Resource:* AWS::EFS::FileSystem
* *Arguments:* Encrypted - (Optional) If true, the disk will be encrypted.
If you are using AWS KMS you can optionally provides a KMS customer master key.


[source,yaml]
----
Resources:
  FileSystemResource:
    Type: 'AWS::EFS::FileSystem'
    Properties:
      ...
+     Encrypted: true
----


---

## Neptune storage is not securely encrypted

**Prisma Cloud Policy ID:** 8244ecf5-3dad-400a-ba71-3b5162ede0f7

**Checkov ID:** CKV_AWS_44

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon Neptune is a fully managed graph database service for building and running applications that work with connected datasets.
Neptune supports graph query languages such as Apache TinkerPop Gremlin and W3C's SPARQL.
Neptune also supports recommendation engines, fraud detection, knowledge graphs, drug discovery, and network security.
Encryption of Neptune storage protects data and metadata against unauthorized access.
It also fulfils compliance requirements for data-at-rest encryption of production file systems.
Encryption for an existing database cannot be added or changed after it is created.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the * https://console.aws.amazon.com/neptune/ [Amazon Neptune console]*.

. To start the Launch DB instance wizard, click * Launch DB Instance*.

. To customize the settings for your Neptune DB cluster, navigate to the * Specify DB details* page.

. To enable encryption for a new Neptune DB instance, navigate to the * Enable encryption* section on the Neptune console and click * Yes*.


* CLI Command* 


To creates a new Amazon Neptune DB cluster:


[source,shell]
----
{
 "  create-db-cluster
--db-cluster-identifier & lt;value>
--engine & lt;value>
--storage-encrypted true",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_neptune_cluster
* *Arguments:* storage_encrypted - (Optional) Specifies whether the Neptune cluster is encrypted.
The default is false if not specified.


[source,go]
----
resource "aws_neptune_cluster" "example" {
  ...
  cluster_identifier                  = "neptune-cluster-demo"
+ storage_encrypted                   = true
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::Neptune::DBCluster
* *Arguments:* Proprties.StorageEncrypted


[source,yaml]
----
Type: "AWS::Neptune::DBCluster"
    Properties:
      ...
+     StorageEncrypted: true
----


---

## AWS Redshift instances are not encrypted

**Prisma Cloud Policy ID:** 0132bbb2-c733-4c36-9c5d-c58967c7d1a6

**Checkov ID:** CKV_AWS_64

**Severity:** LOW

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies AWS Redshift instances which are not encrypted. These instances should be encrypted for clusters to help protect data at rest which otherwise can result in a data breach.

### Fix - Buildtime


*Terraform*

In order to mitigate this issue, ensure `encrypted` is set to `true`.

[source,go]
----
resource "aws_redshift_cluster" "redshift" {
  ...
  cluster_identifier        = "shifty"
+ encrypted                 = true
  kms_key_id                = var.kms_key_id
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::Redshift::Cluster
* *Arguments:* Properties.Encrypted

In order to mitigate this issue, ensure that `Encrypted` is set to `true`.


[source,yaml]
----
 Type: "AWS::Redshift::Cluster"
    Properties:
      ...
+     Encrypted: true
----


---

## AWS EBS volumes are not encrypted

**Prisma Cloud Policy ID:** 47ff5620-39a5-4859-b020-0a8d0d9e192a

**Checkov ID:** CKV_AWS_3

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Encrypting EBS volumes ensures that replicated copies of your images are secure even if they are accidentally exposed.
AWS EBS encryption uses AWS KMS customer master keys (CMK) when creating encrypted volumes and snapshots.
Storing EBS volumes in their encrypted state reduces the risk of data exposure or data loss.
We recommend you encrypt all data stored in the EBS.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the * https://console.aws.amazon.com/ec2/ [Amazon EC2 console]*.

. From the navigation bar, select * Region*.

. From the navigation pane, select * EC2 Dashboard*.

. In the upper-right corner of the page, select * Account Attributes*, then * Settings*.

. Under * EBS Storage*, select * Always encrypt new EBS volumes*.

. Click * Update*.


* CLI Command* 


To always encrypt new EBS volumes, use the following command:
[,bash]
----
aws ec2 --region & lt;REGION> enable-ebs-encryption-by-default
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ebs_volume
* *Arguments:* encrypted - (Optional) If true, the disk will be encrypted.


[source,go]
----
resource "aws_ebs_volume" "example" {
  ...
  availability_zone = "${var.availability_zone}"
+ encrypted         = true
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::EC2::Volume
* *Arguments:* Properties.Encrypted - (Optional) If true, the disk will be encrypted.


[source,yaml]
----
{
 "Resources: 
  NewVolume:
    Type: AWS::EC2::Volume
    Properties: 
      ...
+     Encrypted: true",
       
}
----


---

## AWS RDS DB cluster encryption is disabled

**Prisma Cloud Policy ID:** dae26f3c-d05a-4499-bdcd-fc5c32e3891f

**Checkov ID:** CKV_AWS_16

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

AWS RDS is a managed DB service enabling quick deployment and management of MySQL, MariaDB, PostgreSQL, Oracle, and Microsoft SQL Server DB engines.
Native RDS encryption helps protect your cloud applications and fulfils compliance requirements for data-at-rest encryption.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the * https://console.aws.amazon.com/rds/[Amazon RDS console]*.

. Click * Snapshots*.

. Select the snapshot that you want to encrypt.

. Navigate to * Snapshot Actions*, select * Copy Snapshot*.

. Select the * Destination Region*, then enter your * New DB Snapshot Identifier*.

. Set * Enable Encryption* to * Yes*.

. Select the * Master Key* from the list, then select * Copy Snapshot*.


* CLI Command* 


If you use the create-db-instance AWS CLI command to create an encrypted DB instance, set the --storage-encrypted parameter to true.
If you use the CreateDBInstance API operation, set the StorageEncrypted parameter to true.


[source,shell]
----
{
 "aws rds create-db-instance \\
    --db-instance-identifier test-mysql-instance \\
    --db-instance-class db.t3.micro \\
    --engine mysql \\
    --master-username admin \\
    --master-user-password secret99 \\
    --allocated-storage 20
    --storage-encrypted true
",
}
----
////

### Fix - Buildtime


*Terraform* 


To mitigate this issue, set the `storage_encrypted` attribute of the `aws_db_instance` to true.


[source,go]
----
resource "aws_db_instance" "example" {
  ...
  name                 = "mydb"
+ storage_encrypted    = true 
}
----


*CloudFormation* 

To mitigate this issue, set the `StorageEncrypted` attribute of the `AWS::RDS::DBInstance` to true.


[source,yaml]
----
 Resources:
  DB:
    Type: 'AWS::RDS::DBInstance'
    Properties:
      ...
+     StorageEncrypted: true
----


---

## DynamoDB PITR is disabled

**Prisma Cloud Policy ID:** 31575632-c4cd-4346-9db4-97b82c6befde

**Checkov ID:** CKV_AWS_28

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

DynamoDB Point-In-Time Recovery (PITR) is an automatic backup service for DynamoDB table data that helps protect your DynamoDB tables from accidental write or delete operations.
Once enabled, PITR provides continuous backups that can be controlled using various programmatic parameters.
PITR can also be used to restore table data from any point in time during the last 35 days, as well as any incremental backups of DynamoDB tables.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the * https://console.aws.amazon.com/dynamodb/ [Amazon DynamoDB console]*.

. Navigate to the desired * DynamoDB* table, then select the * Backups* tab.

. To turn the feature on, click * Enable*.
+
The * Earliest restore date* and * Latest restore date* are visible within a few seconds.


* CLI Command* 


To update continuous backup settings for a DynamoDB table:


[source,shell]
----
{
 "aws dynamodb update-continuous-backups \\
    --table-name MusicCollection \\
    --point-in-time-recovery-specification PointInTimeRecoveryEnabled=true",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_dynamodb_table
* *Arguments:* point_in_time_recovery - (Optional) Point-in-time recovery options.


[source,go]
----
resource "aws_dynamodb_table" "example" {
  ...
  name           = "GameScores"
+ point_in_time_recovery {
+   enabled = true
+  }
  ...
}
----


*CloudFormation / Serverless*

* *Resource:* AWS::DynamoDB::Table
* *Property*: PointInTimeRecoverySpecification


[source,yaml]
----
Resources:
    iotCatalog:
      Type: AWS::DynamoDB::Table 
      Properties:
        ...
        PointInTimeRecoverySpecification:
+         PointInTimeRecoveryEnabled: true
----


---

## Not all data stored in the EBS snapshot is securely encrypted

**Prisma Cloud Policy ID:** 1757fd25-6c31-4c7a-9899-8838150e108f

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

EBS snapshots must be encrypted, as they often include sensitive information, customer PII or CPNI.
Amazon EBS encryption uses AWS Key Management Service (AWS KMS) customer master keys (CMK) when creating encrypted volumes and snapshots.
With EBS encryption enabled, you no longer have to build, maintain, and secure your own key management infrastructure.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the * https://console.aws.amazon.com/ec2/ [Amazon EC2 console]*.

. From the navigation bar, select * Region*.

. From the navigation pane, select * EC2 Dashboard*.

. In the upper-right corner of the page, click * Account Attributes*, then * EBS encryption*.

. click * Manage*.

. For Default encryption key, select a symmetric customer managed CMK.

. Click * Update EBS encryption*.


* CLI Command* 


To enable EBS encryption by default:


[source,shell]
----
{
 "aws ec2 enable-ebs-encryption-by-default",
}
----
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ebs_snapshot
* *Arguments:* encrypted - Whether the snapshot is encrypted.

Example fix:


[source,go]
----
{
 "resource "aws_ebs_snapshot" "example" {
  volume_id = "${aws_ebs_volume.example.id}"
+ encrypted = true
  ...
}
}
----


---

## RDS instances do not have Multi-AZ enabled

**Prisma Cloud Policy ID:** a846ac6b-0606-4d1f-993d-622f8e5e2ad6

**Checkov ID:** CKV_AWS_157

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon RDS Multi-AZ deployments provide enhanced availability for databases within a single region.
In the event of a planned or unplanned outage of your DB instance, Amazon RDS automatically switches to a standby replica in another Availability Zone if you have enabled Multi-AZ.
RDS Multi-AZ deployments offer the following benefits:

. Enhanced durability.

. Increased availability.

. Protection of your database performance.

. Automatic failover.

////

### Fix - Runtime


* AWS Console* 



. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the * https://console.aws.amazon.com/rds/ [Amazon RDS console]*.

. To create a new Multi-AZ deployment using the AWS Management Console, simply click the "Yes" option for "Multi-AZ Deployment" when launching a DB Instance.

. To convert an existing Single-AZ DB Instance to a Multi-AZ deployment, use the "Modify" option corresponding to your DB Instance in the AWS Management Console.


* CLI Command* 


If you use the `create-db-instance` AWS CLI command to create a Multi-AZ DB instance, set the `--multi-az` parameter to `true`.
If you use the CreateDBInstance API operation, set the `MultiAZ` parameter to `true`.
You can't set the `AvailabilityZone` parameter if the DB instance is a Multi-AZ deployment.


[source,shell]
----
{
 "aws rds create-db-instance \\
    --db-instance-identifier test-mysql-instance \\
    --db-instance-class db.t3.micro \\
    --engine mysql \\
    --master-username admin \\
    --master-user-password secret99 \\
    --allocated-storage 20 \\
    --multi-az true",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_db_instance
* *Arguments:* multi_az - Specifies if the RDS instance is Multi-AZ.


[source,go]
----
resource "aws_db_instance" "default" {
  ...
  name                 = "mydb"
+ multi_az             = true 
}
----


*CloudFormation* 


* *Resource:* AWS::RDS::DBInstance
* *Arguments:* Properties.MultiAZ


[source,yaml]
----
Resources:
  MyDBEnabled:
    Type: 'AWS::RDS::DBInstance'
    Properties:
      ...
+     MultiAZ: true
----


---

## ECR image scan on push is not enabled

**Prisma Cloud Policy ID:** f77154ed-b9d4-4cf5-ae49-5b0ac9d0bd81

**Checkov ID:** CKV_AWS_163

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Amazon ECR is a fully managed container registry used to store, manage and deploy container images.
ECR Image Scanning assesses and identifies operating system vulnerabilities.
Using automated image scans you can ensure container image vulnerabilities are found before getting pushed to production.
ECR APIs notify if vulnerabilities were found when a scan completes.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the * https://console.aws.amazon.com/ecr/repositories [Amazon ECR console]*.

. Select a repository using the radio button.

. Click * Edit*.

. Enable the * Scan on push* toggle.


* CLI Command* 


To create a repository configured for * scan on push*:


[source,shell]
----
{
 "aws ecr create-repository
--repository-name name
--image-scanning-configuration scanOnPush=true
--region us-east-2",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_ecr_repository
* *Arguments:* scan_on_push - (Required) Indicates whether images are scanned after being pushed to the repository (true) or not scanned (false).


[source,go]
----
resource "aws_ecr_repository" "example" {
  ...
  image_tag_mutability = "MUTABLE"
+  image_scanning_configuration {
+    scan_on_push = true
+  }
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::ECR::Repository
* *Arguments:* Properties.ImageScanningConfiguration.ScanOnPush - (Required) Indicates whether images are scanned after being pushed to the repository (true) or not scanned (false).


[source,yaml]
----
Resources:
  ImageScanTrue:
    Type: AWS::ECR::Repository
    Properties: 
      ...
+     ImageScanningConfiguration:
+       ScanOnPush: true
----


---

## AWS ElastiCache Redis cluster with encryption for data at rest disabled

**Prisma Cloud Policy ID:** 884954a8-d886-4d58-a814-7fda27936166

**Checkov ID:** CKV_AWS_29

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

ElastiCache for Redis offers default encryption at rest as a service, as well as the ability to use your own symmetric customer-managed customer master keys in AWS Key Management Service (KMS).

ElastiCache for Redis at-rest encryption encrypts the following aspects:

* Disk during sync, backup and swap operations
* Backups stored in Amazon S3

////

### Fix - Runtime


* ElastiCache Console To create a replication group using the * ElastiCache console*, make the following selections:* 



. Engine: redis.

. Engine version: 3.2.6, 4.0.10 or later.

. Encryption at-rest list: Yes.


* CLI Command* 


The following operation creates the Redis (cluster mode disabled) replication group my-classic-rg with three nodes (--num-cache-clusters), a primary and two read replicas.
At-rest encryption is enabled for this replication group (--at-rest-encryption-enabled).


[source,shell]
----
{
 "aws elasticache create-replication-group \\
    --replication-group-id my-classic-rg \\
    --replication-group-description "3 node replication group" \\
    --cache-node-type cache.m4.large \\
    --engine redis \\
    --engine-version 4.0.10 \\
    --at-rest-encryption-enabled \\  
    --num-cache-clusters 3 \\
    --cache-parameter-group default.redis4.0
",
}
----

////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_elasticache_replication_group
* *Arguments:* at_rest_encryption_enabled - (Optional) Whether to enable encryption at rest.


[source,go]
----
resource "aws_elasticache_replication_group" "default"{
  ...
  replication_group_id          = "default-1"
+ at_rest_encryption_enabled    = true
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::ElastiCache::ReplicationGroup
* *Arguments:* AtRestEncryptionEnabled


[source,yaml]
----
Resources:
    ReplicationGroup:
    Type: 'AWS::ElastiCache::ReplicationGroup'
    Properties:
      ...
+     AtRestEncryptionEnabled: True
----


---

## AWS IAM password policy does allow password reuse

**Prisma Cloud Policy ID:** 950da4cc-b70e-40be-aa7a-68a8c4ca47b7

**Checkov ID:** CKV_AWS_13

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Password policies are used to enforce the creation and use of password complexity.
Your IAM password policy must prevent reuse of passwords.
Each password should be brand new to increase security, especially from a brute force attack.

////

### Fix - Runtime


* AWS Console* 


To change the password policy in the AWS Console you will need appropriate permissions to View Identity Access Management Account Settings.
To manually set the password policy with a minimum length, follow these steps:

. Log in to the AWS Management Console as an * IAM user* at https://console.aws.amazon.com/iam/.

. Navigate to * IAM Services*.

. On the Left Pane click * Account Settings*.

. Select * Prevent password reuse*.

. For * Number of passwords to remember" enter * 24*.

. Click * Apply password policy*.


* CLI Command* 


To change the password policy, use the following command:
[,bash]
----
aws iam update-account-password-policy --password-reuse-prevention 24
----
////

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_iam_account_password_policy" "strict" {
  ...
+  apassword_reuse_prevention  = 24
}
----


---

## AWS IAM password policy does not expire in 90 days

**Prisma Cloud Policy ID:** f53107a2-00b2-46fb-98a9-1f12262c7d44

**Checkov ID:** CKV_AWS_9

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Password policies are used to enforce the creation and use of password complexity.
Your IAM password policy should require passwords to be rotated or expired within a specified timeframe, we recommend passwords expire after 90 days or less.

Reducing the lifetime of a password by enforcing regular password changes increases account resilience towards:

* Brute force attack.
* Passwords being stolen or compromised, sometimes without your knowledge.
* Web filters and proxy servers intercepting and recording traffic, including encrypted data.
* Use of the same user password across work, email, and personal systems.
* End user workstations compromised by a keystroke logger.


////

### Fix - Runtime


* AWS Console* 


To change the password policy in the AWS Console you will need appropriate permissions to View Identity Access Management Account Settings.
To manually set the password policy with a minimum length, use the following command:

. Log in to the AWS Management Console as an * IAM user* at https://console.aws.amazon.com/iam/.

. Navigate to * IAM Services*.

. On the Left Pane click * Account Settings*.

. Select *Enable password expiration *.

. For * Password expiration period (in days)" enter * 90* or less.

. Click * Apply password policy*.


* CLI Command* 


Change the password policy using CLI command:
[,bash]
----
aws iam update-account-password-policy --max-password-age 90
----

////

### Fix - Buildtime


*Terraform* 


[source,go]
----
resource "aws_iam_account_password_policy" "strict" {
  ...
+  max_password_age               = 89 # greater than 0, less than 90
}
----


---

## AWS IAM policy attached to users

**Prisma Cloud Policy ID:** 2b7e07ba-56c8-42db-8db4-a4b65f5066c4

**Checkov ID:** CKV_AWS_40

**Severity:** LOW

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies IAM policies attached to user. By default, IAM users, groups, and roles have no access to AWS resources. IAM policies are the means by which privileges are granted to users, groups, or roles. It is recommended that IAM policies be applied directly to groups but not users.

### Fix - Buildtime


*Terraform*

To fix this issue, ensure that IAM policies are not directly attached to users. Instead, attach the policies to groups or roles.

Example:

[source,go]
----
resource "aws_iam_policy_attachment" "fail" {
  name       = "example"
  policy_arn = "aws_iam_policy.policy.arn"

-  users = ["example"]
}
----


*CloudFormation* 


* *Resource:* AWS::IAM::Policy
* *Arguments:* Properties.Users


[source,yaml]
----
{
 "Resources:
  ExamplePolicy:
    Type: 'AWS::IAM::Policy'
    Properties:
      ...
-     Users:
-       - example_user",
}
----


---

## AWS IAM policies that allow full administrative privileges are created

**Prisma Cloud Policy ID:** 2a28f982-ed75-48b0-9e50-f6fccd015335

**Checkov ID:** CKV_AWS_1

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,Serverless,TerraformPlan

### Description

IAM policies are the means by which privileges are granted to users, groups, and roles.
Standard security practice is to grant _least privilege_ this is granting only the permissions required to perform a task.
Providing full administrative may expose resources to potentially unwanted actions.
We recommend:

* You determine what users need to do, then craft policies allowing them to perform only those tasks.
* You do not allow all users full administrative privileges.
* You start with a minimum set of permissions and grant additional permissions as necessary.
* IAM policies that have a statement with Effect: Allow with Action: * over Resource: * are removed.

### Fix-Buildtime

*Terraform*

*Resource: aws_iam_policy_document* 

[source,go]
----
data "aws_iam_policy_document" "fail" {
  version = "2012-10-17"

  statement {
    effect = "Allow"
    actions = [
-      "*"
+      "s3:Describe*"
    ]
    resources = [
      "*",
    ]
  }
}
----

*Serverless*


[source,yaml]
----
functions:
  myFunc:
    ...
    iamRoleStatements:
      - Effect: Allow
        Action:
-          - "*"
+          - "s3:Describe*"
        Resource:
          - "*"
----

---

## AWS GitHub Actions OIDC authorization policies allow for unsafe claims or claim order

**Prisma Cloud Policy ID:** dd4e61fb-13ae-4691-bc7c-3d98c3c0957a

**Checkov ID:** CKV_AWS_358

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether AWS IAM policies using GitHub Actions OIDC authorization are configured with potentially unsafe claims or claim orders. Misconfigured claims can lead to security vulnerabilities by allowing unauthorized access or unsafe token usage, potentially resulting in privilege escalation or abuse.

Specifically, the policy checks for:

* Missing or invalid conditions on the `sub` variable.
* Wildcard values or generic claims that could be abused.
* Unsafe claim formats or orders in the `sub` variable.

### Fix - Buildtime


*Terraform* 


* *Resource: aws_iam_policy_document*
* *Argument: principals, condition* 

To mitigate this issue, ensure the `condition` in the `aws_iam_policy_document` resource:

- Avoids wildcards (`*`) or unsafe claim structures
- Ensures claims follow safe and restricted formats. Abusable claims include: "workflow", "environment", "ref", "context", "head_ref", "base_ref"
- Uses a specific repository reference.

Example:

[source,go]
----
data "aws_iam_policy_document" "example" {
  version = "2012-10-17"

  statement {
    effect = "Allow"
    action = [
      "sts:AssumeRoleWithWebIdentity"
    ]
    principals {
      identifiers = ["arn:aws:iam::123456123456:oidc-provider/token.actions.githubusercontent.com"]
      type        = "Federated"
    }

    condition {
      test     = "StringEquals"
-      values   = ["*"]
+      values = ["repo:myOrg/myRepo:*"]
      variable = "token.actions.githubusercontent.com:sub"
    }
  }
}
----



---

## AWS IAM policy documents allow * (asterisk) as a statement's action

**Prisma Cloud Policy ID:** 43727ea1-1037-4398-be4a-f07e3eff716c

**Checkov ID:** CKV_AWS_63

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy ensures that IAM policy documents do not allow "*" as a statement's actions. Allowing "*" in the actions of an IAM policy grants permissions to all actions, which can lead to potential security risks and unauthorized access. This policy checks whether any IAM policy documents contain statements with `"Action": "*"`, which should be avoided.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_iam_policy
* *Arguments:* policy - (Required) The policy document.

This is a JSON formatted string.
For more information about building AWS IAM policy documents with Terraform, see the AWS IAM Policy Document Guide.


[source,go]
----
resource "aws_iam_policy" "policy" {
  name        = "test_policy"
  path        = "/"
  description = "My test policy"

  policy = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Action": [
-        "*"
      ],
      "Effect": "Allow",
      "Resource": "*"
    }
  ]
}
EOF
}
----


*CloudFormation*

To fix this issue, ensure that the IAM policy statements do not use "*" in the actions. Instead, specify the specific actions that are required.

Example:

[source,yaml]
----
Resources:
  MyIAMRole:
    Type: AWS::IAM::Role
    Properties:
      ...
      Policies:
        - PolicyName: "example-policy"
          PolicyDocument:
            Version: "2012-10-17"
            Statement:
              - Effect: "Allow"
                Action:
-                  - "*"
                Resource:
                  - "arn:aws:s3:::example-bucket"
                  - "arn:aws:s3:::example-bucket/*"
----


---

## AWS IAM password policy does not have an uppercase character

**Prisma Cloud Policy ID:** 31626ca9-f659-4d25-9d88-fa32262bbba7

**Checkov ID:** CKV_AWS_15

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Password policies are used to enforce the creation and use of password complexity.
Your IAM password policy should be set for passwords to require the inclusion of different character types.
The password policy should enforce passwords contain at least one uppercase letter, this increases security, especially from a brute force attack.

////

### Fix - Runtime


* AWS Console* 


To change the password policy in the AWS Console you will need appropriate permissions to View Identity Access Management Account Settings.
To manually set the password policy with a minimum length, follow these steps:

. Log in to the AWS Management Console as an * IAM user* at https://console.aws.amazon.com/iam/.

. Navigate to * IAM Services*.

. On the Left Pane click * Account Settings*.

. Select * Requires at least one uppercase letter*.

. Click * Apply password policy*.


* CLI Command* 


To change the password policy, use the following command:
[,bash]
----
aws iam update-account-password-policy --require-uppercase-characters
----
////

### Fix - Buildtime


*Terraform* 




* *Resource:* 
* *Argument: require_uppercase_characters* 



////
[source,go]
----
{
 "",

}
----
////

NOTE: All commands starting with *aws iam update-account-password-policy* can be combined into a single command.


---

## AWS IAM password policy does not have a lowercase character

**Prisma Cloud Policy ID:** ef7c537b-72eb-42a7-bab7-cb2d22c76a0d

**Checkov ID:** CKV_AWS_11

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Password policies are used to enforce the creation and use of password complexity.
Your IAM password policy should be set for passwords to require the inclusion of different character types.
The password policy should enforce passwords contain at least one lowercase letter, this increases security, especially from a brute force attack.

////

### Fix - Runtime


* AWS Console* 


To change the password policy in the AWS Console you will need appropriate permissions to View Identity Access Management Account Settings.
To manually set the password policy with a minimum length, follow these steps:

. Log in to the AWS Management Console as an * IAM user* at https://console.aws.amazon.com/iam/.

. Navigate to * IAM Services*.

. On the Left Pane click * Account Settings*.

. Select * Requires at least one lowercase letter*.

. Click * Apply password policy*.


* CLI Command* 


To change the password policy, use the following command:
[,bash]
----
aws iam update-account-password-policy --require-lowercase-characters
----
////

### Fix - Buildtime


*Terraform* 

[source,text]
----
resource "aws_iam_account_password_policy" "strict" {
  ...
+  require_lowercase_characters   = true
}
----



---

## AWS IAM password policy does not have a symbol

**Prisma Cloud Policy ID:** fd4dae57-509e-4374-96d3-e136821fc3f3

**Checkov ID:** CKV_AWS_14

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Password policies are used to enforce the creation and use of password complexity.
Your IAM password policy should be set for passwords to require the inclusion of different character types.
The password policy should enforce passwords contain at least one symbol, this increases security, especially from a brute force attack.

////

### Fix - Runtime


* AWS Console* 


To change the password policy in the AWS Console you will need appropriate permissions to View Identity Access Management Account Settings.
go To manually set the password policy with a minimum length, follow these steps:

. Log in to the AWS Management Console as an * IAM user* at https://console.aws.amazon.com/iam/.

. Navigate to * IAM Services*.

. On the Left Pane click * Account Settings*.

. Select * Require at least one non-alphanumeric character*.

. Click * Apply password policy*.


* CLI Command* 


To change the password policy, use the following command:
[,bash]
----
aws iam update-account-password-policy --require-symbols
----
////

### Fix - Buildtime


*Terraform* 

[source,go]
----
resource "aws_iam_account_password_policy" "strict" {
  ...
+  require_symbols                = true
}
----


---

## AWS IAM password policy does not have a number

**Prisma Cloud Policy ID:** 9a5813af-17a3-4058-be13-588ea00b4bfa

**Checkov ID:** CKV_AWS_12

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Password policies are used to enforce the creation and use of password complexity.
Your IAM password policy should be set for passwords to require the inclusion of different character types.
The password policy should enforce passwords contain at least one number, this increases security, especially from a brute force attack.

////

### Fix - Runtime


* AWS Console* 


To change the password policy in the AWS Console you will need appropriate permissions to View Identity Access Management Account Settings.
To manually set the password policy with a minimum length, follow these steps:

. Log in to the AWS Management Console as an * IAM user* at https://console.aws.amazon.com/iam/.

. Navigate to * IAM Services*.

. On the Left Pane click * Account Settings*.

. Select * Require at least one number*.

. Click * Apply password policy*.


* CLI Command* 


To change the password policy, use the following command:
[,bash]
----
aws iam update-account-password-policy --require-numbers
----

NOTE:
====
All commands starting with * aws iam update-account-password-policy* can be combined into a single command.
====
////

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_iam_account_password_policy" "strict" {
  ...
+  require_numbers                = true
}
----


---

## AWS IAM password policy does not have a minimum of 14 characters

**Prisma Cloud Policy ID:** 168bfaa0-8c1d-427e-bfa8-4d96d82e3d83

**Checkov ID:** CKV_AWS_10

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Password policies are used to enforce the creation and use of password complexity.
Your IAM password policy should be set for passwords to require the inclusion of different character types.
The password policy should enforce passwords contain a minimum of 14 characters, this increases security, especially from a brute force attack.

////

### Fix - Runtime


* AWS Console* 


To change the password policy in the AWS Console you will need appropriate permissions to View Identity Access Management Account Settings.
To manually set the password policy with a minimum length, follow these steps:

. Log in to the AWS Management Console as an * IAM user* at https://console.aws.amazon.com/iam/.

. Navigate to * IAM Services*.

. On the Left Pane click * Account Settings*.

. Set * Minimum password length* to 14 or greater.

. Click * Apply password policy*.


* CLI Command* 


To change the password policy, use the following command:
[,bash]
----
aws iam update-account-password-policy --minimum-password-length 14
----

NOTE: All commands starting with * aws iam update-account-password-policy* can be combined into a single command.

////

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "aws_iam_account_password_policy" "strict" {
  ...
+  minimum_password_length        = 14
}
----


---

## AWS CloudTrail is not enabled with multi trail and not capturing all management events

**Prisma Cloud Policy ID:** 05befc8b-c78a-45e9-98dc-c7fbaef580e7

**Checkov ID:** CKV_AWS_67

**Severity:** INFO

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies the AWS accounts which do not have a CloudTrail with multi trail enabled and capturing all management events. AWS CloudTrail is a service that enables governance, compliance, operational & risk auditing of the AWS account. It is a compliance and security best practice to turn on CloudTrail across different regions to get a complete audit trail of activities across various services.

NOTE: If you have Organization Trail enabled in your account, this policy can be disabled, or alerts generated for this policy on such an account can be ignored; as Organization Trail by default enables trail log for all accounts under that organization.

### Fix - Buildtime


*CloudFormation* 


To fix this issue, ensure that the `IsMultiRegionTrail` property in the `AWS::CloudTrail::Trail` resource is set to `true`.


[source,yaml]
----
 Resources: 
  MyTrail:
    Type: AWS::CloudTrail::Trail
    Properties: 
      ...
+     IsMultiRegionTrail: True
----

*Terraform* 


To fix this issue, ensure that the `is_multi_region_trail` property in the `aws_cloudtrail` resource is set to `true`.


[source,go]
----
resource "aws_cloudtrail" "foobar" {
  ...
+ is_multi_region_trail = true
}
----


---

## AWS CloudWatch Log groups not configured with definite retention days

**Prisma Cloud Policy ID:** 2ec595da-49df-4802-87eb-2b3b92786bcf

**Checkov ID:** CKV_AWS_66

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Enabling CloudWatch retention establishes how long log events are kept in AWS CloudWatch Logs.
Retention settings are assigned to CloudWatch log groups and the retention period assigned to a log group is applied to their log streams.
Any data older than the current retention setting is deleted automatically.
You can change the log retention for each log group at any time.
Log data is stored in CloudWatch Logs indefinitely by default, l.
This may incur high unexpected costs, especially when combined with other forms of logging.
We recommend you configure how long to store log data for in a log group to balance cost with compliance retention requirements.

////

### Fix - Runtime


* AWS Console* 


Procedure:

. Log in to the AWS Management Console at [https://console.aws.amazon.com/].

. Open the https://console.aws.amazon.com/cloudwatch/ [Amazon CloudWatch console].

. In the navigation pane, choose* Log Groups**.

. Find the log group to update.

. In the * Expire Events After* column for that log group, choose the current retention setting, such as Never Expire.

. In * Edit Retention*, for Retention, choose a log retention value, then click * Ok*.


* CLI Command* 


Sets the retention of the specified log group.
A retention policy allows you to configure the number of days for which to retain log events in the specified log group.


[source,shell]
----
{
 "  put-retention-policy
--log-group-name & lt;value>
--retention-in-days & lt;value>
[--cli-input-json & lt;value>]
[--generate-cli-skeleton & lt;value>]
",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_cloudwatch_log_group
* *Arguments:* retention_in_days - (Optional) Specifies the number of days you want to retain log events in the specified log group.
Possible values are: 1, 3, 5, 7, 14, 30, 60, 90, 120, 150, 180, 365, 400, 545, 731, 1827, 3653, and 0.
If you select 0, the events in the log group are always retained and never expire.


[source,go]
----
resource "aws_cloudwatch_log_group" "example" {
  ...
  name = "example"
+ retention_in_days = 90
}
----


*CloudFormation* 


* *Resource:* aws_cloudwatch_log_group
* *Arguments:* Properties.RetentionInDays - (Optional) Specifies the number of days you want to retain log events in the specified log group.
Possible values are: 1, 3, 5, 7, 14, 30, 60, 90, 120, 150, 180, 365, 400, 545, 731, 1827, 3653, and 0.
If you select 0, the events in the log group are always retained and never expire.


[source,yaml]
----
Resources: 
  logGroup:
    Type: AWS::Logs::LogGroup
    Properties: 
      ...
+     RetentionInDays: 90
----


---

## API Gateway does not have X-Ray tracing enabled

**Prisma Cloud Policy ID:** 00eb12be-f74f-4c18-b80b-4720bbfc5f69

**Checkov ID:** CKV_AWS_73

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

When an API Gateway stage has the active tracing feature enabled, Amazon API Gateway service automatically samples API invocation requests based on the sampling algorithm specified by AWS X-Ray.
With tracing enabled X-Ray can provide an end-to-end view of an entire HTTP request.
You can use this to analyze latencies in APIs and their backend services.

////

### Fix - Runtime


* AWS Console* 



. Log in to the AWS Management Console at [https://console.aws.amazon.com/].

. Open the https://console.aws.amazon.com/apigateway [Amazon API Gateway console].

. In the APIs pane, choose the API, and then click * Stages*.

. In the * Stages **pane, choose the name of the stage.

. In the * Stage Editor** pane, choose the * Logs/Tracing* tab.

. To enable active X-Ray tracing, choose * Enable X-Ray Tracing* under X-Ray Tracing.


* CLI Command* 




[source,shell]
----
{
 "aws apigateway create-stage \\
    --rest-api-id {rest-api-id} \\
    --stage-name {stage-name} \\
    --deployment-id {deployment-id} \\
    --region {region} \\
    --tracing-enabled=true
",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_api_gateway_stage
* *Arguments:* xray_tracing_enabled - (Optional) Whether active tracing with X-ray is enabled.
Defaults to false.


[source,go]
----
{
 "resource "aws_api_gateway_stage" "test" {
  ...
  stage_name    = "prod"
+ xray_tracing_enabled = true
  ...
}

",
 
}
----


*CloudFormation* 


* *Resource:* AWS::ApiGateway::Stage
* *Arguments:* Properties.TracingEnabled


[source,yaml]
----
{
 "Resources:
  MyStage:
    Type: AWS::ApiGateway::Stage
    Properties:
      ...
+     TracingEnabled: true
      ...",
       
}
----


---

## Global Accelerator does not have Flow logs enabled

**Prisma Cloud Policy ID:** 3c2e68e0-bf05-48ac-b3e6-0470bb9fffa0

**Checkov ID:** CKV_AWS_75

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Global Accelerator is a networking service that sends traffic through AWS's global network enabling global access to your web apps.
Flow logs allow capturing information about the IP address traffic going to and from network interfaces in the AWS Global Accelerator.
Flow log data is published to Amazon S3, where it can be retrieved and viewed.
Flow logs enable troubleshooting if specific traffic is not reaching an endpoint, helping you to diagnose overly restrictive security group rules.
It can also be used to monitor the traffic that is reaching endpoints in a VPC and establish if they should be receiving that traffic.

////

### Fix - Runtime


* CLI Command* 



. Create an S3 bucket for your flow logs.

. Add an IAM policy for the AWS user who is enabling the flow logs.

. Run the following commands, with the S3 bucket name and prefix that you want to use for your log files:
+

[source,shell]
----
{
 "aws globalaccelerator update-accelerator-attributes 
       --accelerator-arn arn:aws:globalaccelerator::012345678901:accelerator/1234abcd-abcd-1234-abcd-1234abcdefgh 
       --region us-west-2
       --flow-logs-enabled
       --flow-logs-s3-bucket s3-bucket-name 
       --flow-logs-s3-prefix s3-bucket-prefix",
}
----
////

### Fix - Buildtime


*Terraform* 



* *Resource:* aws_globalaccelerator_accelerator
* *Arguments:* flow_logs_enabled - (Optional) Indicates whether flow logs are enabled.


[source,go]
----
resource "aws_globalaccelerator_accelerator" "example" {
  name            = "Example"
  ip_address_type = "IPV4"
  enabled         = true

  attributes {
+    flow_logs_enabled   = true
+    flow_logs_s3_bucket = "example-bucket"
+    flow_logs_s3_prefix = "flow-logs/"
  }
}
----


---

## API Gateway does not have access logging enabled

**Prisma Cloud Policy ID:** ee1d5c78-3a80-4fa3-b3c7-01eece8e7b63

**Checkov ID:** CKV_AWS_76

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Enabling the custom access logging option in API Gateway allows delivery of custom logs to CloudWatch Logs, which can be analyzed using CloudWatch Logs Insights.
Using custom domain names in Amazon API Gateway allows insights into requests sent to each custom domain name.
If there is more than one custom domain name mapped to a single API, understanding the quantity and type of requests by domain name may help understand request patterns.

////

### Fix - Runtime


* AWS Console* 


Procedure:

. Log in to the AWS Management Console at [https://console.aws.amazon.com/].

. Open the https://console.aws.amazon.com/apigateway/ [Amazon API Gateway console].

. Find the Stage Editor for your API.

. On the * Stage Editor* pane, choose the * Logs/Tracing* tab.

. On the Logs/Tracing tab, under CloudWatch Settings, do the following to enable execution logging.

. Select the * Enable CloudWatch Logs* check box.

. For Log level, choose * INFO **to generate execution logs for all requests.
+
Or, choose * ERROR **to generate execution logs only for requests to your API that result in an error.

. Select the Log full requests/responses data check box for a REST API.
+
Or, select the Log full message data check box for a WebSocket API.

. Under * Custom Access Logging*, select the Enable Access Logging check box.

. For * Access Log Destination ARN*, enter the ARN of a CloudWatch log group or an Amazon Kinesis Data Firehose stream.

. Enter a Log Format.
+
For guidance, you can choose CLF, JSON, XML, or CSV to see an example in that format.

. Click * Save Changes*.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_api_gateway_stage
* *Arguments:* access_log_settings - (Optional) Enables access logs for the API stage.


[source,go]
----
resource "aws_api_gateway_stage" "test" {
  ...
  stage_name    = "prod"
+ access_log_settings {
+   destination_arn = "${aws_cloudwatch_log_group.example.arn}"
+   format          = "..."  
+  }
  ...
}
----


*CloudFormation* 


* *Resource:* AWS::ApiGateway::Stage
* *Arguments:* Properties.AccessLogSettings.DestinationArn


[source,yaml]
----
Resources:
  MyStage:
    Type: AWS::ApiGateway::Stage
    Properties:
      ...
      AccessLogSetting:
        DestinationArn: 'arn:aws:logs:us-east-1:123456789:log-group:example-log-group'
        Format: "..."
        ...
----


---

## Amazon MSK cluster logging is not enabled

**Prisma Cloud Policy ID:** 24e0785e-0e5e-43db-95d3-3744d810d98b

**Checkov ID:** CKV_AWS_80

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Amazon MSK enables you to build and run applications that use Apache Kafka to process streaming data.
It also provides a control-plane for advanced operations, for example, creating, updating, and deleting clusters.
Consistent cluster logging helps you determine if a  request was made with root or AWS Identity and Access Management (IAM) user credentials and whether the request was made with temporary security credentials for a role or federated user.

////

### Fix - Runtime


* AWS Console* 


* New Cluster*:

. Log in to the AWS Management Console at [https://console.aws.amazon.com/].

. Open the https://console.aws.amazon.com/msk/ [Amazon MSK console].

. Go to * Broker Log Delivery* in the * Monitoring **section.

. Specify the destinations to which you want Amazon MSK to deliver your broker logs.
+
* Existing Cluster*:

. In the https://console.aws.amazon.com/msk/ [Amazon MSK console] choose the cluster from your list of clusters.

. Go to the *Details **tab.
+
Scroll down to the * Monitoring * section and click * Edit*.

. Specify the destinations to which you want Amazon MSK to deliver your broker logs.


* CLI Command* 


When you use the https://docs.aws.amazon.com/cli/latest/reference/kafka/create-cluster.html [create-cluster] or the https://docs.aws.amazon.com/cli/latest/reference/kafka/update-monitoring.html [update-monitoring] commands, you can optionally specify the logging-info parameter and pass to it a JSON structure.
In this JSON, all three destination types are optional.


[source,json]
----
{
 "{
  "BrokerLogs": {
    "S3": {
      "Bucket": "ExampleBucketName",
      "Prefix": "ExamplePrefix",
      "Enabled": true
    },

    "Firehose": {
      "DeliveryStream": "ExampleDeliveryStreamName",
      "Enabled": true
    },

    "CloudWatchLogs": {
      "Enabled": true,
      "LogGroup": "ExampleLogGroupName"
    }

  }
}

",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_msk_cluster
* *Arguments:* logging_info - (Optional) Configuration block for streaming broker logs to Cloudwatch/S3/Kinesis Firehose.

See below.


[source,go]
----
resource "aws_msk_cluster" "example" {
  cluster_name           = "example"
  ...
+  logging_info {
+    broker_logs {
+      cloudwatch_logs {
+        enabled   = true
+        log_group = aws_cloudwatch_log_group.test.name
      }
----


*CloudFormation* 


* *Resource:* AWS::MSK::Cluster
* *Argument:* LoggingInfo.
Configure your MSK cluster to send broker logs to different destination types.
This is a container for the configuration details related to broker logs.


[source,go]
----
{
  "Type" : "AWS::MSK::Cluster",
  "Properties" : {
      ...
+    "LoggingInfo" : {
+      "BrokerLogs" : {
+        "CloudWatchLogs" : CloudWatchLogs,
+        "Firehose" : Firehose,
+        "S3" : S3
      }
    }
  }
}
----


---

## AWS DocumentDB logging is not enabled

**Prisma Cloud Policy ID:** 0c7e0ca3-8c29-43a8-831b-b561ffb5d996

**Checkov ID:** CKV_AWS_85

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy ensures that Amazon DocumentDB (DocDB) clusters have logging enabled. Enabling logging helps you monitor and troubleshoot your DocDB clusters by providing visibility into database activity and operations. This policy checks whether the `EnableCloudwatchLogsExports` property includes the required log types (`profiler` and/or `audit`).

### Fix - Buildtime


*Terraform*

To fix this issue, ensure that the `enabled_cloudwatch_logs_exports` property in the `aws_docdb_cluster` resource includes one or both of the required log types (`profiler` and/or `audit`).

Example:

[source,hcl]
----
resource "aws_docdb_cluster" "example" {
  ...
  enabled_cloudwatch_logs_exports = ["profiler", "audit"]
  ...
}
----


*CloudFormation*

To fix this issue, ensure that the `EnableCloudwatchLogsExports` property in the `AWS::DocDB::DBCluster` resource includes one or both of the required log types (`profiler` and/or `audit`).

Example:

[source,json]
----
{
  "Resources": {
    "MyDocDBCluster": {
      "Type": "AWS::DocDB::DBCluster",
      "Properties": {
        "DBClusterIdentifier": "example-cluster",
        "EnableCloudwatchLogsExports": ["profiler", "audit"],
        ...
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyDocDBCluster:
    Type: AWS::DocDB::DBCluster
    Properties:
      DBClusterIdentifier: example-cluster
      EnableCloudwatchLogsExports:
        - profiler
        - audit
      ...
----

---

## AWS CloudTrail log validation is not enabled in all regions

**Prisma Cloud Policy ID:** 38e3d3cf-b694-46ec-8bd2-8f02194b5040

**Checkov ID:** CKV_AWS_36

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

CloudTrail log file validation creates a digitally signed digest file containing a hash of each log that CloudTrail writes to S3.
These digest files can be used to determine whether a log file was changed, deleted, or unchanged after CloudTrail delivered the log.
It is recommended that file validation be enabled on all CloudTrails.
We recommend enabling log file validation to provide additional integrity checking of CloudTrail logs.

////

### Fix - Runtime


* AWS Console* 


To enable log file validation on a given trail, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/iam/ [IAM console].

. On the left navigation pane, click * Trails*.

. Select the target trail.

. Navigate to the * S3* section, click the edit icon (pencil).

. Click * Advanced*.

. In the * Enable log file validation* section, select * Yes*.

. Click * Save*.


* CLI Command* 


To enable log file validation on an AWS CloudTrail, use the following command:
[,bash]
----
aws cloudtrail update-trail
--name & lt;trail_name>
--enable-log-file-validation
----
----
To start periodic validation of logs using these digests, use the following command:
[,bash]
----
----
aws cloudtrail validate-logs
--trail-arn & lt;trail_arn>
--start-time & lt;start_time>
--end-time & lt;end_time>
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_cloudtrail
* *Arguments:* enable_log_file_validation - (Optional) Specifies whether log file integrity validation is enabled.
Defaults to false.


[source,go]
----
----
{
 "resource "aws_cloudtrail" "trail_1" {
  ...
  name                          = "terraform.env-trail-01"
+ enable_log_file_validation    = true
}

",
 
}
----


*CloudFormation* 


* *Resource:* AWS::CloudTrail::Trail
* *Arguments:* Properties.EnableLogFileValidation


[source,yaml]
----
----
{
 " Resources: 
   myTrail: 
      Type: AWS::CloudTrail::Trail
      Properties: 
        ...
+       EnableLogFileValidation: True",
       
}
----


---

## AWS CloudFront distribution with access logging disabled

**Prisma Cloud Policy ID:** 4a719209-0c06-4f42-a33e-9f0107a76fa9

**Checkov ID:** CKV_AWS_86

**Severity:** INFO

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Cloudfront access logs contain detailed information (requested object name, date and time of the access, client IP, access point, error code, etc) about each request made for your web content.
This information can be extremely useful during security audits, or as input data for various analytics/reporting tools.
Pairing with Lambda and WAF logs could help expedite a response process and possibly enable blocking requests coming from IP addresses that generate multiple errors.
These spikes in errors could possibly indicate they were made by attackers trying to find vulnerabilities within your web application.

////

### Fix - Runtime


* AWS Cloud Front Console Procedure:* 



. Log in to the AWS Management Console at [https://console.aws.amazon.com/].

. Open the https://console.aws.amazon.com/cloudfront/home [AMazon CloudFront console].

. Select a * CloudFront Distribution* that is missing access logging.

. From the menu, click * Distribution Settings*  to get into the configuration page.

. From the * General* tab on the top menu, click * Edit*.

. In * Distribution Settings* tab scroll down and verify the * Logging* feature configuration status.
+
If Logging is Off then it cannot create log files that contain detailed information about every user request that CloudFront receives.

. Click * ON* to initiate the Logging feature of CloudFront to log all viewer requests for files in your distribution.


* CLI Command* 



. Create an S3 bucket to store your access logs.

. Create a JSON file to enable logging and set an S3 bucket location to configure a destination for logs files.
+

[source,json]
----
{
 "    {
      "ETag": "ETAGID001",
      "DistributionConfig": {
          ...
          "Logging": {
            "Bucket": "cloudfront-logging.s3.amazonaws.com",
            "Enabled": true,
          },

        }
      }

    }
  ",

}
----

. Run update-distribution to update your distribution with your distribution id, the path of the configuration file, and your etag.
+

[source,shell]
----
{
 "    aws cloudfront update-distribution
        --id ID000000000000
        --distribution-config logging.json
        --if-match ETAGID001",
       
}
----
////

### Fix - Buildtime


*Terraform* 



* *Resource:* aws_cloudfront_distribution
* *Arguments:* logging_config (Optional) - The logging configuration that controls how logs are written to your distribution (maximum one).


[source,go]
----
resource "aws_cloudfront_distribution" "s3_distribution" {
  ...
  default_root_object = "index.html"
+ logging_config {
+   bucket          = "mylogs.s3.amazonaws.com"
    ...
  }
}
----


*CloudFormation* 



* *Resource:* AWS::CloudFront::Distribution
* *Arguments:* Properties.DistributionConfig.Logging/Bucket


[source,yaml]
----
Resources:
  MyCloudFrontDistribution:
    Type: 'AWS::CloudFront::Distribution'
    Properties:
        ...
      DistributionConfig:
        ...
+       Logging:
+         Bucket: myawslogbucket.s3.amazonaws.com
----


---

## AWS config is not enabled in all regions

**Prisma Cloud Policy ID:** 706ba56f-78d7-4bd6-ad76-f716914e0b63

**Checkov ID:** CKV_AWS_121

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

AWS Config is a web service that performs the configuration management of supported AWS resources within your account and delivers log files to you.
The recorded information includes: the configuration item (AWS resource), relationships between configuration items (AWS resources), and any configuration changes between resources.
The AWS configuration item history captured by AWS Config enables security analysis, resource change tracking, and compliance auditing.
We recommend you enable AWS Config in all regions.

////

### Fix - Runtime


* AWS Console* 


To implement AWS Config configuration using the AWS Management Console, follow these steps:

. Log in to the AWS Management Console at [https://console.aws.amazon.com/].

. At the top right of the console select the _region_ you want to focus on.

. Click * Services*.

. Click * Config*.

. Define which resources you want to record in the selected region.
+
Include global resources (IAM resources).

. Select an _S3 bucket_ in the same account, or in another managed AWS account.

. Create an _SNS Topic_ from the same AWS account, or from another managed AWS account.


* CLI Command* 


To change the policy using the following steps and commands:

. Ensure there is an appropriate S3 bucket, SNS topic, and IAM role per the AWS Config Service prerequisites.

. Set up the configuration recorder:
+
[,bash]
----
aws configservice subscribe
--s3-bucket my-config-bucket
--sns-topic arn:aws:sns:us-east-1:012345678912:my-config-notice
--iam-role arn:aws:iam::012345678912:role/myConfigRole
----

. Start the configuration recorder:
[,bash]
----
start-configuration-recorder
--configuration-recorder-name & lt;value>
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_config_configuration_aggregator
* *Arguments:* all_regions


[source,go]
----
resource "aws_config_configuration_aggregator" "organization" {
  name = "example"
  account_aggregation_source {
    account_ids  = ["123456789012"]
+   all_regions  = true
  }
----


---

## AWS CloudTrail logs are not encrypted using Customer Master Keys (CMKs)

**Prisma Cloud Policy ID:** c2b84f89-7ec8-473e-a6af-404feeeb96c5

**Checkov ID:** CKV_AWS_35

**Severity:** INFO

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Checks to ensure that CloudTrail logs are encrypted. AWS CloudTrail is a service that enables governance, compliance, operational & risk auditing of the AWS account. It is a compliance and security best practice to encrypt the CloudTrail data since it may contain sensitive information.

### Fix - Buildtime


*Terraform*

To fix this issue, ensure that the `kms_key_id` property in the `aws_cloudtrail` resource is set to a valid KMS key ID or ARN.

Example:

[source,go]
----
resource "aws_cloudtrail" "example" {
  ...
+  kms_key_id = "arn:aws:kms:us-west-2:123456789012:key/example-key-arn"
}
----


*CloudFormation* 

To fix this issue, ensure that the `KMSKeyId` property in the `AWS::CloudTrail::Trail` resource is set to a valid KMS key ID or ARN.

[source,yaml]
----
Resources:
    myTrail: 
    Type: AWS::CloudTrail::Trail
        Properties: 
            ...
+           KMSKeyId: alias/MyAliasName
----


---

## AWS Customer Master Key (CMK) rotation is not enabled

**Prisma Cloud Policy ID:** 497f7e2c-b702-47c7-9a07-f0f6404ac896

**Checkov ID:** CKV_AWS_7

**Severity:** INFO

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

AWS Key Management Service (KMS) allows customers to rotate the backing key.
This is where key material is stored within the KMS, and tied to the key ID of the Customer Created customer master key (CMK).
The backing key is used to perform cryptographic operations such as encryption and decryption.
Automated key rotation currently retains all prior backing keys, allowing decryption of encrypted data to take place transparently.
We recommend you enable CMK key rotation to help reduce the potential impact of a compromised key.
Data encrypted with a new key cannot be accessed with a previous key, that may have been exposed.

////

### Fix - Runtime


* AWS Console* 


Procedure:

. Log in to the AWS Management Console at [https://console.aws.amazon.com/].

. Open the https://console.aws.amazon.com/kms/home [Amazon KMS console].

. In the left navigation pane, select * customer managed keys*.

. Select the customer master key (CMK) in scope.

. Navigate to the * Key Rotation* tab.

. Select * Rotate this key every year*.

. Click * Save*.


* CLI Command* 


Change the policy to enable key rotation using CLI command:
[,bash]
----
aws kms enable-key-rotation --key-id & lt;kms_key_id>
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_kms_key
* *Arguments:* enable_key_rotation - (Optional) Specifies whether key rotation is enabled.
Defaults to false.


[source,go]
----
resource "aws_kms_key" "kms_key_1" {
  ...
  is_enabled              = true
+ enable_key_rotation    = true
}
----


*CloudFormation* 


* *Resource:* `AWS::KMS::Key`
* *Attribute*: `EnableKeyRotation` - (Optional) Specifies whether key rotation is enabled.
Defaults to false.


[source,yaml]
----
Type: AWS::KMS::Key
Properties: 
  ...
+ EnableKeyRotation: true0
----


---

## AWS VPC Flow Logs not enabled

**Prisma Cloud Policy ID:** 49f4760d-c951-40e4-bfe1-08acaa17672a

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

VPC Flow Logs is a feature that enables you to capture information about the IP traffic going to and from network interfaces in your VPC.
After you have created a flow log, you can view and retrieve its data in Amazon CloudWatch Logs.
VPC Flow Logs provide visibility into network traffic that traverses the VPC.
We recommend that VPC Flow Logs are enabled for packet Rejects for VPCs to help detect anomalous traffic and insight during security workflows.

### Fix - Runtime


*AWS Console* 


To determine if the VPC Flow logs is enabled, follow these steps:

. Log in to the AWS Management Console at [https://console.aws.amazon.com/]

. Select *Services*.

. Select *VPC*.

. In the left navigation pane, select *Your VPCs*.

. Select a *VPC*.

. In the right pane, select the *Flow Logs* tab.

. If no Flow Log exists, click *Create Flow Log*.

. Set *Filter* to *Reject*.

. Enter a *Role* and *Destination Log Group*.

. Click *Create Log Flow*.

. Click *CloudWatch Logs Group*.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_flow_log + aws_vpc
* *Arguments:* vpc_id (of aws_flow_log)


[source,go]
----
resource "aws_flow_log" "example" {
  iam_role_arn    = "arn"
  log_destination = "log"
  traffic_type    = "ALL"
+ vpc_id          = aws_vpc.ok_vpc.id
}

resource "aws_vpc" "ok_vpc" {
  cidr_block = "10.0.0.0/16"
}
----


---

## AWS Security Group allows all traffic on SSH port (22)

**Prisma Cloud Policy ID:** 617b9138-584b-4e8e-ad15-7fbabafbed1a

**Checkov ID:** CKV_AWS_24

**Severity:** INFO

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Security groups are stateful and provide filtering of ingress/egress network traffic to AWS resources.
We recommend that security groups do not allow unrestricted ingress access to port 22.
Removing unfettered connectivity to remote console services, such as SSH, reduces a server's exposure to risk.

////

### Fix - Runtime


* AWS Console* 


To implement the prescribed state, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/vpc/ [Amazon VPC console].

. In the left pane, click * Security Groups*.

. For each security group, perform the following:  a) Select the _security group_.
+
b) Click * Inbound Rules*.
+
c) Identify the rules to be removed.
+
d) Click * X* in the Remove column.

. Click * Save*.


* CLI Command* 



. Review the rules for an existing security group (Replacing the security group ID and region).
+

[source,shell]
----
{
 "aws ec2 describe-security-groups
--group-ids sg-xxxxxxxxxxxxxxxxx
--region us-east-1",
}
----

. Review and EC2 instances using the security group.
+

[source,shell]
----
{
 "aws ec2 describe-instances
--filters Name=instance.group-id,Values=sg-xxxxxxxxxxxxxxxxx
--region us-east-1",
       
}
----
////

### Fix - Buildtime


*Terraform* 



* *Resource:* aws_security_group


[source,go]
----
resource "aws_security_group" "example" {
...
ingress {
    cidr_blocks = [
-     "0.0.0.0/0"
+     "10.0.0.1/32"
    ]
    from_port = 22
    to_port = 22
    protocol = "tcp"
  }
}
----


*CloudFormation* 



* *Resource:* AWS::EC2::SecurityGroup
* *Arguments:* Properties.SecurityGroupIngress


[source,yaml]
----
Type: AWS::EC2::SecurityGroup
    Properties:
      ...
      SecurityGroupIngress:
      - Description: SSH Ingress
        IpProtocol: tcp
        FromPort: 22
        ToPort: 22
-       CidrIp: "0.0.0.0/0"
+       CidrIp: "10.10.10.0/24"
----


---

## AWS Security Group allows all traffic on RDP port (3389)

**Prisma Cloud Policy ID:** b82f90ce-ed8b-4b49-970c-2268b0a6c2e5

**Checkov ID:** CKV_AWS_25

**Severity:** INFO

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Security groups are stateful and provide filtering of ingress/egress network traffic to AWS resources.
We recommend that security groups do not allow unrestricted ingress access to port 3389.
Removing unfettered connectivity to remote console services, such as SSH, reduces a server's exposure to risk.


*Rationale Removing unfettered connectivity to remote console services, such as RDP, reduces a server's exposure to risk.* 


////

### Fix - Runtime


* AWS Console* 


To implement the prescribed state, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/vpc/ [Amazon VPC console].

. In the left pane, click * Security Groups*.

. For each security group, perform the following:  a) Select the _security group_.
+
b) Click * Inbound Rules*.
+
c) Identify the rules to be removed.
+
d) Click * X* in the Remove column.

. Click * Save*.
////

### Fix - Buildtime


*Terraform* 


The issue is the CIDR specified in the ingress control rule - "0.0.0.0/0".
Change it from this:


[source,go]
----
resource "aws_security_group" "example" {
  ...
  ingress {
    from_port   = 3389
    to_port     = 3389
    protocol    = "tcp"
-   cidr_blocks = ["0.0.0.0/0"]
+   cidr_blocks = ["10.0.0.1/32"]
  }  
}
----


*CloudFormation* 


* *Resource:* AWS::EC2::SecurityGroup
* *Arguments:* Properties.SecurityGroupIngress


[source,yaml]
----
Type: AWS::EC2::SecurityGroup
    Properties:
      ...
      SecurityGroupIngress:
      - Description: SSH Ingress
        IpProtocol: tcp
        FromPort: 3389
        ToPort: 3389
-       CidrIp: "0.0.0.0/0"
+       CidrIp: "10.10.10.0/24"
----


---

## AWS Elastic Load Balancer v2 (ELBv2) listener that allow connection requests over HTTP

**Prisma Cloud Policy ID:** 81c50f65-faa1-4d66-b8e2-d26eaeb08447

**Checkov ID:** CKV_AWS_2

**Severity:** MEDIUM

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies Elastic Load Balancers v2 (ELBv2) listener that are configured to accept connection requests over HTTP instead of HTTPS. As a best practice, use the HTTPS protocol to encrypt the communication between the application clients and the application load balancer.

### Fix - Buildtime

*Terraform*

To fix this issue, ensure that the `protocol` property in the `aws_lb_listener` or `aws_alb_listener` resource is set to "HTTPS", "TLS", "TCP", "UDP", "TCP_UDP", or if using `HTTP`, redirect it to `HTTPS`.

Example:

[source,hcl]
----
resource "aws_lb_listener" "example_https" {
  ...
  protocol          = "HTTPS"
}
----

[source,hcl]
----
resource "aws_lb_listener" "example_http" {
  ...
  protocol          = "HTTP"

  default_action {
    type = "redirect"

    redirect {
      ...
      protocol = "HTTPS"
    }
  }
}
----


*CloudFormation* 


* *Resource:* AWS::ElasticLoadBalancingV2::Listener
* *Arguments:* Properties.Protocol / Properties.DefaultActions


[source,yaml]
----
Resources:
    ListenerHTTPS:
    Type: AWS::ElasticLoadBalancingV2::Listener
    Properties:
      ...
      # Option 1:
+     Protocol: HTTPS # Or TCP / TLS / UDP / TCP_UDP
      # Option 2:
+     DefaultActions:
+       - Type: redirect
+         RedirectConfig:
+           Protocol: HTTPS
            ...
----


---

## Not every Security Group rule has a description

**Prisma Cloud Policy ID:** 3c39f667-b442-4e79-90b2-55161c70d060

**Checkov ID:** CKV_AWS_23

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy ensures that each security group rule has a description to help identify the purpose of the rule. Descriptions improve the manageability and understanding of security group rules.

### Fix - Buildtime


*Terraform* 


Add a description to your ingress or egress rule.


[source,go]
----
resource "aws_security_group" "examplea" {
  name        = var.es_domain
  description = "Allow inbound traffic to ElasticSearch from VPC CIDR"
  vpc_id      = var.vpc


  ingress {
    cidr_blocks = ["10.0.0.0/16"]
   + description = "What does this rule enable"
    from_port   = 80
    protocol    = "tcp"
    to_port     = 80
  }
}
----

*CloudFormation*

To mitigate this issue, ensure that the `Description` field is added to all security group rules in `AWS::EC2::SecurityGroup`, `AWS::EC2::SecurityGroupIngress`, and `AWS::EC2::SecurityGroupEgress` resources.

Example:

[source,json]
----
{
  "Resources": {
    "MySecurityGroup": {
      "Type": "AWS::EC2::SecurityGroup",
      "Properties": {
        "GroupDescription": "My security group",
        "SecurityGroupIngress": [
          {
            ...
+            "Description": "Allow HTTP traffic"
          }
        ],
        "SecurityGroupEgress": [
          {
            ...
+            "Description": "Allow HTTPS traffic"
          }
        ]
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MySecurityGroup:
    Type: AWS::EC2::SecurityGroup
    Properties:
      GroupDescription: My security group
      SecurityGroupIngress:
        - IpProtocol: tcp
          ...
+          Description: Allow HTTP traffic
      SecurityGroupEgress:
        - IpProtocol: tcp
          ...
+          Description: Allow HTTPS traffic
----


---

## AWS CloudFront viewer protocol policy is not configured with HTTPS

**Prisma Cloud Policy ID:** d183c5cd-6fe6-43a9-8fbf-6b4e44c84ec9

**Checkov ID:** CKV_AWS_34

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform

### Description

*AWS::CloudFront::Distribution ViewerCertificate* determines the distribution's SSL/TLS configuration for communicating with viewers.
We recommend you use the *ViewerProtocolPolicy* parameter to enable secure HTTPS communication between clients and your CloudFormation templates.
Most browsers and clients released after 2010 support server name indication.
AWS recommends to accept HTTPS connections only from viewers that support SNI and advises against receiving HTTPS connections from all viewers, including those that do not support SNI, set SslSupportMethod.
This also results in additional monthly charges from CloudFront.

////

### Fix - Runtime


* Procedure* 


Use * ViewerProtocolPolicy* in the * CacheBehavior* or * DefaultCacheBehavior*, and select * Redirect HTTP to HTTPS* or * HTTPS Only*.
To specify how CloudFront should use SSL/TLS to communicate with your custom origin, use * CustomOriginConfig*.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_cloudfront_distribution
* *Arguments:*  `viewer_protocol_policy` under `default_cache_behavior` or `ordered_cache_behavior` must not be `allow-all`.
Acceptable values are `redirect-to-https` or `https-only`.


[source,go]
----
resource "aws_cloudfront_distribution" "cloudfront" {
  ...
  default_cache_behavior {
    ...
    target_origin_id       = "my-origin"
 -  viewer_protocol_policy = "allow-all"
 +  viewer_protocol_policy = "redirect-to-https"
  }
}
----


*CloudFormation* 


* *Resource:* AWS::CloudFront::Distribution
* *Arguments:*  `ViewerProtocolPolicy` under Properties.DefaultCacheBehavior or Properties.CacheBehaviors must not be `allow-all`.
Acceptable values are `redirect-to-https` or `https-only`.


[source,yaml]
----
Resources:
    CloudFrontDistribution:
    Type: 'AWS::CloudFront::Distribution'
    Properties:
      DistributionConfig:
        ...
        DefaultCacheBehavior:
          ...
-         ViewerProtocolPolicy: 'allow-all'
+         ViewerProtocolPolicy: 'https-only' # or 'redirect-to-https'

        CacheBehaviors:
          - TargetOriginId: customorigin
                        ...
-           ViewerProtocolPolicy: allow-all
+           ViewerProtocolPolicy: https-only # or redirect-to-https
----


---

## AWS Default Security Group does not restrict all traffic

**Prisma Cloud Policy ID:** 2378dbf4-b104-4bda-9b05-7417affbba3f

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

A VPC comes with a default security group that has an initial setting denying all inbound traffic, allowing all outbound traffic, and allowing all traffic between instances assigned to the security group.
If you do not specify a security group when you launch an instance, the instance is automatically assigned to this default security group.
Security groups are stateful and provide filtering of ingress/egress network traffic to AWS resources.
We recommend that your default security group restricts all inbound and outbound traffic.
The default VPC in every region should have its default security group updated to comply with this recommendation.
Any newly created VPCs will automatically contain a default security group that will need remediation to comply with this recommendation.
Configuring all VPC default security groups to restrict all traffic will encourage least privilege security group development and mindful placement of AWS resources into security groups.
This in-turn reduces the exposure of those resources.

NOTE: When implementing this recommendation, VPC flow logging is invaluable in determining the least privilege port access required by systems to work properly. VPC flow logging can log all packet acceptances and rejections occurring under the current security groups. This dramatically reduces the primary barrier to least privilege engineering, discovering the minimum ports required by systems in the environment.
Even if the VPC flow logging recommendation described is not adopted as a permanent security measure, it should be used during any period of discovery and engineering for least privileged security groups.


////

### Fix - Runtime


* Procedure* 


* Security Group Members: **
To implement the prescribed state, follow these steps:

. Identify AWS resources that exist within the default security group.

. Create a set of least privilege security groups for those resources.

. Place the resources in those security groups.

. Remove the resources noted in Step 1 from the default security group.


* AWS Console* 


* Security Group State*

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the http://console.aws.amazon.com/vpc/home [Amazon VPC console].

. Repeat the next steps for all VPCs, including the default VPC in each AWS region:
+
a) In the left pane, click * Security Groups*.
+
b) For each default security group, perform the following:
+
i) Select the default _security group_.
+
ii) Click * Inbound Rules*.
+
iii) Remove any _inbound rules_.
+
iv) Click * Outbound Rules*.
+
v) Remove any _outbound rules_.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_default_security_group + aws_vpc
* *Arguments:* vpc_id (of aws_default_security_group)
+
Ensure that no aws_vpc is connected to an aws_default_security_group where the ingress and/or egress had restrictions removed.
+

[source,go]
----
resource "aws_vpc" "issue_vpc" {
  cidr_block = "10.0.0.0/16"
}

resource "aws_default_security_group" "default" {
  vpc_id = aws_vpc.issue_vpc.id

-  ingress {
-    protocol  = "-1"
-    self      = true
-    from_port = 0
-    to_port   = 0
-  }

-  egress {
-    from_port   = 0
-    to_port     = 0
-    protocol    = "-1"
-    cidr_blocks = ["0.0.0.0/0"]
-  }
}
----


---

## AWS Private ECR repository policy is overly permissive

**Prisma Cloud Policy ID:** 9f40d30b-97fd-4ec5-827b-f74b50a312b9

**Checkov ID:** CKV_AWS_32

**Severity:** MEDIUM

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies AWS Private ECR repositories that have overly permissive registry policies. An ECR(Elastic Container Registry) repository is a collection of Docker images available on the AWS cloud. These images might contain sensitive information which should be restricted to unauthorized users.

### Fix - Buildtime

*Terraform*

To fix this issue, ensure that the `policy` property in the `aws_ecr_repository_policy` resource does not allow public access.

Example:

[source,go]
----
resource "aws_ecr_repository_policy" "example" {
  repository = aws_ecr_repository.example.name

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect   = "Allow"
        Action   = [
          "ecr:GetDownloadUrlForLayer",
          "ecr:BatchGetImage"
        ]
        Resource = aws_ecr_repository.example.arn
        Principal = {
          AWS = "arn:aws:iam::123456789012:role/your-role"
        }
      }
    ]
  })
}
----


*CloudFormation* 


* *Resource:* AWS::ECR::Repository
* *Argument:* Properties.RepositoryPolicyText.Statement.Principal


[source,yaml]
----
Resources: 
  MyRepository: 
    Type: AWS::ECR::Repository
    Properties: 
      ...
      RepositoryPolicyText: 
        ...
        Statement: 
          - ...
-           Principal: "*"
+                       Principal:
+             AWS: 
+                - "arn:aws:iam::123456789012:user/Bob"
+                - ...
----


---

## AWS MQ is publicly accessible

**Prisma Cloud Policy ID:** be6e507b-b1e5-4043-a8d7-94df078f81e6

**Checkov ID:** CKV_AWS_69

**Severity:** LOW

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies the AWS MQ brokers which are publicly accessible. It is advisable to use MQ brokers privately only from within your AWS Virtual Private Cloud (VPC). Ensure that the AWS MQ brokers provisioned in your AWS account are not publicly accessible from the Internet to avoid sensitive data exposure and minimize security risks.

### Fix - Buildtime


*Terraform*

To fix this issue, ensure that the `publicly_accessible` property in the `aws_mq_broker` resource is set to `false`.

Example:

[source,go]
----
resource "aws_mq_broker" "example" {
  ...
  publicly_accessible = false
  ...
}


*CloudFormation*

To fix this issue, ensure that the `PubliclyAccessible` property in the `AWS::AmazonMQ::Broker` resource is set to `false`.

Example:

[source,yaml]
----
Resources:
  MyMQBroker:
    Type: AWS::AmazonMQ::Broker
    Properties:
      ...
      PubliclyAccessible: false
      ...
----


---

## AWS EC2 instances with public IP and associated with security groups have Internet access

**Prisma Cloud Policy ID:** 2c2fb17b-b4bf-4fdd-bada-e7c510e2649e

**Checkov ID:** CKV_AWS_88

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation, Terraform, TerraformPlan, Serverless, Ansible

### Description

A public IP address is an IPv4 address that is reachable from the Internet.
You can use public addresses for communication between your instances and the Internet.
Each instance that receives a public IP address is also given an external DNS hostname.
We recommend you control whether your instance receives a public IP address as required.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/vpc [Amazon VPC console].

. In the navigation pane, select * Subnets*.

. Select a * subnet*, then select * Subnet Actions* > * Modify auto-assign IP settings*.

. Select * auto-assign public IPv4 address*.
+
When selected, requests a public IPv4 address for all instances launched into the selected subnet.
+
Select or clear the setting as required.

. Click * Save*.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_instance
* *Arguments:* associate_public_ip_address - (Optional) Associate a public ip address with an instance in a VPC.

Boolean value.


[source,go]
----
resource "aws_instance" "bar" {
  ...
- associate_public_ip_address = true
}
----


*CloudFormation* 


* *Resource:* AWS::EC2::Instance / AWS::EC2::LaunchTemplate
* *Arguments:* NetworkInterfaces.AssociatePublicIpAddress - (Optional) Associate a public ip address with an instance in a VPC.
Boolean value.


[source,yaml]
----
Resources:
  EC2Instance:
    Type: AWS::EC2::Instance
    Properties: 
      ...
      NetworkInterfaces: 
        - ...
-                   AssociatePublicIpAddress: true

  EC2LaunchTemplate:
    Type: AWS::EC2::LaunchTemplate
    Properties:
      LaunchTemplateData:
        ...
        NetworkInterfaces: 
          - ...
-           AssociatePublicIpAddress: true
----

*Ansible*

[source,yaml]
----
- name: Launch an EC2 instance without a public IP
  amazon.aws.ec2_instance:
    name: my_secure_ec2
    image_id: ami-123456
    instance_type: t2.micro
    network:
-      assign_public_ip: true
+      assign_public_ip: false
----
In this example, `assign_public_ip` is changed from `true` to `false`, removing the public IP address and DNS resolution.



---

## AWS DMS replication instance is publicly accessible

**Prisma Cloud Policy ID:** a1497898-ea75-4d3b-b806-b9cae5442771

**Checkov ID:** CKV_AWS_89

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

AWS Database Migration Service (AWS DMS) is a service for migrating relational databases, data warehouses, NoSQL databases and other data stores.
DMS can be used to migrate data into the AWS Cloud, between on-premises instances, or between combinations of cloud and on-premises environments.
An AWS DMS replication instance can have one public IP address and one private IP address, just like an Amazon Elastic Compute Cloud (Amazon EC2) instance that has a public IP address.
If you uncheck (disable) the box for Publicly accessible, then the replication instance has only a private IP address.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_dms_replication_instance
* *Arguments:* publicly_accessible - (Optional, Default: false) Specifies the accessibility options for the replication instance.

A value of true represents an instance with a public IP address.
A value of false represents an instance with a private IP address.


[source,go]
----
resource "aws_dms_replication_instance" "test" {
  ...
  allocated_storage            = 20
+ publicly_accessible          = false
}
----


*CloudFormation* 


* *Resource:* AWS::DMS::ReplicationInstance
* *Arguments:* Properties.PubliclyAccessible - (Optional, Default: false) Specifies the accessibility options for the replication instance.

A value of true represents an instance with a public IP address.
A value of false represents an instance with a private IP address.


[source,yaml]
----
Resources:
  ReplicationInstance:
    Type: AWS::DMS::ReplicationInstance
    Properties: 
        ...
+     PubliclyAccessible: False
----


---

## AWS RDS database instance is publicly accessible

**Prisma Cloud Policy ID:** 1bb6005a-dca6-40e2-b0a6-24da968c0808

**Checkov ID:** CKV_AWS_17

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Ensure that all your public AWS Application Load Balancer are integrated with the Web Application Firewall (AWS WAF) service to protect against application-layer attacks.
An Application Load Balancer functions at the application layer, the seventh layer of the Open Systems Interconnection (OSI) model.
After the load balancer receives a request, it evaluates the listener rules in priority order to determine which rule to apply, and then selects a target from the target group for the rule action.
You can configure listener rules to route requests to different target groups based on the content of the application traffic.
Routing is performed independently for each target group, even when a target is registered with multiple target groups.

### Fix - Runtime


*AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/rds[Amazon RDS console].

. On the navigation pane, click *Snapshots*.

. Select the _snapshot_ to encrypt.

. Navigate to *Snapshot Actions*, select *Copy Snapshot*.

. Select your *Destination Region*, then enter your *New DB Snapshot Identifier*.

. Set *Enable Encryption* to *Yes*.

. Select your *Master Key* from the list, then select *Copy Snapshot*.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_db_instance
* *Arguments:* publicly_accessible


[source,go]
----
resource "aws_db_instance" "default" {
  ...
+ publicly_accessible   = false
}
----


*CloudFormation* 


* *Resource:* AWS::RDS::DBInstance
* *Arguments:* Properties.PubliclyAccessible


[source,yaml]
----
Type: 'AWS::RDS::DBInstance'
    Properties:
      ...
+     PubliclyAccessible: false
----


---

## AWS API gateway methods are publicly accessible

**Prisma Cloud Policy ID:** 7cc87c0f-aeb7-4397-9ee7-c90eaf24e770

**Checkov ID:** CKV_AWS_59

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

AWS API gateway methods are by default publicly accessible.
All of the methods configured as part of the API should be protected by an Authorizer or an API key.
Unprotected API's can lead to data leaks and security breaches.
We recommend you configure a custom authorizer OR an API key for every method in the API Gateway.

### Fix - Buildtime


*CloudFormation* 


* *Resource:* AWS::ApiGateway::Method
* *Arguments:* Properties.HttpMethod / Properties.AuthorizationType / Properties.ApiKeyRequired


[source,yaml]
----
Resources:
  ProtectedExample1:
    Type: 'AWS::ApiGateway::Method'
    Properties:
      ...
+     HttpMethod: OPTIONS
      AuthorizationType: NONE
            ...
      
    ProtectedExample2:
    Type: 'AWS::ApiGateway::Method'
    Properties:
      ...
      HttpMethod: GET
      AuthorizationType: NONE
+     ApiKeyRequired: true
            ...

   ProtectedExample3:
    Type: 'AWS::ApiGateway::Method'
    Properties:
      ...
      HttpMethod: GET
+     AuthorizationType: AWS_IAM # or other valid authorization types
            ...
----


*Terraform* 


* *Resource:* aws_api_gateway_method
* *Arguments:* http_method, authorisation, api_key_required


[source,go]
----
resource "aws_api_gateway_method" "pass" {
  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id
  resource_id = aws_api_gateway_resource.MyDemoResource.id
 + http_method = "OPTIONS"
 + authorization    = "NONE"
 + api_key_required = true
  tags             = { test = "Fail" }
}
----


---

## AWS Redshift cluster instance with public access setting enabled

**Prisma Cloud Policy ID:** f7e5da40-e30e-43d2-81d3-a5f59aa38b21

**Checkov ID:** CKV_AWS_87

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Redshift clusters deployed within a VPC can be accessed from: the Internet, EC2 Instances outside the VPC via VPN, bastion hosts that you can launch in your public subnet, and using Amazon Redshift's Publicly Accessible option.
To use public connectivity, create your Redshift clusters with the *Publicly Accessible* option set to *Yes*, your Redshift clusters within a VPC will be fully accessible outside your VPC.
If you do not want your Redshift clusters accessible from the Internet or outside your VPC, disable the Redshift *Publicly Accessible* option.
If your AWS account allows you to create EC2-Classic clusters, the default option for *Publicly Accessible* is *No*.
Public access to a Redshift cluster can increase the opportunity for malicious activity such as SQL injections or Distributed Denial of Service (DDoS) attacks.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Navigate to the * Redshift* service.

. Click on the identified Redshift cluster name.

. In the menu options, click * Cluster*, then select * Modify*.

. Ensure the value for * Publicly Accessible* is set to * No*.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_redshift_cluster
* *Arguments:* publicly_accessible


[source,go]
----
resource "aws_redshift_cluster" "default" {
  cluster_identifier = "tf-redshift-cluster"
  ...
- publicly_accessible= "true"
+ publicly_accessible= "false"  
}
----


*CloudFormation* 


* *Resource:* AWS::Redshift::Cluster
* *Arguments:* Properties.PubliclyAccessible


[source,yaml]
----
Type: "AWS::Redshift::Cluster"
    Properties:
      ...
-     PubliclyAccessible: true
+           PubliclyAccessible: false
----


---

## AWS S3 bucket ACL grants READ permission to everyone

**Prisma Cloud Policy ID:** 4a060a93-6f25-418d-9f08-472f62d5ba3c

**Checkov ID:** CKV_AWS_20

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Unprotected S3 buckets are one of the major causes of data theft and intrusions.
An S3 bucket that allows *READ* access to everyone can provide attackers the ability to read object data within the bucket, which can lead to the exposure of sensitive data.
The only S3 buckets that should be globally accessible for unauthenticated users or for *Any AWS Authenticate Users* are those used for hosting static websites.A bucket ACL helps manage access to S3 bucket data. We recommend ensuring AWS S3 buckets are not publicly accessible for *READ* actions to protect S3 data from unauthorized users and exposing sensitive data to public access.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_bucket, aws_s3_bucket_acl
* *Arguments:* acl


[source,terraform]
----
resource "aws_s3_bucket_acl" "data" {
  bucket = aws_s3_bucket.private_acl_v4.id
-  acl    = "public-read"
+  acl    = "private"
}
----



*CloudFormation* 


* *Resource:* AWS::S3::Bucket.data
* *Arguments:* Properties.AccessControl


[source,yaml]
----
Type: AWS::S3::Bucket
    Properties:
        ...
-     AccessControl: PublicReadWrite / PublicRead
----


---

## AWS Access logging not enabled on S3 buckets

**Prisma Cloud Policy ID:** 4daa435b-fa46-457a-9359-6a4b4a43a442

**Checkov ID:** CKV_AWS_18

**Severity:** INFO

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Checks for S3 buckets without access logging turned on. Access logging allows customers to view complete audit trail on sensitive workloads such as S3 buckets. It is recommended that Access logging is turned on for all S3 buckets to meet audit & compliance requirement

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_bucket, aws_s3_bucket_logging


[source,go]
----
+ resource "aws_s3_bucket_logging" "example" {
+   bucket = aws_s3_bucket.example.id
+ 
+   target_bucket = aws_s3_bucket.log_bucket.id
+   target_prefix = "log/"
+ }
----


*CloudFormation*

To fix this issue, you should ensure that your S3 bucket configuration includes the `LoggingConfiguration` property. Below is an example of how to set this property in a CloudFormation configuration:

Example:

[source,json]
----
{
  "Resources": {
    "MyS3Bucket": {
      "Type": "AWS::S3::Bucket",
      "Properties": {
        "BucketName": "my-bucket",
        "LoggingConfiguration": {
          "DestinationBucketName": "my-log-bucket",
          "LogFilePrefix": "log/"
        }
      }
    }
  }
}
----

[source,yaml]
----
Resources:
  MyS3Bucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: "my-bucket"
      LoggingConfiguration:
        DestinationBucketName: "my-log-bucket"
        LogFilePrefix: "log/"
----


---

## AWS S3 buckets do not have server side encryption

**Prisma Cloud Policy ID:** 7913fcbf-b679-5aac-d979-1b6817becb22

**Checkov ID:** CKV_AWS_19

**Severity:** LOW

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

SSE helps prevent unauthorized access to S3 buckets.
Encrypting and decrypting data at the S3 bucket level is transparent to users when accessing data.

////

### Fix - Runtime


* AWS Console* 


To change the policy using the AWS Console, follow these steps:

. Log in to the AWS Management Console at https://console.aws.amazon.com/.

. Open the https://console.aws.amazon.com/s3/ [Amazon S3 console].

. Select the name of the bucket that you want from the _Bucket name list_.

. Select * Properties*.

. Select * Default encryption*.

. To use keys that are managed by Amazon S3 for default encryption, select * AES-256*, then select * Save*.

. If you want to use CMKs that are stored in AWS KMS for default encryption, follow these steps:
+

.. Select * AWS-KMS*.
+

.. Select a customer-managed AWS KMS CMK that you have created, using one of these methods:  a) In the list that appears, select the * AWS KMS CMK*.
+
b) In the list that appears, select * Custom KMS ARN*, and then enter the * Amazon Resource Name of the AWS KMS CMK*.
+

.. Click * Save*.
+
The steps above will encrypt all new files going forward.
+
To encrypt all existing files, follow the steps below.
+
Note that this will appear as an object modification, which will be logged if access logging is configured, and will count as a bucket write operation for billing purposes.
+
Be mindful of applying these steps on large buckets.

. Navigate to the bucket * Overview* tab.

. Select objects to encrypt.

. From the * Actions* dropdown, select * Change encryption*.

. Select the desired encryption method, then click * Save*.

. The progress bar for the background job displays at the bottom of the screen.


* CLI Command* 


To set encryption at the bucket level for all new objects, use the following command:


[source,shell]
----
{
 "aws s3api put-bucket-encryption 
--bucket awsexamplebucket 
--server-side-encryption-configuration 
'{"Rules": [{"ApplyServerSideEncryptionByDefault": {"SSEAlgorithm": "AES256"}}]}'",
}
----

The command above will not encrypt existing objects.
To do so, you must re-add each file with encryption.
You can copy a single object back to itself encrypted with SSE-S3 (server-side encryption with Amazon S3-managed keys), using the following S3 Encrypt command:


[source,shell]
----
{
 "aws s3 cp s3://awsexamplebucket/myfile s3://awsexamplebucket/myfile --sse AES256",
       
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_bucket, aws_s3_bucket_server_side_encryption_configuration

Ensure that the bucket is encrypted using either AES256 or a KMS key

[source,go]
----
+ resource "aws_s3_bucket_server_side_encryption_configuration" "example" {
+   bucket = aws_s3_bucket.example.bucket
+ 
+   rule {
+     apply_server_side_encryption_by_default {
+       kms_master_key_id = aws_kms_key.mykey.arn
+       sse_algorithm     = "AES256"
+     }
+   }
+ }
----


*CloudFormation* 


* *Resource:* AWS::S3::Bucket
* *Arguments:* Properites.BucketEncryption


[source,yaml]
----
Type: AWS::S3::Bucket
    Properties:
        ...
+       BucketEncryption:
+           ServerSideEncryptionConfiguration:
+               - ServerSideEncryptionByDefault:
+                   SSEAlgorithm: AES256
----


---

## AWS S3 Object Versioning is disabled

**Prisma Cloud Policy ID:** 89ea62c1-3845-4134-b337-cc82203b8ff9

**Checkov ID:** CKV_AWS_21

**Severity:** LOW

**Subtype:** Build, Run

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

This policy identifies the S3 buckets which have Object Versioning disabled. S3 Object Versioning is an important capability in protecting your data within a bucket. Once you enable Object Versioning, you cannot remove it; you can suspend Object Versioning at any time on a bucket if you do not wish for it to persist. It is recommended to enable Object Versioning on S3.

### Fix - Buildtime


*Terraform* 


To fix this issue, ensure that `aws_s3_bucket` resources either has `versioning.enabled` set to `true` or is connected to an `aws_s3_bucket_versioning` block with `versioning_configuration.status` set to `Enabled`.

[source,go]
----
+ resource "aws_s3_bucket_versioning" "example" {
+   bucket = aws_s3_bucket.example.id
+ 
+   versioning_configuration {
+     status = "Enabled"
+   }
+ }
----


*CloudFormation*

To fix this issue, ensure that the `VersioningConfiguration` property in the `AWS::S3::Bucket` resource is configured with `Status` set to `Enabled`.

Example:

[source,yaml]
----
Resources:
  MyS3Bucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: example-bucket
      VersioningConfiguration:
        Status: Enabled
      ...
----


---

## AWS S3 Bucket has an ACL defined which allows public WRITE access

**Prisma Cloud Policy ID:** 9806659e-4453-4d8e-9aaa-e8c80b8df1c7

**Checkov ID:** CKV_AWS_57

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** CloudFormation,Terraform,TerraformPlan,Serverless

### Description

Unprotected S3 buckets are one of the major causes of data theft and intrusions.
An S3 bucket that allows *WRITE* access to everyone allows attackers to create, overwrite and delete objects within the bucket, which can lead to: S3 data loss, unintended changes to applications using that bucket, and unexpected charges.
The only S3 buckets that should be globally accessible for unauthenticated users or for *Any AWS Authenticate Users* are those used for hosting static websites.
Bucket ACL helps manage access to S3 bucket data.
We recommend AWS S3 buckets are not publicly accessible for *WRITE* actions to protect S3 data from unauthorized users and exposing sensitive data to public access.

////

### Fix - Runtime


* Procedure* 


S3 buckets should be protected by using the bucket ACL and bucket policies.
If you want to share data with other users via S3 buckets, you could create pre-signed URLs with a short expiration duration.
To generate a pre-signed URL for the file _samplefile.zip_, use the following command:
[,bash]
----
aws s3 presign --expires-in 36000 s3://sharedfolder/samplefile.zip
----

To generate pre-signed URLS for every object in an S3 bucket, use the following command:
[,bash]
----

aws s3 ls --recursive s3://sharedfolder | awk '{print $4}' |
while read line; do aws s3 presign --expires-in 36000 s3://sharedfolder/$line; done
----

NOTE: For all automation-related work use the bucket policy and grant access to the required roles.

////

### Fix - Buildtime


*CloudFormation* 


* *Resource:* AWS::S3::Bucket
* *Arguments:* Properties.AccessControl


[source,yaml]
----
Type: AWS::S3::Bucket
    Properties:
        ...
-     AccessControl: PublicReadWrite
----

*Terraform* 


* *Resource:* aws_s3_bucket, aws_s3_bucket_acl
* *Arguments:* acl


[source,go]
----
resource "aws_s3_bucket_acl" "example" {
  bucket = aws_s3_bucket.example.id
-  acl    = "public-read-write"
+  acl    = "private"
}
----


---

## Bucket ACL grants WRITE permission to AWS users

**Prisma Cloud Policy ID:** 

**Checkov ID:** 

**Severity:** CRITICAL

**Subtype:** Build

**Frameworks:** Terraform

### Description

Unprotected S3 buckets are one of the major causes of data theft and intrusions.
An S3 bucket that allows *WRITE* access to AWS users allows attackers to create, overwrite and delete objects within the bucket, which can lead to: S3 data loss, unintended changes to applications using that bucket, and unexpected charges.
The only S3 buckets that should be globally accessible for unauthenticated users or for *Any AWS Authenticate Users* are those used for hosting static websites.
Bucket ACL helps manage access to S3 bucket data.
We recommend AWS S3 buckets are not publicly accessible for *WRITE* actions to protect S3 data from unauthorized users and exposing sensitive data to public access.

////

### Fix - Runtime


*Procedure * 


S3 buckets should be protected by using the bucket ACL and bucket policies.
If you want to share data with other users via S3 buckets, you could create pre-signed URLs with a short expiration duration.
To generate a pre-signed URL for the file _samplefile.zip_, use the following command:
[,bash]
----
aws s3 presign --expires-in 36000 s3://sharedfolder/samplefile.zip
----

To generate pre-signed URLS for every object in an S3 bucket, use the following command:
[,bash]
----
aws s3 ls --recursive s3://sharedfolder | awk '{print $4}' |
while read line; do aws s3 presign --expires-in 36000 s3://sharedfolder/$line; done
----

NOTE: For all automation-related work use the bucket policy and grant access to the required roles.

////

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_bucket.data
* *Arguments:* acl
* *Repository*: try-bridgecrew/terragoat
* *File Name*: /terraform/s3.tf 

For example:


[source,json]
----
resource "aws_s3_bucket" "data" {
  # bucket is public
  # bucket is not encrypted
  # bucket does not have access logs
  # bucket does not have versioning
  bucket        = "${local.resource_prefix.value}-data"
  acl           = "public-read"
  force_destroy = true
  tags = {
    Name        = "${local.resource_prefix.value}-data"
    Environment = local.resource_prefix.value
  }
}
----


---

## S3 Bucket does not have public access blocks

**Prisma Cloud Policy ID:** a4d00808-eabf-45b9-84fd-723ddfe0e6de

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

When you create an S3 bucket, it is good practice to set the additional resource  *aws_s3_bucket_public_access_block* to ensure the bucket is never accidentally public.
We recommend you ensure S3 bucket has public access blocks.
If the public access block is not attached it defaults to False.

### Fix - Buildtime


*Terraform* 


* *Resource:* aws_s3_bucket, aws_s3_bucket_public_access_block
* *Arguments:* block_public_acls and block_public_policy


[source,go]
----
resource "aws_s3_bucket" "bucket_good_1" {
  bucket = "bucket_good"
}


+ resource "aws_s3_bucket_public_access_block" "access_good_1" {
+   bucket = aws_s3_bucket.bucket_good_1.id
+ 
+   block_public_acls   = true
+   block_public_policy = true
+ }
----


