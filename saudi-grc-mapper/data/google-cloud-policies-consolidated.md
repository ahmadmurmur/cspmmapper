# Google Cloud Policies - Prisma Cloud Reference

This document consolidates 169 security policies.

---

## Policy Summary

| Policy Name | Checkov ID | Severity |
|-------------|------------|----------|
| Spanner Database does not have drop protection enabled | CKV_GCP_120 | HIGH |
| GCP PostgreSQL instance database flag log_duration is not se... |  | INFO |
| GCP PostgreSQL instance database flag log_executor_stats is ... |  | INFO |
| GCP PostgreSQL instance database flag log_parser_stats is no... |  | INFO |
| GCP PostgreSQL instance database flag log_planner_stats is n... |  | INFO |
| GCP PostgreSQL instance database flag log_statement_stats is... |  | INFO |
| Google Cloud Platform network is not ensured to define a fir... |  | MEDIUM |
| GCP Kubernetes Engine Clusters have Alpha cluster feature en... |  | INFO |
| GCP SQL MySQL DB instance point-in-time recovery backup (Bin... |  | LOW |
| GCP cloud storage bucket with uniform bucket-level access di... | CKV_GCP_29 | LOW |
| GCP SQL Instances do not have SSL configured for incoming co... | CKV_GCP_6 | HIGH |
| GCP SQL database instance does not have backup configuration... | CKV_GCP_14 | HIGH |
| GCP BigQuery dataset is publicly accessible | CKV_GCP_15 | HIGH |
| GCP KMS Symmetric key not rotating in every 90 days | CKV_GCP_43 | INFO |
| GCP VM disks not encrypted with Customer-Supplied Encryption... | CKV_GCP_37 | INFO |
| GCP VM instance with Shielded VM features disabled | CKV_GCP_39 | INFO |
| GCP VM instance configured with default service account | CKV_GCP_30 | INFO |
| GCP IAM primitive roles are in use | CKV_GCP_49 | LOW |
| GCP VM instance using a default service account with Cloud P... | CKV_GCP_31 | MEDIUM |
| GCP IAM user are assigned Service Account User or Service Ac... | CKV_GCP_41 | HIGH |
| GCP IAM Service account does have admin privileges | CKV_GCP_42 | HIGH |
| Roles impersonate or manage Service Accounts used at folder ... | CKV_GCP_44 | HIGH |
| Roles impersonate or manage Service Accounts used at organiz... | CKV_GCP_45 | HIGH |
| Default Service Account is used at project level | CKV_GCP_46 | HIGH |
| Default Service Account is used at organization level | CKV_GCP_47 | HIGH |
| Default Service Account is used at folder level | CKV_GCP_48 | HIGH |
| GCP Kubernetes Engine Clusters have Cloud Logging disabled | CKV_GCP_1 | INFO |
| GKE control plane is public | CKV_GCP_18 | LOW |
| GCP Kubernetes Engine Clusters Basic Authentication is set t... | CKV_GCP_19 | MEDIUM |
| GCP Kubernetes Engine Clusters have Master authorized networ... | CKV_GCP_20 | LOW |
| GCP Kubernetes Engine Clusters without any label information | CKV_GCP_21 | INFO |
| GCP Kubernetes Engine Clusters not using Container-Optimized... | CKV_GCP_22 | LOW |
| GCP Kubernetes Engine Clusters have Alias IP disabled | CKV_GCP_23 | LOW |
| GCP Kubernetes Engine Clusters have Legacy Authorization ena... | CKV_GCP_7 | INFO |
| GCP Kubernetes Engine Clusters have Cloud Monitoring disable... | CKV_GCP_8 | INFO |
| GCP Kubernetes cluster node auto-repair configuration disabl... | CKV_GCP_9 | INFO |
| GCP Kubernetes cluster node auto-upgrade configuration disab... | CKV_GCP_10 | INFO |
| GCP Kubernetes Engine private cluster has private endpoint d... | CKV_GCP_25 | MEDIUM |
| GCP Kubernetes Engine Clusters have Network policy disabled | CKV_GCP_12 | LOW |
| GCP Kubernetes engine clusters have client certificate disab... | CKV_GCP_13 | LOW |
| GCP Kubernetes Engine Clusters have pod security policy disa... | CKV_GCP_24 | LOW |
| GCP VPC Flow logs for the subnet is set to Off | CKV_GCP_26 | INFO |
| GCP Storage Bucket does not have Access and Storage Logging ... | CKV_GCP_62 | INFO |
| GCP storage bucket is logging to itself | CKV_GCP_63 | INFO |
| GCP Firewall rule allows all traffic on SSH port (22) | CKV_GCP_2 | INFO |
| GCP Projects have OS Login disabled | CKV_GCP_34 | LOW |
| GCP VM instances have serial port access enabled | CKV_GCP_35 | LOW |
| GCP VM instances have IP Forwarding enabled | CKV_GCP_36 | INFO |
| GCP Firewall rule allows all traffic on RDP port (3389) | CKV_GCP_3 | INFO |
| GCP project is using the default network | CKV_GCP_27 | MEDIUM |
| GCP HTTPS Load balancer is set with SSL policy having TLS ve... | CKV_GCP_4 | MEDIUM |
| GCP SQL database is publicly accessible | CKV_GCP_11 | HIGH |
| GCP Cloud DNS has DNSSEC disabled | CKV_GCP_16 | MEDIUM |
| RSASHA1 is used for Zone-Signing and Key-Signing Keys in Clo... | CKV_GCP_17 | MEDIUM |
| GCP Kubernetes Engine Clusters using the default network | CKV_GCP_27 | MEDIUM |
| GCP VM instances do have block project-wide SSH keys feature... | CKV_GCP_32 | HIGH |
| GCP Projects do have OS Login disabled | CKV_GCP_33 | HIGH |
| GCP Storage bucket is anonymously or publicly accessible | CKV_GCP_28 | HIGH |
| GCP VM instance with the external IP address | CKV_GCP_40 | LOW |
| GCP MySQL instance with local_infile database flag is not di... | CKV_GCP_50 | INFO |
| GCP SQL Server instance database flag 'contained database au... | CKV_GCP_59 | LOW |
| GCP Cloud SQL database instances have public IPs | CKV_GCP_60 | LOW |
| GCP PostgreSQL instance with log_checkpoints database flag i... | CKV_GCP_51 | LOW |
| GCP PostgreSQL instance database flag log_connections is dis... | CKV_GCP_52 | INFO |
| GCP PostgreSQL instance database flag log_disconnections is ... | CKV_GCP_53 | INFO |
| GCP PostgreSQL instance database flag log_lock_waits is disa... | CKV_GCP_54 | INFO |
| GCP PostgreSQL instance database flag log_min_messages is no... | CKV_GCP_55 | INFO |
| GCP PostgreSQL instance database flag log_temp_files is not ... | CKV_GCP_56 | INFO |
| GCP PostgreSQL instance database flag log_min_duration_state... | CKV_GCP_57 | INFO |
| GCP SQL Server instance database flag 'cross db ownership ch... | CKV_GCP_58 | INFO |
| GCP Cloud Function is publicly accessible | CKV_GCP_107 | MEDIUM |
| GCP PostgreSQL instance database flag log_hostname is not se... | CKV_GCP_108 | INFO |
| Log levels of the GCP PostgreSQL database are not set to ERR... | CKV_GCP_109 | LOW |
| pgAudit is disabled for your GCP PostgreSQL database | CKV_GCP_110 | LOW |
| SQL statements of GCP PostgreSQL are not logged | CKV_GCP_111 | MEDIUM |
| KMS policy allows public access | CKV_GCP_112 | HIGH |
| IAM policy defines public access | CKV_GCP_113 | HIGH |
| GCP Storage buckets are publicly accessible to all users | CKV_GCP_114 | HIGH |
| Basic roles utilized at the organization level | CKV_GCP_115 | HIGH |
| Basic roles used at the folder level | CKV_GCP_116 | MEDIUM |
| Project level utilization of basic roles | CKV_GCP_117 | HIGH |
| IAM workload identity pool provider is not restricted | CKV_GCP_118 | HIGH |
| Deletion protection for Spanner Database is disabled | CKV_GCP_119 | MEDIUM |
| BigQuery tables do not have deletion protection enabled | CKV_GCP_121 | MEDIUM |
| Big Table Instances do not have deletion protection enabled | CKV_GCP_122 | MEDIUM |
| GKE NodePool configuration managed at cluster level | CKV_GCP_123 | LOW |
| GCP Cloud Function configured with overly permissive Ingress... | CKV_GCP_124 | LOW |
| GCP Vertex AI Workbench user-managed notebook has vTPM disab... | CKV_GCP_126 | LOW |
| GCP Vertex AI Workbench user-managed notebook has Integrity ... | CKV_GCP_127 | LOW |
| Vertex AI instance disks not encrypted with a Customer Manag... |  | MEDIUM |
| Document AI Processors not encrypted with a Customer Managed... |  | MEDIUM |
| Document AI Warehouse Location is not configured to use a Cu... |  | MEDIUM |
| Vertex AI endpoint is not using a Customer Managed Key (CMK) |  | MEDIUM |
| Vertex AI featurestore is not configured to use a Customer M... |  | MEDIUM |
| Vertex AI tensorboard does not use a Customer Managed Key (C... |  | MEDIUM |
| Vertex AI workbench instance disks not encrypted with a Cust... |  | MEDIUM |
| Vertex AI workbench instances are not private |  | MEDIUM |
| Logging is disabled for Dialogflow agents |  | MEDIUM |
| Logging for Dialogflow CX agents is disabled |  | MEDIUM |
| Logging for Dialogflow CX webhooks is disabled |  | MEDIUM |
| TPU v2 VM is public |  | MEDIUM |
| Vertex AI endpoint is public |  | MEDIUM |
| Vertex AI index endpoint is public |  | MEDIUM |
| Vertex AI runtime is not encrypted with a Customer Managed K... |  | MEDIUM |
| Vertex AI runtime is public |  | MEDIUM |
| GCP public-facing (external) regional load balancer using HT... |  | MEDIUM |
| GCP public-facing (external) global load balancer using HTTP... |  | MEDIUM |
| GCP Kubernetes cluster intra-node visibility disabled | CKV_GCP_61 | INFO |
| Boot disks for instances do not use CSEKs | CKV_GCP_38 | HIGH |
| GCP Cloud Armor policy not configured with cve-canary rule | CKV_GCP_73 | MEDIUM |
| GCP Cloud Run services are anonymously or publicly accessibl... | CKV_GCP_102 | MEDIUM |
| GCP Kubernetes Engine Clusters not configured with private n... | CKV_GCP_64 | LOW |
| GCP Artifact Registry repositories are not encrypted with Cu... | CKV_GCP_84 | LOW |
| GCP Artifact Registry repositories are anonymously or public... | CKV_GCP_101 | HIGH |
| GCP Big Query Datasets are not encrypted with Customer Suppl... | CKV_GCP_81 | LOW |
| GCP Big Query Tables are not encrypted with Customer Supplie... | CKV_GCP_80 | LOW |
| GCP Big Table Instances are not encrypted with Customer Supp... | CKV_GCP_85 | LOW |
| GCP BigQuery Tables are anonymously or publicly accessible | CKV_GCP_100 | HIGH |
| GCP cloud build workers are not private | CKV_GCP_86 | LOW |
| GCP Dataflow jobs are not private | CKV_GCP_94 | HIGH |
| GCP Cloud Function HTTP trigger is not secured |  | MEDIUM |
| GCP KMS crypto key is anonymously accessible |  | HIGH |
| GCP Cloud KMS Key Rings are anonymously or publicly accessib... |  | HIGH |
| GCP Cloud storage does not have versioning enabled | CKV_GCP_78 | LOW |
| GCP Firewall rule allows all traffic on MySQL DB port (3306) | CKV_GCP_88 | INFO |
| GCP data flow jobs are not encrypted with Customer Supplied ... | CKV_GCP_90 | LOW |
| GCP data fusion instances are not private | CKV_GCP_87 | LOW |
| GCP DataFusion does not have stack driver logging enabled | CKV_GCP_104 | LOW |
| GCP DataFusion does not have stack driver monitoring enabled | CKV_GCP_105 | LOW |
| GCP Dataproc Clusters have public IPs | CKV_GCP_103 | HIGH |
| GCP Dataproc Cluster not configured with Customer-Managed En... | CKV_GCP_91 | LOW |
| GCP Dataproc clusters are anonymously or publicly accessible | CKV_GCP_98 | HIGH |
| GCP Firewall rule allows all traffic on MySQL DB port (3306) | CKV_GCP_88 | LOW |
| GCP GCR Container Vulnerability Scanning is disabled |  | INFO |
| GCP Google compute firewall ingress allow FTP port (20) acce... | CKV_GCP_77 | LOW |
| GCP Firewall with Inbound rule overly permissive to All Traf... |  | LOW |
| GCP Firewall rule allows all traffic on FTP port (21) | CKV_GCP_75 | INFO |
| GCP Firewall rule allows all traffic on HTTP port (80) | CKV_GCP_106 | INFO |
| GCP KMS keys are not protected from deletion | CKV_GCP_82 | LOW |
| GCP Memorystore for Redis has AUTH disabled | CKV_GCP_95 | MEDIUM |
| GCP Memorystore for Redis does not use intransit encryption | CKV_GCP_97 | LOW |
| GCP VPC Network subnets have Private Google access for IPv6 ... | CKV_GCP_76 | LOW |
| GCP Pub/Sub Topics are anonymously or publicly accessible | CKV_GCP_99 | MEDIUM |
| GCP Pub/Sub Topics are not encrypted with Customer Supplied ... | CKV_GCP_83 | LOW |
| GCP resources that support labels do not have labels |  | LOW |
| GCP Spanner Database is not encrypted with Customer Supplied... | CKV_GCP_93 | LOW |
| GCP SQL database does not use the latest Major version | CKV_GCP_79 | LOW |
| GCP VPC Network subnets have Private Google access disabled | CKV_GCP_74 | LOW |
| GCP Vertex AI datasets do not use a Customer Manager Key (CM... | CKV_GCP_92 | LOW |
| GCP Vertex AI Metadata Store does not use a Customer Manager... | CKV_GCP_96 | LOW |
| GCP Vertex AI instances are not private | CKV_GCP_89 | HIGH |
| GCP Kubernetes Engine Cluster Nodes have default Service acc... |  | LOW |
| GCP Container Registry repositories are anonymously or publi... |  | HIGH |
| GCP Kubernetes cluster shielded GKE node with integrity moni... | CKV_GCP_72 | LOW |
| GCP Kubernetes Engine Clusters have legacy compute engine me... | CKV_GCP_67 | LOW |
| GCP project is configured with legacy network |  | MEDIUM |
| GCP Kubernetes cluster shielded GKE node with Secure Boot di... | CKV_GCP_68 | LOW |
| GCP Kubernetes cluster Shielded GKE Nodes feature disabled | CKV_GCP_71 | INFO |
| A MySQL database instance allows anyone to connect with admi... |  | LOW |
| GCP Project audit logging is not configured properly across ... |  | INFO |
| GCP KMS crypto key is anonymously accessible |  | MEDIUM |
| GCP Log bucket retention policy is not configured using buck... |  | LOW |
| There are not only GCP-managed service account keys for each... |  | LOW |
| The GKE metadata server is disabled | CKV_GCP_69 | LOW |
| GCP Kubernetes Engine cluster not using Release Channel for ... | CKV_GCP_70 | INFO |
| GCP Kubernetes Engine Clusters have binary authorization dis... | CKV_GCP_66 | LOW |
| GCP GitHub Actions OIDC trust policy is insecurely configure... | CKV_GCP_125 | HIGH |
| Google Cloud Logging Policies | CKV_GCP_111 |  |
| Kubernetes RBAC users are not managed with Google Groups for... | CKV_GCP_65 | LOW |

---

## Detailed Policy Descriptions

---

## Spanner Database does not have drop protection enabled

**Prisma Cloud Policy ID:** 6e358244-f073-4e92-8938-423710980f94

**Checkov ID:** CKV_GCP_120

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying whether the Spanner Database in Google Cloud Platform has drop protection enabled. The absence of this setting could lead to accidental deletion or losses of databases. "Drop protection" shields against the inadvertent dropping or deleting of a database, thus ensuring data persistency and integrity. Consequently, not having this setting activated can be a considerable risk, especially for mission-critical scenarios where any data loss could have damaging impacts on the business.

### Fix - Buildtime

*Terraform*

* *Resource:* google_spanner_database
* *Arguments:* enable_drop_protection

To fix this issue, you need to add the `enable_drop_protection` argument to the `google_spanner_database` resource in your Terraform code and set its value to `true`.

[source,hcl]
----
resource "google_spanner_database" "database" {
  name     = "spanner-database"
  ...
+ enable_drop_protection = true
}
----



---

## GCP PostgreSQL instance database flag log_duration is not set to on

**Prisma Cloud Policy ID:** f2f61d99-95dc-4a3c-9684-c6d7370316fc

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy verifies if the 'log_duration' flag is set to 'on' for a PostgreSQL database in Google Cloud Platform (GCP). The 'log_duration' flag, when turned on, logs the duration of each completed SQL command that was run on the PostgreSQL instance.

If this configuration is not enabled, it could lead to less visibility in monitoring and diagnosing database performance issues. This lack of insight can introduce difficulties when trying to troubleshoot or optimize performance because durations of SQL commands are crucial to understanding where potential slowdowns or bottlenecks may lie. So, leaving 'log_duration' off can limit the ability to effectively manage the database.

### Fix - Buildtime

*Terraform*

* *Resource:* google_sql_database_instance
* *Arguments:* settings.database_flags

To fix this issue, you need to ensure that the 'log_duration' flag in the PostgreSQL database is set to 'on'. 

[source,hcl]
----
resource "google_sql_database_instance" "db" {
  name             = "db-instance"
  database_version = "POSTGRES_9_6"
  region           = "us-central1"

  settings {
    database_flags {
      name  = "log_duration"
      value = "on"
    }
  }
}
----

In the above code, 'log_duration' is set to 'on' for the PostgreSQL instance. This means that each statement's duration will be logged, enhancing the visibility and traceability of operations conducted on your database, further strengthening its security against any potential unauthorized access or actions.



---

## GCP PostgreSQL instance database flag log_executor_stats is not set to off

**Prisma Cloud Policy ID:** af5d8441-00f5-46db-aa34-ec90cc8a949e

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to make sure that the 'log_executor_stats' flag is set to 'off' for PostgreSQL databases in Google Cloud Platform (GCP). The 'log_executor_stats' flag, when enabled, logs information about the performance of the executor stage of query execution in PostgreSQL. While this information can be useful for performance tuning, it can also generate a significant amount of log data, potentially leading to increased storage costs and making important log entries harder to find. Therefore, unless this level of logging is necessary, the policy suggests setting this flag to 'off' to discourage unnecessary logging.

### Fix - Buildtime

*Terraform*

* *Resource:* google_sql_database_instance
* *Arguments:* settings.database_flags

To fix this issue, you should set the 'log_executor_stats' flag value to 'off' for PostgreSQL database instances in your Terraform configuration. Before disabling, understand that this flag can provide useful metrics but may add extra overhead, so it's important to balance your needs accordingly.

[source,hcl]
```
resource "google_sql_database_instance" "default" {
  project  = "my-gcp-project"
  name     = "my-database"
  region   = "us-central1"

  settings {
    tier = "db-f1-micro"

    database_flags {
      name  = "log_executor_stats"
      value = "off"
    }
  }
}
```

The above code block configures a Google Cloud SQL PostgreSQL database instance with the 'log_executor_stats' flag set to 'off'. This will ensure that executor-level statistics for each query are not in the database log, thereby meeting the Checkov policy requirements, reducing unnecessary overhead, and potentially improving performance.



---

## GCP PostgreSQL instance database flag log_parser_stats is not set to off

**Prisma Cloud Policy ID:** 186a44a5-9530-4d85-9095-cbc1c417e7c8

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to verify if the 'log_parser_stats' flag in the PostgreSQL database is set to 'off'. This flag, when turned on, logs statistical information about query parsing and rewriting. While this might be useful for debugging, it can generate a vast amount of log data significantly consuming disk space, and may potentially lead to performance degradation. Therefore, for optimal performance and saving resources, it is generally recommended to set the 'log_parser_stats' flag to 'off' in a production environment.

### Fix - Buildtime

*Terraform*

* *Resource:* google_sql_database_instance
* *Arguments:* settings.database_flags

To fix the issue, you should ensure that the 'log_parser_stats' flag for your PostgreSQL database is set to 'off'. Here is an example of how to do it in your Terraform file:

[source,hcl]
----
resource "google_sql_database_instance" "default" {
  name             = "database"
  region           = "us-central1"

  database_version = "POSTGRES_11"

  settings {
    database_flags {
      name  = "log_parser_stats"
      value = "off"
    }
  }
}
----

The above code is secure because the 'log_parser_stats' flag is explicitly set to 'off'. The 'log_parser_stats' flag in PostgreSQL enables detailed statistics for the parser stage of query execution, including the number of created and used tokens and the number of created and used parse nodes. Logging these statistics can have a significant performance impact. So, having this flag off helps in reducing the overhead of unnecessary logging, decreasing the chance of slowed performance of your PostgreSQL database.



---

## GCP PostgreSQL instance database flag log_planner_stats is not set to off

**Prisma Cloud Policy ID:** 40087b14-6b4c-440e-b77c-0d6de2954b2f

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that the 'log_planner_stats' flag for PostgreSQL databases is set to 'off'. The 'log_planner_stats' flag is used to enable or disable logging of planner statistics in PostgreSQL. While logging these statistics might be useful for debugging or optimizing purposes, they could potentially contain sensitive information. Furthermore, having this flag set to 'on' could impact the performance of your database due to the overhead of logging. Therefore, it is generally recommended to have this flag set 'off' in a production environment to maintain security and optimal performance.

### Fix - Buildtime

*Terraform*

* *Resource:* google_sql_database_instance
* *Arguments:* settings.database_flags

To fix this issue, you need to add the 'log_planner_stats' setting within settings block in the database instance and set it to 'off'. This statement is an example of how you can define a database_instance:
```hcl
resource "google_sql_database_instance" "default" {
  name             = "test"
  region           = "us-central1"
  
  # ...

  database_version = "POSTGRES_9_6"

  settings {
    database_flags {
      name  = "log_planner_stats"
      value = "off"
    }
    
    # ...
  }
}
```

This code is secure because setting the 'log_planner_stats' to 'off' ensures that the planner's statistical data is not logged. This helps maintain the security of our database as it may prevent the accidental logging and exposure of sensitive data.



---

## GCP PostgreSQL instance database flag log_statement_stats is not set to off

**Prisma Cloud Policy ID:** dc45b7cd-27d4-41d2-a111-acedc0e5d48c

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is examining whether the 'log_statement_stats' flag for PostgreSQL databases is set to 'off'. The 'log_statement_stats' setting controls whether detailed statistics on each statement that is executed are included in the server's logs. If it is set to 'on', this would generate a lot of log output, especially for systems executing complex operations, which can easily fill up the storage media, affect database performance, and make the logs difficult to read. Moreover, the information collected by the 'log_statement_stats' could potentially contain sensitive data, thus posing a data exposure risk. Hence, it's recommended to set it to 'off' by default and only enable it temporarily when needed for debugging.

### Fix - Buildtime

*Terraform*

* *Resource:* google_sql_database_instance
* *Arguments:* settings.database_flags

To fix this issue, you need to ensure that the PostgreSQL database flag 'log_statement_stats' is set to 'off'. This can be achieved by including the flag in the settings of the managed PostgreSQL database instance like this:

[source,hcl]
----
resource "google_sql_database_instance" "default" {
   name             = "default"
   database_version = "POSTGRES_9_6"
   region           = "us-central1"

   settings {
     database_flags {
        name  = "log_statement_stats"
        value = "off"
     }
   }
}
----

The provided code is secure because it turns off the PostgreSQL database flag 'log_statement_stats'. This flag, when turned on, causes the system to compute and report the detailed statement-level statistics about the workload of the PostgreSQL server. Turning off this flag is a good practice for the production database because intensive statistics gathering will likely have substantial overhead on the server's performance. Thus, setting 'log_statement_stats' to 'off' will enhance the performance of your PostgreSQL database.




---

## Google Cloud Platform network is not ensured to define a firewall

**Prisma Cloud Policy ID:** ff0cddec-1bf3-4bdd-a8e9-a988620792f0

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that a Google Cloud Platform (GCP) network has a defined firewall and is not using the default firewall settings. By using the default firewall settings, a network may expose vulnerabilities or unnecessary access points, thereby increasing the risk of unauthorized access and potential data breaches. Therefore, it is essential to define a custom firewall rule that aligns with the specific security needs of the network.

### Fix - Buildtime

*Terraform*

* *Resource:* google_compute_network, google_compute_firewall

To fix this issue, you need to create a new firewall in the GCP network and make sure it does not use the default firewall. You can do this by defining it in your Terraform scripts. 

[source,go]
---
resource "google_compute_firewall" "default" {
  name    = "test-firewall"
  network = google_compute_network.default.self_link

  allow {
    protocol = "icmp"
  }
  allow {
    protocol = "tcp"
    ports    = ["80", "443"]
  }
}

resource "google_compute_network" "default" {
  name                    = "test-network"
  auto_create_subnetworks = "false"
}
---

This Terraform code creates custom network and firewall which does not rely on default firewall. The firewall rule `test-firewall` is associated with the custom network `test-network`, thus the GCP network no longer uses the default firewall. It has specific rules which only allows traffic on ICMP protocol and TCP ports 80 and 443, reducing the attack surface.



---

## GCP Kubernetes Engine Clusters have Alpha cluster feature enabled

**Prisma Cloud Policy ID:** d49d0b8f-790f-412c-b59f-9ccdd0bca8f8

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The policy is checking to ensure that the 'alpha cluster' feature is disabled in Google Cloud Platform's (GCP) Kubernetes engine clusters. This is important because enabling the alpha cluster feature can present several potential issues.

First, it reduces stability: Alpha features are not stable and are likely to change in future Kubernetes versions, which can cause disruptions to the functioning of deployed applications. Second, it increases security risks: These features are not subject to the same level of scrutiny as stable API versions, so their usage can inadvertently expose the cluster to potential security vulnerabilities. Lastly, it can lead to poor resource management because some alpha features might consume more resources than stable features â€” leading to inefficiency and increased costs. For these reasons, it's important to disable the 'alpha cluster' feature in GCP Kubernetes engine clusters.

### Fix - Buildtime

*Terraform*

* *Resource:* google_container_cluster
* *Arguments:* enable_kubernetes_alpha

In order to fix the issue, you have to make sure that the 'enable_kubernetes_alpha' option is set to false for all GCP Kubernetes Engine Clusters. This can be done using the following Terraform code:

[source,go]
----
resource "google_container_cluster" "my_cluster" {
  name = "my-cluster"
  
  ...

  enable_kubernetes_alpha = false
}
----

The above code makes sure that the 'alpha cluster' feature is disabled. Google GKE alpha clusters are based on the alpha version of the GKE API, which is not recommended for production use as it includes features that are not fully tested, and may undergo significant changes in terms of stability, security, and breaking changes. Therefore, production environments should always use GKE standard clusters which are stable and secure.



---

## GCP SQL MySQL DB instance point-in-time recovery backup (Binary logs) is not enabled

**Prisma Cloud Policy ID:** 25f41a54-717e-410c-a2ae-fb293dc2ed6d

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that a MySQL DB instance has a point-in-time recovery backup configured. Point-in-time recovery allows you to restore your database to any second during your retention period, up to the last five minutes. Not having this setup can be risky as it might result in data loss if there is an issue or outage. By not using point-in-time recovery backup, you are potentially putting your data at risk in the event of a disaster or data corruption issue. Therefore, it's crucial to have this backup configuration in place to safeguard your data.

### Fix - Buildtime

*Terraform*

* *Resource:* google_sql_database_instance
* *Arguments:* database_version, settings.backup_configuration.binary_log_enabled

To fix this, you need to enable Point-In-Time Recovery (PITR) in your MySQL DB instance. Please ensure the `backup_window` and `backup_retention_period` attributes are configured optimally. Here's some example code:

[source,hcl]
----
resource "google_sql_database_instance" "default" {
  name             = "mysql-instance"
  region           = "us-central1"
  database_version = "MYSQL_5_6"

  settings {
    tier  = "db-f1-micro"

    backup_configuration {
      enabled            = true
+     binary_log_enabled = true
      start_time         = "05:00" // specify a convenient time
    }
  }

  backup_window {
    start_time = "05:00"
  }

  backup_retention_period = 30
}
----

In the above example, we've enabled backups by setting `enabled` to `true` under `backup_configuration`. `binary_log_enabled` is also set to `true` to ensure binary logging (necessary for point-in-time recovery) is enabled. The `start_time` attribute is set to schedule the backup at a specific time. Also, `backup_retention_period` has been set to `30` days to hold backups.


---

## GCP cloud storage bucket with uniform bucket-level access disabled

**Prisma Cloud Policy ID:** f0e09192-0716-11eb-adc1-0242ac120002

**Checkov ID:** CKV_GCP_29

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

For a user to access a Cloud Storage resource only one of the systems needs to grant the user permission.
Cloud IAM is used throughout Google Cloud and allows you to grant a variety of permissions at bucket and project levels.
ACLs have limited permission options, are used only by Cloud Storage, and allow you to grant permissions on a per-object basis.
Cloud Storage has uniform bucket-level access that supports a uniform permissions system.
Using this feature disables ACLs for all Cloud Storage resources.

Access to Cloud Storage resources is granted exclusively through Cloud IAM.
Enabling uniform bucket-level access guarantees that if a Storage bucket is not publicly accessible, no object in the bucket is publicly accessible.

We recommend you enable uniform bucket-level access on Cloud Storage buckets.
Uniform bucket-level access is used to unify and simplify how you grant access to your Cloud Storage resources.
Cloud Storage offers two systems that act in parallel for granting users permission to access your buckets and objects:

* Cloud Identity and Access Management (Cloud IAM)
* Access Control Lists (ACLs).

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/storage/browser [Cloud Storage].

. From the * list of buckets*, select the name of the desired bucket.

. Near the top of the page, click the * Permissions* tab.

. In the text box that begins * This bucket uses fine-grained access control*, click * Edit*.

. A pop-up menu opens.
+
Select * Uniform*.

. Click * Save*.


* CLI Command* 


Set the option to on for uniformbucketlevelaccess, using the following command: `gsutil uniformbucketlevelaccess set on gs://BUCKET_NAME/`
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_storage_bucket
* *Arguments:* uniform_bucket_level_access is set to true,


[source,go]
----
resource "google_storage_bucket" "examplea" {
    name     = "terragoat-${var.environment}"
    bucket_policy_only = true
 +   uniform_bucket_level_access = true
}
----



---

## GCP SQL Instances do not have SSL configured for incoming connections

**Prisma Cloud Policy ID:** b497449f-7a19-49e0-a715-8d0cc95090e9

**Checkov ID:** CKV_GCP_6

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Cloud SQL is a fully managed relational database service for MySQL, PostgreSQL and SQL Server.
It offers data encryption at rest and in transit, Private connectivity with VPC and user-controlled network access with firewall protection.
Cloud SQL creates a server certificate automatically when a new instance is created.
We recommend you enforce all connections to use SSL/TLS.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_sql_database_instance" "main" {
  name             = "main-instance"
  database_version = "POSTGRES_14"
  region           = "us-central1"

  settings {
    # Second-generation instance tiers are based on the machine
    # type. See argument reference below.
    tier = "db-f1-micro"
    ip_configuration {
        ssl_mode = "TRUSTED_CLIENT_CERTIFICATE_REQUIRED"
    }
  }
}
----




---

## GCP SQL database instance does not have backup configuration enabled

**Prisma Cloud Policy ID:** 8c45d706-65cc-440f-a60c-d635a3ad503a

**Checkov ID:** CKV_GCP_14

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Cloud SQL is a fully managed relational database service for MySQL, PostgreSQL and SQL Server.
It offers data encryption at rest and in transit, Private connectivity with VPC and user-controlled network access with firewall protection.
Backups provide a way to restore a Cloud SQL instance to recover lost data or recover from a problem with your instance.
We recommend you enable automated backups for instances that contain data of high importance.


[source,go]
----
resource "google_sql_database_instance" "main" {
  name             = "main-instance"
  database_version = "POSTGRES_14"
  region           = "us-central1"
  settings {
    backup_configuration {
        enabled = True
    }
  }
}
----

---

## GCP BigQuery dataset is publicly accessible

**Prisma Cloud Policy ID:** 181a00f7-9ca4-45a7-9e2a-b8ebd12223ff

**Checkov ID:** CKV_GCP_15

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Dataset-level permissions help determine which users, groups, and service accounts are allowed to access tables, views, and table data in a specific BigQuery dataset.
You can configure BigQuery permissions at a higher level in the Cloud IAM resource hierarchy.
Your configurations are inherited and based on the IAM structure you select to apply.
We recommend you ensure private datasets remain private by avoiding the *All Authenticated Users* option which  gives all Google account holders access to the dataset, and makes the dataset public.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_bigquery_dataset" "pass_special_group" {
  dataset_id                  = "example_dataset"
  friendly_name               = "test"
  description                 = "This is a test description"
  location                    = "US"

  access {
    role          = "READER"
    special_group = "projectReaders"
  }
}
----



---

## GCP KMS Symmetric key not rotating in every 90 days

**Prisma Cloud Policy ID:** 287ab1bc-62f5-4b2c-92a7-43c9ee7c6bb6

**Checkov ID:** CKV_GCP_43

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Google Cloud Key Management Service stores cryptographic keys in a hierarchical structure designed for access control management.
The format for the rotation schedule depends on the client library used.
In Terraform, the rotation period unit must be seconds.
A key is a named object representing a cryptographic key used for a specific purpose, including data protection.
The key material, the actual bits used for encryption, can change over time as new key versions are created.
A collection of files could be encrypted with the same key and people with decrypt permissions on that key would be able to decrypt those files.
We recommend you set a key rotation period, including start time.
A key can be created with a specified rotation period, which is the time when new key versions are generated automatically.
A key can also be created with a specified next rotation time.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/security/kms [Cryptographic Keys].

. Select the specific key ring.

. From the list of keys, select the specific key and Click on the blade (3 dots) on the right side of the pop up.

. Click * Edit rotation period*.

. On the pop-up window, * Select a new rotation period* in days;
+
this should be less than 90 days.
+
Then select a * Starting on* date;
+
this is when the rotation period begins.


* CLI Command* 


Update and schedule rotation by * ROTATION_PERIOD* and * NEXT_ROTATION_TIME* for each key:
----
gcloud kms keys update new
--keyring=KEY_RING
--location=LOCATION
--nextrotation-time=NEXT_ROTATION_TIME
--rotation-period=ROTATION_PERIOD
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_kms_crypto_key
* *Arguments:* rotation_period


[source,go]
----
resource "google_kms_crypto_key" "key" {
  name            = "crypto-key-example"
  key_ring        = google_kms_key_ring.keyring.id
+ rotation_period = "7776000s"
}
----


---

## GCP VM disks not encrypted with Customer-Supplied Encryption Keys (CSEK)

**Prisma Cloud Policy ID:** 952d8fdc-ad1f-4c19-ab00-1258d2745424

**Checkov ID:** CKV_GCP_37

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Customer-Supplied Encryption Keys (CSEK) are a feature in Google Cloud Storage and Google Compute Engine.
Google Compute Engine encrypts all data at rest by default.
Compute Engine handles and manages this encryption automatically, with no additional action required.
When you provide your own encryption keys Compute Engine uses your key to protect the Google-generated keys used to encrypt and decrypt your data.
Only users that provide the correct key can use resources protected by a customer-supplied encryption key.
Google does not store your keys on its servers and cannot access your protected data unless you provide the key.
If you forget or lose your key Google is unable to recover the key or to recover any data encrypted with that key.
To control and manage this encryption yourself, you must provide your own encryption keys.
We recommend you supply your own encryption keys for Google to use, at a minimum to encrypt business critical VM disks.
This helps protect the Google-generated keys used to encrypt and decrypt your data.

////

### Fix - Runtime


* GCP Console Currently there is no way to update the encryption of an existing disk.* 


Ensure you create new disks with Encryption set to Customer supplied.
To change the policy using the GCP Console, follow these steps:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/compute/disks [Compute Engine Disks].

. Click * CREATE DISK*.

. Set * Encryption type* to * Customer supplied*.

. In the dialog box, enter the * Key*.

. Select * Wrapped key*.

. Click * Create*.


* CLI Command* 


In the gcloud compute tool, encrypt a disk, use the following command: `--csek-key-file flag during instance creation`
If you are using an RSA-wrapped key, use the gcloud beta component and the following command:
----
gcloud (beta) compute instances create INSTANCE_NAME
--csek-key-file & lt;example-file.json>
----
To encrypt a standalone persistent disk, use the following command:
----
gcloud (beta) compute disks create DISK_NAME
--csek-key-file & lt;examplefile.json>
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_disk
* *Field:* disk_encryption_key


[source,go]
----
// Option 1
resource "google_compute_disk" "default" {

  ...
  
+  disk_encryption_key {
+    raw_key = <raw key>
  or
+    kms_key_self_link = <key link>
    }
 +  boot_disk {
 +    disk_encryption_key_raw = <encryption key>
    }

}
// Option 2
resource "google_compute_instance" "default" {
  
  ...
  
+  boot_disk {
+    disk_encryption_key_raw = <encryption key>
    }
}
----


---

## GCP VM instance with Shielded VM features disabled

**Prisma Cloud Policy ID:** 17ad5166-9858-47e8-85ea-e42575a2112e

**Checkov ID:** CKV_GCP_39

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Shielded VMs are virtual machines (VMs) on a Google Cloud Platform hardened by a set of security controls that help defend against rootkits and bootkits.
Shielded VM offers verifiable integrity on your Compute Engine VM instances, so you can be confident your instances have not been compromised by boot- or kernel-level malware or rootkits.
The verifiable integrity of a Shielded VM is achieved through the use of Secure Boot and integrity monitoring, see below for further details.
We recommend you launch Compute instances with Shielded VM enabled to defend against advanced threats, and ensure that the boot loader and firmware on your VMs are signed and untampered.
Shielded VM instances run firmware signed and verified using Google's Certificate Authority, ensuring the instance's firmware is unmodified and the root of trust for Secure Boot is established.
*Secure Boot* is a virtual trusted platform module (vTPM)-enabled Measured Boot.
It helps ensure that the system only runs authentic software by verifying the digital signature of all boot components and halting the boot process if signature verification fails.
*Integrity monitoring* helps you understand and make decisions about the state of your VM instances.
The Shielded VM vTPM enables Measured Boot by performing the measurements needed to create the integrity policy baseline used for comparison with measurements from subsequent VM boots to determine any changes.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/compute/instances [VM instances].

. Select the _instance name_ to view the * VM instance details* page.

. Stop the instance, by clicking * STOP*.

. When the instance has stopped, click * EDIT*.

. In the * Shielded VM* section, turn on both * vTPM* and* Integrity Monitoring**.

. Optionally, if you do not use any custom or unsigned drivers on the instance, turn on * Secure Boot*.

. To modify the instance, click * SAVE*.

. To restart the instance, click * START*.


* CLI Command* 


You can only enable Shielded VM options on instances that have Shielded VM support.
For a list of Shielded VM public images, run the gcloud compute images list command with the following flags: _gcloud compute images list --project gce-uefi-images --no-standard-images_

. To stop the instance, use the following command: `gcloud compute instances stop INSTANCE_NAME`

. To update the instance, use the following command: `gcloud compute instances update INSTANCE_NAME --shielded-vtpm --shielded-vmintegrity-monitoring`

. Optionally, if you do not use any custom or unsigned drivers on the instance, to turn on secure boot use the following command: `gcloud compute instances update INSTANCE_NAME --shielded-vm-secure-boot`

. To restart the instance, use the following command: `gcloud compute instances start INSTANCE_NAME`
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_instance
* *Arguments:* enable_integrity_monitoring - set to true by default, should not be overriden, i.e should not be set to false.
enable_vtpm - set to true by default, should not be overriden, i.e should not be set to false.


[source,go]
----
resource "google_compute_instance" "default" {
  name         = "test"
  machine_type = "n1-standard-1"
  zone         = "us-central1-a"
  boot_disk {}
+    shielded_instance_config {
-        enable_integrity_monitoring = false
-        enable_vtpm                 = false
        }
}
----



---

## GCP VM instance configured with default service account

**Prisma Cloud Policy ID:** 68ab0618-0716-11eb-adc1-0242ac120002

**Checkov ID:** CKV_GCP_30

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The default Compute Engine service account has Editor role on the project, allowing read and write access to most Google Cloud Services.
We recommend you configure your instance to not use the default Compute Engine service account.
You should create a new service account and assign only the permissions needed by your instance.
This helps defend against compromised VM privilege escalations and prevent an attacker from gaining access to all of your project.

NOTE: The default Compute Engine service account is named: __[PROJECT_NUMBER]__-compute@developer.gserviceaccount.com.


////

### Fix - Runtime
* GCP Console To change the policy using the GCP Console, follow these steps:*

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/compute/instances [VM instances].

. Click on the instance name to go to its * VM instance details* page.

. Click * STOP*, then click * EDIT*.

. Under the section * Service Account*, select a service account.
+
You may first need to create a new service account.
+
[WARNING]
====
Do not select the default Compute Engine service account.
====

. Click * Save* and then click * START*.


* CLI Command*



. Stop the instance:
----
gcloud compute instances stop INSTANCE_NAME
----

. Update the instance:
----
gcloud compute instances set-service-account INSTANCE_NAME -
-serviceaccount=SERVICE_ACCOUNT
----

. Restart the instance:
----
gcloud compute instances start INSTANCE_NAME
----
////

### Fix - Buildtime


*Terraform*


* *Resource:* google_compute_instance
* *Field:* service_account
* *Arguments:* email = &lt;email other than the default service_account's&gt;


[source,go]
----
resource "google_compute_instance" "default" {
  name         = "test"
  machine_type = "n1-standard-1"
  zone         = "us-central1-a"
+  service_account {
    scopes = ["userinfo-email", "compute-ro", "storage-ro"]
-    email  = "[PROJECT_NUMBER]-compute@developer.gserviceaccount.com"
+    email  = "example@email.com"
  }
}
----



---

## GCP IAM primitive roles are in use

**Prisma Cloud Policy ID:** 1d700141-3d41-4bf3-8a7a-89684fb8b066

**Checkov ID:** CKV_GCP_49

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The IAM role is an identity with specific permissions.
An IAM role is similar to an IAM user: it has a Google identity with permission policies that determine what the identity can and cannot do in Google Cloud.
Certain IAM roles contain permissions that enable a user with the role to impersonate or manage service accounts in a GCP project through IAM inheritance from a higher resource, i.e., project binding.

We recommend you do not set IAM role bindings with known dangerous roles that enable impersonation at the project level.
The following roles enable identities to impersonate all service account identities within a project if the identity is granted the role at the project, folder, or organization level.

The following list includes our current recommendations for dangerous roles, however, it is not exhaustive as permissions and roles change frequently.

*Primitive Roles*:

* roles/owner
* roles/editor

*Predefined Roles*:

* roles/iam.securityAdmin
* roles/iam.serviceAccountAdmin
* roles/iam.serviceAccountKeyAdmin
* roles/iam.serviceAccountUser
* roles/iam.serviceAccountTokenCreator
* roles/iam.workloadIdentityUser
* roles/dataproc.editor
* roles/dataproc.admin
* roles/dataflow.developer
* roles/resourcemanager.folderAdmin
* roles/resourcemanager.folderIamAdmin
* roles/resourcemanager.projectIamAdmin
* roles/resourcemanager.organizationAdmin
* roles/cloudasset.viewer
* roles/cloudasset.owner

*Service Agent Roles*:

Service agent roles should not be used for any identities other than the Google managed service account they are associated with.

* roles/serverless.serviceAgent
* roles/dataproc.serviceAgent

### Fix - Buildtime


*Terraform* 


* *Resource:*  google_project_iam_member  google_project_iam_binding
* *Arguments:* role


[source,text]
----
resource "google_project_iam_member" "example" {
  project  = "project/1234567"
- role    =  <ANY OF THE ROLES LISTED ABOVE>
  member  = "user:test@example-project.iam.gserviceaccount.com"
}
----

[source,text]
----
resource "google_project_iam_binding" "example" {
  project  = "project/1234567"
- role    =  <ANY OF THE ROLES LISTED ABOVE>
  members  = [
  "user:test@example-project.iam.gserviceaccount.com",
  ]
}
----


---

## GCP VM instance using a default service account with Cloud Platform access scope

**Prisma Cloud Policy ID:** 7e4e6196-4922-4efd-acb9-7a4afc1c379a

**Checkov ID:** CKV_GCP_31

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

When an instance is configured with *Compute Engine default service account* with Scope *Allow full access to all Cloud APIs*, based on IAM roles assigned to the user(s) accessing Instance, it may result in privilege escalation.
For example, a user may have permission to perform cloud operations and API calls that they are not required to perform.
Along with the ability to optionally create, manage and use user managed custom service accounts, Google Compute Engine provides default service account *Compute Engine default service account* for an instances to access necessary cloud services.
*Project Editor* role is assigned to *Compute Engine default service account* for this service account to have almost all capabilities over all cloud services, except billing.
When *Compute Engine default service account* is assigned to an instance it can operate in three scopes:

. *Allow default access*: Allows only minimum access required to run an Instance (Least Privileges).

. *Allow full access to all Cloud APIs*: Allows full access to all the cloud APIs/Services (too much access).

. *Set access for each API*: Allows Instance administrator to choose only those APIs that are needed to perform specific business functionality expected by instance.
+
We recommend you do not assign instances to default service account *Compute Engine default service account* with Scope *Allow full access to all Cloud APIs*.
+
This supports the principle of least privileges and helps prevent potential privilege escalation,

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/compute/instances [VM instances].

. Select the impacted VM instance.

. If the instance is not stopped, click * Stop*.
+
Wait for the instance to stop.

. Click * Edit*.

. Scroll down to the * Service Account* section.

. Select a different service account or ensure * Allow full access to all Cloud APIs* is not selected.

. To save your changes, click * Save*.

. Click * START*.


* CLI Command* 



. Stop the instance:
----
gcloud compute instances stop INSTANCE_NAME
----

. Update the instance:
----
gcloud compute instances set-service-account INSTANCE_NAME
--serviceaccount=SERVICE_ACCOUNT
--scopes [SCOPE1, SCOPE2...]
----

. Restart the instance:
----
gcloud compute instances start INSTANCE_NAME
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_instance
* *Field:* service_account
* *Arguments:* If** email** is set to the default service account, or not specified, *scope* should not contain full access api.


[source,go]
----
resource "google_compute_instance" "default" {
  name         = "test"
  machine_type = "n1-standard-1"
  zone         = "us-central1-a"
  service_account {
-    scopes = ["https://www.googleapis.com/auth/cloud-platform"]
-    email  = "[PROJECT_NUMBER]-compute@developer.gserviceaccount.com""
  }
}
----



---

## GCP IAM user are assigned Service Account User or Service Account Token creator roles at project level

**Prisma Cloud Policy ID:** a74559b6-54e1-41ad-9ac3-cd7f838e8c18

**Checkov ID:** CKV_GCP_41

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

A service account is a special Google account that belongs to an application or a VM, instead of to an individual end-user.
Application/VM-Instance uses the service account to call the service's Google API so that end-users are not directly involved.
The service account resource has IAM policies attached to it to determine who can use the service account.
Users with IAM roles to update the *App Engine* and *Compute Engine* instances, such as *App Engine Deployer* and *Compute Instance Admin*, can run code as the service accounts used to run these instances.

This enables users to indirectly gain access to resources for which the service accounts have access.
Similarly, SSH access to a *Compute Engine* instance may also provide the ability to execute code as that instance/Service account.
Your organization may have multiple user-managed service accounts configured for a project.
Granting the** iam.serviceAccountUser *or **iam.serviceAserviceAccountTokenCreatorccountUser* roles to a user for a project gives the user access to all service accounts in the project, including service accounts created in the future.

This can result in elevation of privileges by using service accounts and corresponding *Compute Engine* instances.
To implement least privileges best practices, IAM users should not be assigned the *Service Account User* or *Service Account Token Creator* roles at the project level.
These roles should be assigned to a user for a specific service account, giving that user access to the service account.

The *Service Account User* allows a user to bind a service account to a long-running job service.
The *Service Account Token Creator* role allows a user to directly impersonate, or assert, the identity of a service account.
We recommend you assign the Service Account User (iam.serviceAccountUser) and Service Account Token Creator *iam.serviceAccountTokenCreator* roles to a user for a specific service account rather than assigning the role to a user at project level.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/compute/iam-admin/iam [IAM Admin].

. Click on the filter table text bar.
+
Type: _Role: Service Account User_

. Click the * Trash* icon in front of the role * Service Account User* for every user listed as a result of a filter.

. Click on the filter table text bar.
+
Enter _Role: Service Account Token Creator_

. Click the * Trash* icon in front of the role * Service Account Token Creator* for every user listed as a result of a filter.


* CLI Command* 



. Using a text editor, remove the bindings with * roles/iam.serviceAccountUser* and * roles/iam.serviceAccountTokenCreator*.

. Update the project's IAM policy: `gcloud projects set-iam-policy PROJECT_ID iam.json`.

////

### Fix - Buildtime


*Terraform* 


* *Resource:*  google_project_iam_binding  google_project_iam_member
* *Arguments:* role


[source,go]
----
resource "google_project_iam_binding" "project" {
  project = "your-project-id"
- role    = "roles/iam.serviceAccountTokenCreator"
- role    = "roles/iam.serviceAccountUser"
}
----



---

## GCP IAM Service account does have admin privileges

**Prisma Cloud Policy ID:** 5bf5b89b-ebc3-4d84-858d-d1c0dbc4b61d

**Checkov ID:** CKV_GCP_42

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

A service account is a special Google account that belongs to an application or a VM, not to an individual end-user.
The application uses the service account to call the service's Google API so that users are not directly involved.
Service accounts represent service-level security of application or VM Resources, determined by the roles assigned to them.
Enrolling *ServiceAccount* with Admin rights gives full access to an assigned application or a VM.
A ServiceAccount Access holder can perform critical actions, such as delete and update change settings, without user intervention.
We recommend you do not grant Admin privileges for *ServiceAccount*.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/iam-admin/iam [IAM Admin].

. Navigate to * Members*.

. Identify * User-Managed user created* service account with roles containing * __Admin** or **__admin* or roles matching * Editor* or * Owner*.

. Click the * Trash* icon to remove the role from the member.
+
In this case service account.


* CLI Command* 



. Using a text editor, remove * Role* that contains * roles/__Admin** or **roles/__admin* or matches * roles/editor* or * roles/owner*.
+
Add a role to the bindings array that defines the group members and the role for those members.

. Update the project's IAM policy: `gcloud projects set-iam-policy PROJECT_ID iam.json`
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_project_iam_member
* *Arguments:* role + member


[source,go]
----
resource "google_project_iam_member" "project" {
  project = "your-project-id"
-  role    = "roles/owner"
-  member  = "user:test@example-project.iam.gserviceaccount.com"
}
----



---

## Roles impersonate or manage Service Accounts used at folder level

**Prisma Cloud Policy ID:** 4adc9593-2094-47a4-8810-c359d3cfd88d

**Checkov ID:** CKV_GCP_44

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The IAM role is an identity with specific permissions.
An IAM role is similar to an IAM user: it has a Google identity with permission policies that determine what the identity can and cannot do in Google Cloud.
Certain IAM roles contain permissions that enable a user with the role to impersonate or manage service accounts in a GCP folder through IAM inheritance from a higher resource, i.e., folder binding.

We recommend you do not set IAM role bindings with known dangerous roles that enable impersonation at the folder level.

The following roles enable identities to impersonate all service account identities within a project if the identity is granted the role at the project, folder, or organization level.

The following list includes our *current* recommendations for dangerous roles, however, it is not exhaustive as permissions and roles change frequently.

*Primitive Roles*:

* roles/owner
* roles/editor

*Predefined Roles and Service Agent Roles*:

Service agent roles should not be used for any identities other than the Google managed service account they are associated with.

* roles/iam.serviceAccountUser
* roles/iam.serviceAccountTokenCreator
* roles/iam.serviceAccountKeyAdmin
* roles/iam.serviceAccountAdmin
* roles/iam.workloadIdentityUser
* roles/deploymentmanager.editor
* roles/cloudbuild.builds.editor
* roles/aiplatform.customCodeServiceAgent
* roles/aiplatform.extensionServiceAgent
* roles/aiplatform.serviceAgent
* roles/apigateway.serviceAgent
* roles/apigee.serviceAgent
* roles/appengine.serviceAgent
* roles/appengineflex.serviceAgent
* roles/bigquerycontinuousquery.serviceAgent
* roles/bigquerydatatransfer.serviceAgent
* roles/bigqueryspark.serviceAgent
* roles/cloudbuild.serviceAgent
* roles/cloudconfig.serviceAgent
* roles/clouddeploy.serviceAgent
* roles/cloudfunctions.serviceAgent
* roles/cloudscheduler.serviceAgent
* roles/cloudtasks.serviceAgent
* roles/composer.serviceAgent
* roles/compute.serviceAgent
* roles/connectors.serviceAgent
* roles/dataflow.serviceAgent
* roles/dataproc.serviceAgent
* roles/eventarc.serviceAgent
* roles/integrations.serviceAgent
* roles/ml.serviceAgent
* roles/notebooks.serviceAgent
* roles/pubsub.serviceAgent
* roles/run.serviceAgent
* roles/serverless.serviceAgent
* roles/sourcerepo.serviceAgent
* roles/workflows.serviceAgent
* roles/iam.serviceAccountOpenIdTokenCreator
* roles/aiplatform.colabServiceAgent
* roles/backupdr.computeEngineOperator
* roles/backupdr.serviceAgent
* roles/batch.serviceAgent
* roles/clouddeploymentmanager.serviceAgent
* roles/cloudtpu.serviceAgent
* roles/compute.instanceGroupManagerServiceAgent
* roles/configdelivery.serviceAgent
* roles/container.serviceAgent
* roles/datapipelines.serviceAgent
* roles/dataplex.serviceAgent
* roles/dataprep.serviceAgent
* roles/dataproc.hubAgent
* roles/firebaseapphosting.serviceAgent
* roles/firebasemods.serviceAgent
* roles/gameservices.serviceAgent
* roles/genomics.serviceAgent
* roles/krmapihosting.anthosApiEndpointServiceAgent
* roles/krmapihosting.serviceAgent
* roles/lifesciences.serviceAgent
* roles/osconfig.serviceAgent
* roles/runapps.serviceAgent
* roles/securitycenter.securityResponseServiceAgent
* roles/workstations.serviceAgent
* roles/securesourcemanager.serviceAgent
* roles/assuredoss.admin
* roles/securitycenter.admin
* roles/vpcaccess.serviceAgent
* roles/cloudbuild.builds.builder
* roles/composer.worker
* roles/dataflow.admin
* roles/dataflow.developer
* roles/run.sourceDeveloper

### Fix - Buildtime


*Terraform* 


* *Resource:*  google_folder_iam_member  google_folder_iam_binding
* *Arguments:* role


[source,text]
----
resource "google_folder_iam_member" "example" {
  folder  = "folders/1234567"
- role    =  <ANY OF THE ROLES LISTED ABOVE>
  member  = "user:test@example-project.iam.gserviceaccount.com"
}
----

[source,text]
----
resource "google_folder_iam_binding" "example" {
  folder  = "folders/1234567"
- role    =  <ANY OF THE ROLES LISTED ABOVE>
  members  = [
  "user:test@example-project.iam.gserviceaccount.com",
  ]
}
----


---

## Roles impersonate or manage Service Accounts used at organizational level

**Prisma Cloud Policy ID:** ba6652a8-c848-494f-8f8d-1e8b908b667d

**Checkov ID:** CKV_GCP_45

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The IAM role is an identity with specific permissions.
An IAM role is similar to an IAM user: it has a Google identity with permission policies that determine what the identity can and cannot do in Google Cloud.

Certain IAM roles contain permissions that enable a user with the role to impersonate or manage service accounts in a GCP folder through IAM inheritance from a higher resource, i.e., folder binding.

We recommend you do not set IAM role bindings with known dangerous roles that enable impersonation at the organizational level.

The following roles enable identities to impersonate all service account identities within a project if the identity is granted the role at the project, folder, or organization level.
The following list includes our *current* recommendations for dangerous roles, however, it is not exhaustive as permissions and roles change frequently.

*Primitive Roles*:

* roles/owner
* roles/editor

*Predefined Roles and Service Agent Roles*:

Service agent roles should not be used for any identities other than the Google managed service account they are associated with.

* roles/iam.serviceAccountUser
* roles/iam.serviceAccountTokenCreator
* roles/iam.serviceAccountKeyAdmin
* roles/iam.serviceAccountAdmin
* roles/iam.workloadIdentityUser
* roles/deploymentmanager.editor
* roles/cloudbuild.builds.editor
* roles/aiplatform.customCodeServiceAgent
* roles/aiplatform.extensionServiceAgent
* roles/aiplatform.serviceAgent
* roles/apigateway.serviceAgent
* roles/apigee.serviceAgent
* roles/appengine.serviceAgent
* roles/appengineflex.serviceAgent
* roles/bigquerycontinuousquery.serviceAgent
* roles/bigquerydatatransfer.serviceAgent
* roles/bigqueryspark.serviceAgent
* roles/cloudbuild.serviceAgent
* roles/cloudconfig.serviceAgent
* roles/clouddeploy.serviceAgent
* roles/cloudfunctions.serviceAgent
* roles/cloudscheduler.serviceAgent
* roles/cloudtasks.serviceAgent
* roles/composer.serviceAgent
* roles/compute.serviceAgent
* roles/connectors.serviceAgent
* roles/dataflow.serviceAgent
* roles/dataproc.serviceAgent
* roles/eventarc.serviceAgent
* roles/integrations.serviceAgent
* roles/ml.serviceAgent
* roles/notebooks.serviceAgent
* roles/pubsub.serviceAgent
* roles/run.serviceAgent
* roles/serverless.serviceAgent
* roles/sourcerepo.serviceAgent
* roles/workflows.serviceAgent
* roles/iam.serviceAccountOpenIdTokenCreator
* roles/aiplatform.colabServiceAgent
* roles/backupdr.computeEngineOperator
* roles/backupdr.serviceAgent
* roles/batch.serviceAgent
* roles/clouddeploymentmanager.serviceAgent
* roles/cloudtpu.serviceAgent
* roles/compute.instanceGroupManagerServiceAgent
* roles/configdelivery.serviceAgent
* roles/container.serviceAgent
* roles/datapipelines.serviceAgent
* roles/dataplex.serviceAgent
* roles/dataprep.serviceAgent
* roles/dataproc.hubAgent
* roles/firebaseapphosting.serviceAgent
* roles/firebasemods.serviceAgent
* roles/gameservices.serviceAgent
* roles/genomics.serviceAgent
* roles/krmapihosting.anthosApiEndpointServiceAgent
* roles/krmapihosting.serviceAgent
* roles/lifesciences.serviceAgent
* roles/osconfig.serviceAgent
* roles/runapps.serviceAgent
* roles/securitycenter.securityResponseServiceAgent
* roles/workstations.serviceAgent
* roles/securesourcemanager.serviceAgent
* roles/assuredoss.admin
* roles/securitycenter.admin
* roles/vpcaccess.serviceAgent
* roles/cloudbuild.builds.builder
* roles/composer.worker
* roles/dataflow.admin
* roles/dataflow.developer
* roles/run.sourceDeveloper

### Fix - Buildtime


*Terraform* 


* *Resource:*  google_organization_iam_member  google_organization_iam_binding
* *Argument:* role


[source,text]
----
{
resource "google_organization_iam_member" "example" {
  org_id  = "your-org-id"
- role    =  <ANY OF THE ROLES LISTED ABOVE>
  member  = "user:test@example-project.iam.gserviceaccount.com"
}
----

[source,text]
----
resource "google_project_iam_binding" "example" {
  org_id  = "your-org-id"
- role    =  <ANY OF THE ROLES LISTED ABOVE>
  members  = [
  "user:test@example-project.iam.gserviceaccount.com",
  ]
}
----


---

## Default Service Account is used at project level

**Prisma Cloud Policy ID:** 6c154645-4580-48e4-a136-30612b5da14f

**Checkov ID:** CKV_GCP_46

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

A service account is a special Google account that belongs to an application or a VM, not to an individual end-user.
The application uses the service account to call the service's Google API so that users are not directly involved.
Service accounts represent service-level security of application or VM Resources, determined by the roles assigned to them.
The use of Default service accounts should be avoided, see below for details.
We recommend you do not set IAM role bindings using the default Compute Engine and App Engine service account.

* *Default Compute Engine Service Account*: Used by GKE, Compute, DataProc, DataFlow, Composer.
* *project-number-compute@developer.gserviceaccount.com*
* *Default Appspot Service Account*: Used by App Engine, Cloud Functions, App Engine based services.
* *project-id@appspot.gserviceaccount.com*

### Fix - Buildtime


*Terraform*


* *Resource:*  google_project_iam_member  google_project_iam_binding
* *Arguments:* member


[source,text]
----
resource "google_project_iam_member" "project" {
  project = "project/1234567"
  role    = "roles/owner"
- member  = "project-number-compute@developer.gserviceaccount.com"
- member  = "project-id@appspot.gserviceaccount.com"
}
----

[source,text]
----
resource "google_project_iam_member" "project" {
  project = "project/1234567"
  role    = "roles/owner"
- members  = [
      "project-number-compute@developer.gserviceaccount.com",
      "project-id@appspot.gserviceaccount.com"
     ]
}
----

---

## Default Service Account is used at organization level

**Prisma Cloud Policy ID:** 399fd728-52cd-42a8-8ed1-3b23b38651d5

**Checkov ID:** CKV_GCP_47

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

A service account is a special Google account that belongs to an application or a VM, not to an individual end-user.
The application uses the service account to call the service's Google API so that users are not directly involved.
Service accounts represent service-level security of application or VM Resources, determined by the roles assigned to them.
The use of Default service accounts should be avoided, see below for details.
We recommend you do not set IAM role bindings using the default Compute Engine and App Engine service account.
*Default Compute Engine Service Account*: Used by GKE, Compute, DataProc, DataFlow, Composer.
*project-number-compute@developer.gserviceaccount.com*
*Default Appspot Service Account*: Used by App Engine, Cloud Functions, App Engine based services.
*project-id@appspot.gserviceaccount.com*

### Fix - Buildtime


*Terraform* 


* *Resource:*  google_organization_iam_member  google_organization_iam_binding
* *Arguments:* member


[source,text]
----
resource "google_organization_iam_member" "organization" {
  org_id = "your-org-id"
  role    = "roles/owner"
- member  = "project-number-compute@developer.gserviceaccount.com"
- member  = "project-id@appspot.gserviceaccount.com"
}
----

[source,text]
----
resource "google_organization_iam_member" "organization" {
  org_id = "your-org-id"
  role    = "roles/owner"
- members  = [
      "project-number-compute@developer.gserviceaccount.com",
      "project-id@appspot.gserviceaccount.com"
     ]
}
----


---

## Default Service Account is used at folder level

**Prisma Cloud Policy ID:** f5f3d0db-2599-4b01-aced-b5f2a69525ec

**Checkov ID:** CKV_GCP_48

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

A service account is a special Google account that belongs to an application or a VM, not to an individual end-user.
The application uses the service account to call the service's Google API so that users are not directly involved.
Service accounts represent service-level security of application or VM Resources, determined by the roles assigned to them.
The use of Default service accounts should be avoided, see below for details.
We recommend you do not set IAM role bindings using the default Compute Engine and App Engine service account.
*Default Compute Engine Service Account*: Used by GKE, Compute, DataProc, DataFlow, Composer.
*project-number-compute@developer.gserviceaccount.com*
*Default Appspot Service Account*: Used by App Engine, Cloud Functions, App Engine based services.
*project-id@appspot.gserviceaccount.com*

### Fix - Buildtime


*Terraform* 


* *Resource:*  google_folder_iam_member  google_folder_iam_binding
* *Arguments:* role + member


[source,text]
----
resource "google_folder_iam_member" "folder" {
  folder = "folders/1234567"
  role    = "roles/owner"
- member  = "project-number-compute@developer.gserviceaccount.com"
- member  = "project-id@appspot.gserviceaccount.com"
}
----

[source,text]
----
resource "google_folder_iam_member" "folder" {
  folder = "folders/1234567"
  role    = "roles/owner"
- members  = [
      "project-number-compute@developer.gserviceaccount.com",
      "project-id@appspot.gserviceaccount.com"
     ]
}
----


---

## GCP Kubernetes Engine Clusters have Cloud Logging disabled

**Prisma Cloud Policy ID:** 53793c32-dd41-430f-bbea-2f002ddafe42

**Checkov ID:** CKV_GCP_1

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Stackdriver is the default logging solution for clusters deployed on GKE.
Stackdriver logging is deployed to a new cluster by default, explicitly set to *opt-out*.
Stackdriver logging collects only the container's standard output and standard error streams.
To ingest logs, Stackdriver logging agent must be deployed to each node in the cluster.
Stackdriver provides a single-pane-of-glass view of metrics, logs, and traces through Kubernetes Engine clusters and workloads.
We recommend you use Stackdriver logging as a unified data logging solution for GKE workloads unless additional observability tooling is already in place.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_container_cluster" "primary" {
  name     = "my-gke-cluster"
  location = "us-central1"
  remove_default_node_pool = true
  initial_node_count       = 1
  logging_service = "logging.googleapis.com/kubernetes"
}
----



---

## GKE control plane is public

**Prisma Cloud Policy ID:** f3d16b54-4fb0-4e19-a797-a257c0078c70

**Checkov ID:** CKV_GCP_18

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The GKE cluster control plane and nodes have internet routable addresses that can be accessed from any IP address by default.
Direct internet access to nodes can be disabled by specifying the Gcloud tool option *enable-private-nodes* at cluster creation.
We recommend you disable direct internet access to nodes at cluster creation and ensure clusters use master authorized networks and private nodes to reach the control plane by whitelisted CIDRs, nodes within the cluster VPC and Google management jobs.
We also recommend you limit the exposure of the cluster control plane and nodes to the internet.
These settings can only be set at cluster creation time and help ensure sensitive controllers are not exposed to external access.

### Fix - Buildtime


*Terraform* 


[source,go]
----
resource "google_container_cluster" "primary" {
  name               = "marcellus-wallace"
  location           = "us-central1-a"
  initial_node_count = 3
  private_cluster_config {
        enable_private_nodes = true
    }
 }
----


---

## GCP Kubernetes Engine Clusters Basic Authentication is set to Enabled

**Prisma Cloud Policy ID:** 6e125379-081e-4b06-a7ba-f04da2f0901a

**Checkov ID:** CKV_GCP_19

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

GKE supports multiple secure authentication methods, including service account bearer tokens, OAuth tokens, x509 client certificates.
Basic authentication and client certificate issuance are disabled by default for clusters created with GKE 1.12 and later.
We recommend you use Cloud IAM, or an alternative secure authentication mechanism, as the identity provider for GKE clusters.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_container_cluster" "pass2" {
  name               = "google_cluster"
  monitoring_service = "monitoring.googleapis.com"
  master_authorized_networks_config {}
  master_auth {
    username = ""
    password = ""
    client_certificate_config {
      issue_client_certificate = false
    }
  }

}
----



---

## GCP Kubernetes Engine Clusters have Master authorized networks disabled

**Prisma Cloud Policy ID:** e1b70bb4-bb77-4326-93d5-5dd9c5170d3f

**Checkov ID:** CKV_GCP_20

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Authorized networks allow whitelisting of specific CIDR ranges and permit IP addresses in those ranges to access the cluster master endpoint using HTTPS.
GKE uses both TLS and authentication to secure access to the cluster master endpoint from the public Internet.
This approach enables the flexibility to administer the cluster from anywhere.
We recommend you enable *master authorized networks* in GKE clusters.
Using authorized networks you will be able further restrict access to specified sets of IP addresses.

### Fix - Buildtime


*Terraform* 




[source,go]
----
{
 "resource "google_container_cluster" "primary" {
  name               = "marcellus-wallace"
  location           = "us-central1-a"
  initial_node_count = 3
  master_auth {
    client_certificate_config {
      issue_client_certificate = false
    }

  }
  master_authorized_networks_config {
    cidr_blocks {
      cidr_block ="10.10.10.10/0"
      display_name = "foo"
    }

  }
}

",
}
----



---

## GCP Kubernetes Engine Clusters without any label information

**Prisma Cloud Policy ID:** 1a4127c1-6acd-4aca-9010-4eaa776e3ee0

**Checkov ID:** CKV_GCP_21

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

Labels are key, value pairs that are attached to objects intended to be used to specify identifying attributes of objects that are meaningful and relevant to users, but do not directly imply semantics to the core system.
Labels can be used to organize and select subsets of objects.
Labels can be attached to objects at creation time and subsequently added and modified at any time.
Each object can have a set of key/value labels defined.
Each Key must be unique for a given object.
Labels enable users to map their own organizational structures onto system objects in a loosely coupled fashion, without requiring clients to store these mappings.
We recommend you configure GKE clusters with labels.

### Fix - Buildtime


*Terraform* 

* *Resource:* google_container_cluster
* *Arguments:* resource_labels

Ensure your `google_container_cluster` has at least one `resource_labels` value.

[source,go]
----
resource "google_container_cluster" "example" {
  ...
+  resource_labels = {
+    environment = "production"
+    team        = "backend"
+  }
  ...
}
----



---

## GCP Kubernetes Engine Clusters not using Container-Optimized OS for Node image

**Prisma Cloud Policy ID:** e41fea47-678f-4aeb-97a8-bdf721d08e57

**Checkov ID:** CKV_GCP_22

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

GKE enables users to select the operating system image that runs on each node.
You can also upgrade an existing cluster to use a different node image type.
GKE supports several OS images using the main container runtime directly integrated with Kubernetes, including *cos_containerd* and *ubuntu_containerd*.
We recommend you use *cos_containerd* and *ubuntu_containerd* to enhance node security.
*Containerd* is an industry-standard container runtime component that regularly updates security fixes and patches, providing better support, security, and stability than other images.

////

### Fix - Runtime


* Gcloud CLI* 


Use this following command to upgrade the cluster to use the `COS` image:
[,bash]
----
gcloud container clusters upgrade --image-type cos cluster-name
----
----
To upgrade a specific node-pool add the flag/argument `--node-pool node-pool-name`.
////

### Fix - Buildtime


*Terraform* 


Add the *image_type* argument into the *node_config* bloc to your *google_container_cluster* or *google_container_node_pool* resource:

----
hcl
node_config {
image_type   = "COS"
}
----

It should force the cluster to recreate a node following the new configuration.
For further information please follow this link: https://www.terraform.io/docs/providers/google/r/container_cluster.html#image_type


---

## GCP Kubernetes Engine Clusters have Alias IP disabled

**Prisma Cloud Policy ID:** 63b162f4-628c-4d4a-a094-63c12ebc4ba2

**Checkov ID:** CKV_GCP_23

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

In GKE, clusters can be set apart based on how they route traffic from one pod to another.
A cluster that uses alias IP ranges is called a VPC-native cluster.
A cluster that uses Google Cloud Routes is called a routes-based cluster.
We recommend you create Kubernetes clusters with alias IP ranges enabled.
Alias IP ranges allow Pods to directly access hosted services without using a NAT gateway.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_container_cluster" "primary" {
  name     = "my-gke-cluster"
  location = "us-central1"
  remove_default_node_pool = true
  initial_node_count       = 1
  ip_allocation_policy
  {
  }
}
----



---

## GCP Kubernetes Engine Clusters have Legacy Authorization enabled

**Prisma Cloud Policy ID:** f57baa2a-6039-4a17-94e8-0be723bcdc75

**Checkov ID:** CKV_GCP_7

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Kubernetes RBAC (Role-Based Access Control) can be used to grant permissions to resources at the cluster and namespace level.
It allows defining roles with rules containing a set of permissions.
RBAC has significant security advantages and is now stable in Kubernetes, superseding  the benefits of legacy authorization with ABAC (Attribute-Based Access Control).
We recommend you disable ABAC authorization and use RBAC in GKE instead.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_container_cluster" "primary" {
  name     = "my-gke-cluster"
  location = "us-central1"
  remove_default_node_pool = true
  initial_node_count       = 1
  logging_service = "logging.googleapis.com/kubernetes"
  enable_legacy_abac = false
}
----



---

## GCP Kubernetes Engine Clusters have Cloud Monitoring disabled

**Prisma Cloud Policy ID:** ca4b4654-d36a-4b17-a055-9c5063fa2f41

**Checkov ID:** CKV_GCP_8

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Stackdriver is the default logging solution for clusters deployed on GKE.
Stackdriver logging is deployed to a new cluster by default, explicitly set to *opt-out*.
Stackdriver logging collects only the container's standard output and standard error streams.
To ingest logs, Stackdriver logging agent must be deployed to each node in the cluster.
Stackdriver provides a single-pane-of-glass view of metrics, logs, and traces through Kubernetes Engine clusters and workloads.
We recommend you use Stackdriver logging as a unified data logging solution for GKE workloads unless additional observability tooling is already in place.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_container_cluster" "primary" {
  name     = "my-gke-cluster"
  location = "us-central1"
  remove_default_node_pool = true
  initial_node_count       = 1
  monitoring_service = "monitoring.googleapis.com/kubernetes"
}
----



---

## GCP Kubernetes cluster node auto-repair configuration disabled

**Prisma Cloud Policy ID:** 0e72ff6d-9d6e-4fa1-8c3b-b815b9e4d459

**Checkov ID:** CKV_GCP_9

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Auto-repairing mode in GKE is an automated service that identifies and repairs a failing node to maintain a healthy running state.
GKE makes periodic checks on the health state of each node in the cluster.
If a node fails consecutive health checks over an extended time period, GKE initiates a repair process for that node.
We recommend automatic node repair is enabled on kubernetes clusters to provide continued operation of mission critical nodes and ensuring applications are operating based on their pre-defined specs, minimized downstream failures and redundant alerting and triage.

////

### Fix - Runtime


* Gcloud CLI* 


Use the following command line to enable the node-pool automatic repair feature:
[,bash]
----
gcloud container node-pools update pool-name
--cluster cluster-name \
--zone compute-zone \
--enable-autorepair
----

More information here: https://cloud.google.com/kubernetes-engine/docs/how-to/node-auto-repai
////

### Fix - Buildtime


*Terraform* 


Add the following code bloc into your `google_container_node_pool` resource:

----
management {
auto_repair  = true
}
----

If you don't have a separated node-pool resource on your terraform codebase, you can refer to the *Gcloud CLI* part.
You will first need to recover the name of the node pool through the console or the CLI.
Please be reminded that it is best practice to delete the default node-pool from the cluster and to create a specific one using the *google_container_node_pool* resource.
More information here: https://cloud.google.com/kubernetes-engine/docs/how-to/node-auto-repair


---

## GCP Kubernetes cluster node auto-upgrade configuration disabled

**Prisma Cloud Policy ID:** f70918b1-7c19-4de6-b851-967bea5648ba

**Checkov ID:** CKV_GCP_10

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Node *auto-upgrade* keeps nodes up-to-date with the latest cluster master version when your master is updated on your behalf.
When a new cluster or node pool is created, node *auto-upgrade* is enabled as default.
We recommend you ensure *auto-upgrade* is enabled.
Automatic node upgrade ensures that when new binaries are released you instantly get a fix with the latest security issues resolved.
GKE will automatically ensure that security updates are applied and kept up to date.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_container_node_pool" "primary_preemptible_nodes" {
  name       = "my-node-pool"
  cluster    = google_container_cluster.primary.id
  node_count = 1
  management {
    auto_upgrade = true
  }
    ]
  }
}
----



---

## GCP Kubernetes Engine private cluster has private endpoint disabled

**Prisma Cloud Policy ID:** 1478c66d-2911-4a19-80fb-ddc36ab2a270

**Checkov ID:** CKV_GCP_25

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Private clusters enable isolation of nodes from any inbound and outbound connectivity to the public internet.
This is achieved as the nodes have internal RFC 1918 IP addresses only.
In private clusters, the cluster master has private and public endpoints.
You can configure which endpoint should be enabled or disabled to control access to the public internet.
We recommend you enable private cluster when creating Kubernetes clusters.
By creating a private cluster, the nodes will have a reserved set of IP addresses, ensuring their workloads are isolated from the public internet.

### Fix - Buildtime


*Terraform* 


Add Block: *private_cluster_config* with attribute  *enable_private_nodes* set to _true_.


[source,go]
----
resource "google_container_cluster" "cluster" {
...
+ private_cluster_config {
+   enable_private_nodes=true
+ }
...
}
----



---

## GCP Kubernetes Engine Clusters have Network policy disabled

**Prisma Cloud Policy ID:** 6ddbfdfe-3936-43d0-8157-97a7899beae6

**Checkov ID:** CKV_GCP_12

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Defining a network policy helps ensure that a compromised front-end service in your application cannot communicate directly with an external interface, for example, a billing or an accounting service several levels down.
Network policy rules can ensure that Pods and Services in a given namespace cannot access other Pods or Services in a different namespace.
We recommend you enable Network Policy on kubernetes engine clusters to determine which Pods and Services can access one another inside your cluster.
This ensures only the required services are communicating and no explicitly indicated traffic is able to reach private clusters.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_container_cluster" "pass" {
  name = "google_cluster"
  network_policy {
    enabled = true
  }
}
----



---

## GCP Kubernetes engine clusters have client certificate disabled

**Prisma Cloud Policy ID:** 4b071d02-1ade-4935-a166-fd5ba04ae198

**Checkov ID:** CKV_GCP_13

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Kubernetes uses client certificates, bearer tokens, an authenticating proxy, HTTP basic auth or OAuth app to authenticate API requests through authentication plugins.
As HTTP requests are made to the API server, plugins attempt to associate the following attributes with the request.
We recommend you ensure Kubernetes engine clusters are authenticated using OAuth method and not using client certificates as before after service latest upgrade.

### Fix - Buildtime


*Terraform* 




[source,go]
----
{
 "resource "google_container_cluster" "primary" {
  name               = "marcellus-wallace"
  location           = "us-central1-a"
  initial_node_count = 3
  master_auth {
    client_certificate_config {
      issue_client_certificate = false
    }

  }
  node_config {
    # Google recommends custom service accounts that have cloud-platform scope and permissions granted via IAM Roles.
    service_account = google_service_account.default.email
    oauth_scopes = [
      "https://www.googleapis.com/auth/cloud-platform"
    ]
    labels = {
      foo = "bar"
    }

    tags = ["foo", "bar"]
  }

  timeouts {
    create = "30m"
    update = "40m"
  }

}
",
}
----



---

## GCP Kubernetes Engine Clusters have pod security policy disabled

**Prisma Cloud Policy ID:** b654ab07-f39a-4a35-9dac-2948a61e03c2

**Checkov ID:** CKV_GCP_24

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

*PodSecurityPolicy* is an admission controller resource created to validate requests to create and update Pods on your cluster.
The *PodSecurityPolicy* defines a set of conditions that Pods must meet to be accepted by the cluster.
When a request to create or update a Pod does not meet the conditions in the PodSecurityPolicy, that request is rejected and an error is returned.
We recommend you enable PodSecurityPolicy Controller on Kubernetes engine clusters.

////

### Fix - Runtime


* Gcloud CLI To update the cluster to enable the PodSecurityPolicy Controller, use this command:* 


----
gcloud beta container clusters update cluster-name --enable-pod-security-policy
----
More information at: https://cloud.google.com/kubernetes-engine/docs/how-to/pod-security-policies?hl=en [https://cloud.google.com/kubernetes-engine/docs/how-to/pod-security-policies]
////

### Fix - Buildtime


*Terraform* 


First, be sure to have the *google-beta* provider setup in the *google_container_cluster*, then add the following block of code:


[source,go]
----
pod_security_policy_config {
    enabled = true
}
----

More information at: https://www.terraform.io/docs/providers/google/r/container_cluster.html#pod_security_policy_config


---

## GCP VPC Flow logs for the subnet is set to Off

**Prisma Cloud Policy ID:** 3a83223b-821a-494b-8456-6dfc22fc58d9

**Checkov ID:** CKV_GCP_26

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Flow Logs capture information about IP traffic going to and from network interfaces.
This information can be used to detect anomalous traffic and insight about security workflows.
You can view and retrieve flow log data in Stackdriver Logging.
VPC networks and subnetworks provide logically isolated and secure network partitions to launch Google Cloud Platform (GCP) resources.
When Flow Logs are enabled for a subnet, VMs within that subnet report on all Transmission Control Protocol (TCP) and User Datagram Protocol (UDP) flows.
Each VM samples the inbound and outbound TCP and UDP flows it sees, whether the flow is to or from another VM, a host in the on-premises datacenter, a Google service, or a host on the Internet.
If two GCP VMs are communicating and both are in subnets that have VPC Flow Logs enabled, both VMs report the flows.
We recommended you set *Flow Logs* to *On* to capture this data.
Because the volume of logs may be high, you may wish to enable flow logs only for business-critical VPC Network Subnets.
Flow Logs supports the following use cases:
* Network monitoring
* Understanding network usage and optimizing network traffic expenses
* Network forensics
* Real-time security analysis

////

### Fix - Runtime


* GCP Console* 



. Open the VPC network GCP Console https://console.cloud.google.com/networking/networks/list.

. Click the name of a subnet to display the * Subnet details* page.

. Click the * EDIT* button.

. Set * Flow Logs * to * On*.

. Click * Save*.


* CLI Command* 


To set Private Google access for a network subnet, run the following command:
----
gcloud compute networks subnets update [SUBNET_NAME]
--region [REGION]
--enable-flow-logs
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_subnetwork
* *Arguments:* log_config


[source,go]
----
resource "google_compute_subnetwork" "example" {
  name          = "log-test-subnetwork"
  ip_cidr_range = "10.2.0.0/16"
  region        = "us-central1"
  network       = google_compute_network.custom-test.id

+ log_config {
    aggregation_interval = "INTERVAL_10_MIN"
    flow_sampling        = 0.5
    metadata             = "INCLUDE_ALL_METADATA"
  }
}
----



---

## GCP Storage Bucket does not have Access and Storage Logging enabled

**Prisma Cloud Policy ID:** aee21917-3cff-4004-b965-79fb52cff952

**Checkov ID:** CKV_GCP_62

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Some resources  require a record of who access them and when.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_storage_bucket
* *Arguments:* logging/log_bucket to specify a Bucket to store access log in.


[source,go]
----
resource "google_storage_bucket" "logging" {
  name     = "jgwloggingbucket"
  location = var.location
  uniform_bucket_level_access = true
+  logging {
+    log_bucket = "mylovelybucket"
+  }
}
----



---

## GCP storage bucket is logging to itself

**Prisma Cloud Policy ID:** 53dd2bfd-1b3c-4b7a-9eea-bad3c148cd15

**Checkov ID:** CKV_GCP_63

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

A check to ensure that the specified logging bucket is not itself.
A bucket must not log access to itself, logging requires a second separate bucket.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_storage_bucket This check will trigger if you attempt to self reference:


[source,go]
----
resource "google_storage_bucket" "mylovelybucket" {
  name     = "mylovelybucket"
  location = var.location
  uniform_bucket_level_access = true
  logging {
    log_bucket = "mylovelybucket"
    }
}
----



---

## GCP Firewall rule allows all traffic on SSH port (22)

**Prisma Cloud Policy ID:** 49a154e8-6049-4317-bbb5-0c90cb078f94

**Checkov ID:** CKV_GCP_2

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Firewall rules setup fine-grained allow/deny traffic policies to and from a VM.
Enabled rules are always enforced, and help protect instances from unwanted traffic.
Firewall rules are defined at the network level, and only apply to the network where they are created.
Every VPC functions as a distributed firewall.
While firewall rules are defined at the network level, connections are allowed or denied on a per-instance basis.
A default network is pre-populated with firewall rules that allow incoming traffic to instances.
The *default-allow-ssh* rule permits ingress connections on TCP port 22 from any source to any instance in the network.
We recommend you restrict or remove the *default-allow-ssh* rule when you no longer need it.

////

### Fix - Runtime


* Procedure* 



. List your firewall rules.
+
You can view a list of all rules or just those in a particular network.

. Click the rule * default-allow-ssh*.

. Click * Delete*.

. Click* Delete** again to confirm.


* CLI Command* 


`gcloud compute firewall-rules delete default-allow-ssh`
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_firewall
* *Arguments:* deny.

The deny block supports: *protocol* (Required)  The IP protocol to which this rule applies.
The protocol type is required when creating a firewall rule.
This value can either be one of the following well known protocol strings (tcp, udp, icmp, esp, ah, sctp, ipip), or the IP protocol number.
*ports* (Optional)  An optional list of ports to which this rule applies.
This field is only applicable for UDP or TCP protocol.
Each entry must be either an integer or a range.
If not specified, this rule applies to connections through any port.
Example inputs include: ["22"], ["80","443"], and ["12345-12349"].


[source,go]
----
resource "google_compute_firewall" "default" {
  name    = "test-firewall"
  network = google_compute_network.default.name

  allow {
    protocol = "icmp"
  }

  deny {
    protocol = "ssh"
    ports    = ["22"]
  }
}
----


---

## GCP Projects have OS Login disabled

**Prisma Cloud Policy ID:** 82dcb04d-0fae-4d38-9692-fc7dabc0e50c

**Checkov ID:** CKV_GCP_34

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling OSLogin ensures that SSH keys used to connect to instances are mapped with IAM users.
Revoking access to IAM user will revoke all the SSH keys associated with that particular user.
It facilitates centralized and automated SSH key pair management.
This is useful in handling cases such as response to compromised SSH key pairs and/or revocation of external/third-party/Vendor users.
We recommend you enable OSLogin to bind SSH certificates to IAM users and facilitates effective SSH certificate management.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/compute/metadata [Metadata].

. Click * Edit*.

. Add a metadata entry where the key is * enable-oslogin* and the value is * TRUE*.

. To apply changes, click * Save*.

. For every instances that overrides the project setting, go to the * VM Instances* page at https://console.cloud.google.com/compute/instances.

. Click the name of the instance on which you want to remove the metadata value.

. To edit the instance settings go to the top of the instance details page and click * Edit*.

. Under * Custom metadata*, remove any entry with key * enable-oslogin* and the value is * FALSE*.

. To apply your changes to the instance, navigate to the bottom of the instance details page and click * Save*.


* CLI Command* 



. To configure oslogin on the project, use the following command:

----
gcloud compute project-info add-metadata --metadata enable-oslogin=TRUE
----

. To remove instance metadata that overrides the project setting, use the following command:

----
gcloud compute instances remove-metadata INSTANCE_NAME --keys=enable-oslogin
----

Optionally, you can enable two factor authentication for OS login.
For more information, see https://cloud.google.com/compute/docs/oslogin/setup-two-factor-authentication.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_project_metadata
* *Arguments:* enable-oslogin
* *Resource:* google_compute_instance
* *Arguments:* enable-oslogin  Should not override project metadata: should not be set to false.


[source,go]
----
//Option 1
resource "google_compute_project_metadata" "default" {
  metadata = {
+    enable-oslogin = true
  }
}

//Option 2
resource "google_compute_instance" "default" {
  name         = "test"
  machine_type = "n1-standard-1"
  zone         = "us-central1-a"
  boot_disk {}
  metadata = {
-     enable-oslogin = false
  }
}
----



---

## GCP VM instances have serial port access enabled

**Prisma Cloud Policy ID:** a7e6ca7c-8b47-4556-9a34-d2ab88347b4b

**Checkov ID:** CKV_GCP_35

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Interacting with a serial port is often referred to as the serial console.
It is similar to using a terminal window: input and output is entirely in text mode with no graphical interface or mouse support.
If the interactive serial console on an instance is enabled, clients can attempt to connect to that instance from any IP address.
For security purposes interactive serial console support should be disabled.
A virtual machine instance has four virtual serial ports.
Interacting with a serial port is similar to using a terminal window: input and output is entirely in text mode with no graphical interface or mouse support.
The instance's BIOS operating system and other system-level entities write output to the serial ports and accept input, for example, commands and responses to prompts.
Typically, these system-level entities use the first serial port (port 1).
Serial port 1 is often referred to as the serial console.
The interactive serial console does not support IP-based access restrictions, for example, an IP whitelist.
If you enable the interactive serial console on an instance, clients can connect to that instance from any IP address.
This allows anybody with the correct SSH key, username, project ID, zone, and instance name to connect to that instance.
To stop this type of access interactive serial console support should be disabled.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to * Computer Engine*.

. Navigate to * VM instances*.

. Select the specific VM.

. Click * Edit*.

. Clear the checkbox * Enable connecting to serial ports*, located below the * Remote access* block.

. Click * Save*.


* CLI Command* 


To disable an instance use one of the following commands:

----
gcloud compute instances add-metadata INSTANCE_NAME
--zone=ZONE
--metadata=serial-port-enable=false
----

OR

----
gcloud compute instances add-metadata INSTANCE_NAME
--zone=ZONE
--metadata=serial-port-enable=0
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_instance
* *Arguments:* serial-port-enable By default set to false.


[source,go]
----
resource "google_compute_instance" "default" {
  name         = "test"
  machine_type = "n1-standard-1"
  zone         = "us-central1-a"
  boot_disk {}
  metadata = {
-     serial-port-enable = true
  }
}
----



---

## GCP VM instances have IP Forwarding enabled

**Prisma Cloud Policy ID:** bb3cb1ba-55f8-4c14-b299-777d7be79697

**Checkov ID:** CKV_GCP_36

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The Compute Engine instance cannot forward a packet unless the source IP address of the packet matches the IP address of the instance.
GCP will not deliver a packet with a destination IP address different to the IP address of the instance receiving the packet.
Both capabilities are required when using instances to help route packets.
To enable this source and destination IP check, disable the *canIpForward* field.
The *canIpForward* field allows an instance to send and receive packets with non-matching destination or source IPs.
We recommend the forwarding of data packets be disabled to prevent data loss and information disclosure.

////

### Fix - Runtime


* GCP Console The canIpForward setting  can only be edited at instance creation time.* 


It is recommended to * delete* the instance and * create* a new one with canIpForward set to * False*.
To change the policy using the GCP Console, follow these steps:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/compute/instances [VM instances].

. Select the * VM Instance* to remediate.

. Click * Delete*.

. On the * VM Instances* page, click * CREATE INSTANCE*.

. Create a new instance with the desired configuration.
+
NOTE: By default, a new instance is configured to not allow IP forwarding.



* CLI Command* 



. To * delete* an instance, use the following command: `gcloud compute instances delete INSTANCE_NAME`

. To * create* a new instance to replace it with * IP forwarding set to Off*, use the following command: `gcloud compute instances create`
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_instance
* *Arguments:* can_ip_forward  By default set to false.


[source,go]
----
resource "google_compute_instance" "default" {
  name         = "test"
  machine_type = "n1-standard-1"
  zone         = "us-central1-a"
- can_ip_forward = true
}
----



---

## GCP Firewall rule allows all traffic on RDP port (3389)

**Prisma Cloud Policy ID:** 34175634-0e4a-4e9d-9c77-0c75390b8bdc

**Checkov ID:** CKV_GCP_3

**Severity:** INFO

**Subtype:** Run, Build

**Frameworks:** Terraform,TerraformPlan

### Description

Firewall rules setup fine grained allow/deny traffic policies to and from a virtual machine (VM).
Enabled rules are always enforced, and help protecting instances from unwanted traffic.
Firewall rules are defined at the network level, and only apply to the network where they are created.
Every VPC functions as a distributed firewall.
While firewall rules are defined at the network level, connections are allowed or denied on a per-instance basis.
A default network is pre-populated with firewall rules that allow incoming traffic to instances.
The *default-allow-rdp* rule permits ingress connections on TCP port 3389 from any source to any instance in the network.
We recommend you restrict or remove the *default-allow-rdp* rule when you no longer need it.

////

### Fix - Runtime


* Procedure* 



. List your firewall rules.
+
You can view a list of all rules or just those in a particular network.

. Click the rule "default-allow-rdp" to delete.

. Click Delete.

. Click Delete again to confirm.


* CLI Command* 


`gcloud compute firewall-rules delete default-allow-rdp`
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_firewall
* *Arguments:* deny.

The deny block supports: *protocol* (Required) The IP protocol to which this rule applies.
The protocol type is required when creating a firewall rule.
This value can either be one of the following well known protocol strings (tcp, udp, icmp, esp, ah, sctp, ipip), or the IP protocol number.
*ports* (Optional) An optional list of ports to which this rule applies.
This field is only applicable for UDP or TCP protocol.
Each entry must be either an integer or a range.
If not specified, this rule applies to connections through any port.
Example inputs include: ["22"], ["80","443"], and ["12345-12349"].


[source,go]
----
{
 "resource "google_compute_firewall" "default" {
  name    = "test-firewall"
  network = google_compute_network.default.name

  allow {
    protocol = "icmp"
  }


  deny {
    protocol = "tcp"
    ports    = ["3389"]
  }

",
}
----



---

## GCP project is using the default network

**Prisma Cloud Policy ID:** c2cf4439-9ac2-44b8-a0d2-7076cf82c29a

**Checkov ID:** CKV_GCP_27

**Severity:** MEDIUM

**Subtype:** Build, Run

**Frameworks:** Terraform,TerraformPlan

### Description

The *auto_create_network* setting in a Google Cloud Project controls whether a default network is automatically created for the project. 
Having a default network in place can pose security risks as it may not conform to the organization's custom networking and security requirements. 
To improve the security posture of your Google Cloud environment, it's recommended to disable the automatic creation of a default network. 
This allows for the manual setup of a network that aligns with specific security policies and configurations.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_project
* *Argument:* auto_create_network

By setting *auto_create_network* to *false*, you ensure that no default network is created, enabling more granular control over the networking environment of your Google Cloud Project.

[source,go]
----
resource "google_project" "your_project" {
  name                = "Your Project Name"
  project_id          = "your-project-id"
  org_id              = "your-org-id"
  billing_account     = "your-billing-account-id"
+ auto_create_network = false
}
----


---

## GCP HTTPS Load balancer is set with SSL policy having TLS version 1.1 or lower

**Prisma Cloud Policy ID:** 513244c1-c014-4f65-9613-247db7c2932a

**Checkov ID:** CKV_GCP_4

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Secure Sockets Layer (SSL) policies determine what port Transport Layer Security (TLS) features clients are permitted to use when connecting to load balancers.
SSL policies control the features of SSL in Google Cloud SSL proxy load balancer and external HTTP(S) load balancers.
By default, HTTP(S) Load Balancing and SSL Proxy Load Balancing use a set of SSL features that provides good security and wide compatibility.
To prevent usage of insecure features, SSL policies should use one of the following three options:

. At least TLS 1.2 with the MODERN profile;
+
or

. The RESTRICTED profile, because it effectively requires clients to use TLS 1.2 regardless of the chosen minimum TLS version;
+
or

. A CUSTOM profile that does not support any of the following features:
+
* TLS_RSA_WITH_AES_128_GCM_SHA256
+
* TLS_RSA_WITH_AES_256_GCM_SHA384
+
* TLS_RSA_WITH_AES_128_CBC_SHA
+
* TLS_RSA_WITH_AES_256_CBC_SHA
+
* TLS_RSA_WITH_3DES_EDE_CBC_SHA
+
Load balancers are used to efficiently distribute traffic across multiple servers.
+
Both SSL proxy and HTTPS load balancers are external load balancers: they distribute traffic from the Internet to a GCP network.
+
GCP customers can configure load balancer SSL policies with a minimum TLS version (1.0, 1.1, or 1.2) that clients can use to establish a connection, along with a profile (Compatible, Modern, Restricted, or Custom) that specifies permissible and insecure cipher suites.
+
It is easy for customers to configure a load balancer without knowing they are permitting outdated cipher suites.
+
It is possible to define SSL policies to control the features of SSL that your load balancer negotiates with clients.
+
An SSL policy can be configured to determine the minimum TLS version and SSL features that are enabled in the load balancer.
+
We recommend you select TLS 1.2 as the minimum TLS version supported.

////

### Fix - Runtime


* GCP Console If the * TargetSSLProxy* or * TargetHttpsProxy* does not have an SSL policy configured, create a new SSL policy.* 


Otherwise, modify the existing insecure policy.
To change the policy using the GCP Console, follow these steps:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/net-security/sslpolicies [SSL Policies].

. Click on the name of the insecure policy to go to its * SSL policy details* page.

. Click * EDIT*.

. Set * Minimum TLS version* to * TLS 1.2*.

. Set * Profile* to * Modern* or * Restricted*.

. Alternatively, if the user selects the profile * Custom*, make sure that the following features are disabled:
+
* TLS_RSA_WITH_AES_128_GCM_SHA256
+
* TLS_RSA_WITH_AES_256_GCM_SHA384
+
* TLS_RSA_WITH_AES_128_CBC_SHA
+
* TLS_RSA_WITH_AES_256_CBC_SHA
+
* TLS_RSA_WITH_3DES_EDE_CBC_SHA


* CLI Command* 



. For each insecure SSL policy, update it to use secure cyphers:

----
gcloud compute ssl-policies update NAME
[--profile COMPATIBLE|MODERN|RESTRICTED|CUSTOM]
--min-tls-version 1.2 [--custom-features FEATURES]
----

. If the target proxy has a GCP default SSL policy, use the following command corresponding to the proxy type to update it:

----
gcloud compute target-ssl-proxies update TARGET_SSL_PROXY_NAME
--ssl-policy SSL_POLICY_NAME
gcloud compute target-https-proxies update TARGET_HTTPS_POLICY_NAME
--sslpolicy SSL_POLICY_NAME
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_ssl_policy
* *Arguments:* profile = MODERN
* *Resource:* google_compute_ssl_policy
* *Arguments:* profile = CUSTOM custom_features = []


[source,go]
----
//Option 1
resource "google_compute_ssl_policy" "modern-profile" {
  name            = "nonprod-ssl-policy"
+ profile         = "MODERN"
+ min_tls_version = "TLS_1_2"
}

//Option 2
resource "google_compute_ssl_policy" "custom-profile" {
  name            = "custom-ssl-policy"
+ profile         = "CUSTOM"
  min_tls_version = "TLS_1_2"
+ custom_features = ["TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384", "TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384"]
}
----



---

## GCP SQL database is publicly accessible

**Prisma Cloud Policy ID:** b024e482-2425-4fa4-80b2-9c386879cea3

**Checkov ID:** CKV_GCP_11

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Cloud SQL is a fully managed relational database service for MySQL, PostgreSQL, and SQL Server.
It offers data encryption at rest and in transit, Private connectivity with VPC and user-controlled network access with firewall protection.
It is possible to configure Cloud SQL to have a public IPv4 address.
This means your cluster can accept connections from specific IP addresses, or a range of addresses, by adding authorized addresses to your instance.
We do not recommend this option.
We recommend you ensure Cloud SQL Database Instances are not publicly accessible, to help secure against attackers scanning the internet in search of public databases.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to the Cloud SQL Instances page.

. Click the instance name to open its Overview page.

. Select the * Connections* tab.

. Select * Private IP* checkbox.

. A drop-down list shows the available networks in your project.
+
If your project is the service project of a Shared VPC, VPC networks from the host project are also shown.
+
If you have configured private services access: Select the VPC Network you want to use

. A drop-down shows the IP address range you allocated.

. Click * Connect*.

. Click * Save*.
+
To let Cloud SQL allocate an IP address for you.

. Select the default VPC network.

. Click * Allocate and connect*.

. Click * Save*.


* CLI Command* 


VPC_NETWORK_NAME is the name of your chosen VPC network, for example: my-vpc-network.
The --network parameter value is in the format: https://www.googleapis.com/compute/alpha/projects/ [PROJECT_ID]/global/networks/[VPC_NETWORK_NAME]


[source,shell]
----
{
 "gcloud --project=[PROJECT_ID] beta sql instances patch [INSTANCE_ID]
       --network=[VPC_NETWORK_NAME]
       --no-assign-ip",
}
----

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_network
* *Arguments:* private_network (Optional)  The VPC network from which the Cloud SQL instance is accessible for private IP.

For example, projects/myProject/global/networks/default.
Specifying a network enables private IP.
Either ipv4_enabled must be enabled or a private_network must be configured.
This setting can be updated, but it cannot be removed after it is set.


[source,go]
----
resource "google_compute_network" "private_network" {
  provider = google-beta

  name = "private-network"
}

resource "google_compute_global_address" "private_ip_address" {
  provider = google-beta

  name          = "private-ip-address"
  purpose       = "VPC_PEERING"
  address_type  = "INTERNAL"
  prefix_length = 16
  network       = google_compute_network.private_network.id
}
----


---

## GCP Cloud DNS has DNSSEC disabled

**Prisma Cloud Policy ID:** 3fe0c24e-7e74-44b3-bbda-b3e68fb55f6c

**Checkov ID:** CKV_GCP_16

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

DNSSEC is a feature of the Domain Name System that authenticates responses to domain name lookups.
DNSSEC prevents attackers from manipulating or poisoning the responses to DNS requests.
We recommend you ensure DNSSEC is enabled in: any public DNS zone, the top level domain registry, and in the local DNS resolvers.

NOTE: If *visibility* is set to *private*, then DNSSEC cannot be set, and this policy will pass.


////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Click the DNSSEC setting for the existing managed zone.

. Select "On" in the pop-up menu.

. In the confirmation dialog, click * Enable*.


* CLI Command* 


You can enable DNSSEC for existing managed zones using the gcloud command line tool or the API: `gcloud dns managed-zones update EXAMPLE_ZONE --dnssec-state on`
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_dns_managed_zone
* *Arguments:* dnssec_config (Optional)  DNSSEC configuration Structure is documented below.


[source,go]
----
{
 "resource "google_dns_managed_zone" "example" {
        description  = "Company Domain name"
        dns_name     = "example.com."
        
      + dnssec_config { # forces replacement
          + kind          = "dns#managedZoneDnsSecConfig" # forces replacement
          + non_existence = "nsec3" # forces replacement
          + state         = "on" # forces replacement",
}
----


---

## RSASHA1 is used for Zone-Signing and Key-Signing Keys in Cloud DNS DNSSEC

**Prisma Cloud Policy ID:** aecd368d-a818-4928-821f-2e7e991260d3

**Checkov ID:** CKV_GCP_17

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

DNSSEC is a feature of the Domain Name System (DNS) that authenticates responses to domain name lookups.
There are several advanced DNSSEC configuration options you can use if DNSSEC is enabled for your managed zones.
These include: unique signing algorithms, denial of existence and the ability to use record types that require or recommend DNSSEC for their use.
When enabling DNSSEC for a managed zone, or creating a managed zone with DNSSEC, you can select the DNSSEC signing algorithms and the denial-of-existence type.
We do not recommend you use RSASHA1 unless you need it for compatibility reasons;
there is no security advantage to using it with larger key lengths.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_dns_managed_zone
* *Arguments:* *zone_signing_keys* - A list of Zone-signing key (ZSK) records.

Structure is documented below.
*key_signing_keys* - A list of Key-signing key (KSK) records.
Structure is documented below.
Additionally, the DS record is provided: The *key_signing_keys* and *zone_signing_keys* block supports: algorithm - String mnemonic specifying the DNSSEC algorithm of this key.
Immutable after creation time.
Possible values are ecdsap256sha256, ecdsap384sha384, rsasha1, rsasha256, and rsasha512.


[source,go]
----
{
 "resource "google_dns_managed_zone" "foo" {
  name     = "foobar"
  dns_name = "foo.bar."

  zone_signing_keys {
-   algorithm = "rsasha1"
  }

",
}
----


---

## GCP Kubernetes Engine Clusters using the default network

**Prisma Cloud Policy ID:** 8212ac16-362c-4555-b182-76e9963434fb

**Checkov ID:** CKV_GCP_27

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The default network has a pre-configured network configuration and automatically generates the following insecure firewall rules:

* *default-allow-internal*: Allows ingress connections for all protocols and ports among instances in the network.
* *default-allow-ssh*: Allows ingress connections on TCP port 22(SSH) from any source to any instance in the network.
* *default-allow-rdp*: Allows ingress connections on TCP port 3389(RDP) from any source to any instance in the network.
* *default-allow-icmp*: Allows ingress ICMP traffic from any source to any instance in   the network.
These automatically created firewall rules do not get audit logged and cannot be configured to enable firewall rule logging.

In addition, the default network is an auto mode network, which means that its subnets use the same predefined range of IP addresses.

As a result, it is not possible to use Cloud VPN or VPC Network Peering with the default network.
We recommend that a project should not have a default network to prevent use of default network.
Based on organization security and networking requirements, the organization should create a new network and delete the default network.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/networking/networks/list [VPC networks].

. Click the network named * default*.

. On the network detail page, click * EDIT*.

. Click * DELETE VPC NETWORK*.

. If needed, create a new network to replace the default network.


* CLI Command* 


For each Google Cloud Platform project:

. Delete the default network:  `gcloud compute networks delete default`

. If needed, create a new network to replace it:  `gcloud compute networks create & lt;network name>`

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_project
* *Arguments:* auto_create_network


[source,go]
----
resource "google_project" "my_project" {
  name       = "My Project"
  project_id = "your-project-id"
  org_id     = "1234567"
+ auto_create_network   = false
}
----


---

## GCP VM instances do have block project-wide SSH keys feature disabled

**Prisma Cloud Policy ID:** 34acea4f-dacf-477d-9d96-3dcc9f29ed41

**Checkov ID:** CKV_GCP_32

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Project-wide SSH keys are stored in Compute/Project-meta-data.
Project wide SSH keys can be used to login into all instances within a project.
Using project-wide SSH keys eases SSH key management.
If SSH keys are compromised, the potential security risk can impact all instances within a project.
We recommend you use Instance specific SSH keys instead of common/shared project-wide SSH key(s), to limit the attack surface should the SSH keys be compromised.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/compute/instances [VM instances].

. List all the instances in your project.

. Click the name of the Impacted instance.

. Click * Edit* in the toolbar.

. Under * SSH Keys*, navigate to * Block project-wide SSH keys **.

. To block users with project-wide SSH keys from connecting to this instance, select * Block project-wide SSH keys*.

. At the bottom of the page, click * Save*.
+
Repeat these steps for each impacted Instance.


* CLI Command* 


To block project-wide public SSH keys, set the metadata value to TRUE using the following command:
----
gcloud compute instances add-metadata INSTANCE_NAME
--metadata block-projectssh-keys=TRUE
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_instance
* *Field:* metadata
* *Arguments:* block-project-ssh-keys


[source,go]
----
resource "google_compute_instance" "default" {
  name         = "test"
  machine_type = "n1-standard-1"
  zone         = "us-central1-a"
  metadata = {
+     block-project-ssh-keys = true
  }
}
----



---

## GCP Projects do have OS Login disabled

**Prisma Cloud Policy ID:** 01eae80a-f04f-4fe2-a5ad-00a414f89c5e

**Checkov ID:** CKV_GCP_33

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling OSLogin ensures that SSH keys used to connect to instances are mapped with IAM users.
Revoking access to IAM user will revoke all the SSH keys associated with that particular user.
It facilitates centralized and automated SSH key pair management.
This is useful in handling cases such as response to compromised SSH key pairs and/or revocation of external/third-party/Vendor users.
We recommend you enable OSLogin to bind SSH certificates to IAM users and facilitates effective SSH certificate management.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/compute/metadata [Metadata].

. Click * Edit*.

. Add a metadata entry where the key is * enable-oslogin* and the value is * TRUE*.

. To apply changes, click * Save*.

. For every instances that overrides the project setting, go to the * VM Instances* page at https://console.cloud.google.com/compute/instances.

. Click the name of the instance on which you want to remove the metadata value.

. To edit the instance settings go to the top of the instance details page and click * Edit*.

. Under * Custom metadata*, remove any entry with key * enable-oslogin* and the value is * FALSE*.

. To apply your changes to the instance, navigate to the bottom of the instance details page and click * Save*.


* CLI Command* 



. Configure oslogin on the project using the following command:

----
gcloud compute project-info add-metadata --metadata enable-oslogin=TRUE
----

. Remove instance metadata that overrides the project setting, using the following command:

----
gcloud compute instances remove-metadata INSTANCE_NAME --keys=enable-oslogin
----

Optionally, you can enable two factor authentication for OS login.
For more information, see https://cloud.google.com/compute/docs/oslogin/setup-two-factor-authentication.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_project_metadata
* *Arguments:* enable-oslogin
* *Resource:* google_compute_instance
* *Arguments:* enable-oslogin Should not override project metadata: should not be set to false.


[source,go]
----
//Option 1
resource "google_compute_project_metadata" "default" {
  metadata = {
+    enable-oslogin = true
  }
}

//Option 2
resource "google_compute_instance" "default" {
  name         = "test"
  machine_type = "n1-standard-1"
  zone         = "us-central1-a"
  boot_disk {}
  metadata = {
-     enable-oslogin = false
  }
}
----



---

## GCP Storage bucket is anonymously or publicly accessible

**Prisma Cloud Policy ID:** 02ea95c9-ad87-4c3d-b66e-2dc5ef4a8fe9

**Checkov ID:** CKV_GCP_28

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Allowing anonymous or public access to a Cloud Storage bucket grants permissions to anyone to access the bucket's content.
If you are storing sensitive data in the bucket anonymous and public access may not be desired.
We recommend you ensure anonymous and public access to a bucket is not allowed.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/storage/browser [Storage].

. Navigate to * Bucket* details page, select _bucket name_.

. Click * Permissions* tab.

. To remove a specific role assignment, to the front of * allUsers* and * allAuthenticatedUsers*, click * Delete*.


* CLI Command* 


To remove access to * allUsers* and * allAuthenticatedUsers*, use the following commands:  `gsutil iam ch -d allUsers gs://BUCKET_NAME` `gsutil iam ch -d allAuthenticatedUsers gs://BUCKET_NAME`
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_storage_bucket_iam_member
* *Arguments:* member
* *Resource:* google_storage_bucket_iam_binding
* *Field:* members


[source,go]
----
//Option 1
resource "google_storage_bucket_iam_member" "member" {
  bucket = google_storage_bucket.default.name
  role = "roles/storage.admin"
-  member = "allUsers"
-  member = "allAuthenticatedUsers"
}

//Option 2
resource "google_storage_bucket_iam_binding" "binding" {
  bucket = google_storage_bucket.default.name
  role = "roles/storage.admin"
  members = [
-    "allAuthenticatedUsers",
-    "allUsers"
  ]
}
----



---

## GCP VM instance with the external IP address

**Prisma Cloud Policy ID:** fb8d5eca-45b1-4a6a-855b-b517ab10d71d

**Checkov ID:** CKV_GCP_40

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

To reduce your attack surface Compute instances should not have public IP addresses.
To minimize the instance's exposure to the internet configure instances behind load balancers.
We recommend you ensure compute instances are not configured to have external IP addresses.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/compute/instances [VM instances].

. For the * Instance detail page*, click the * instance name*.

. Click * Edit*.

. For each * Network interface*, ensure that * External IP* is set to * None*.

. Click * Done*, then click * Save*.


* CLI Command* 



. Describe the instance properties: `gcloud compute instances describe INSTANCE_NAME --zone=ZONE`

. Identify the access config name that contains the external IP address.
+
This access config appears in the following format:
+
[,networkInterfaces:]
----
- accessConfigs:
- kind: compute#accessConfig
name: External NAT
natIP: 130.211.181.55
type: ONE_TO_ONE_NAT
----


. To delete the access config, use the following command:
----
gcloud compute instances delete-access-config INSTANCE_NAME
--zone=ZONE
--access-config-name "ACCESS_CONFIG_NAME"
----
+
NOTE: In the above example the *ACCESS_CONFIG_NAME* is *External NAT*. The name of your access config may be different.

////

### Fix - Buildtime


*Terraform* 



* *Resource:* google_compute_instance
* *Field:* access_config


[source,go]
----
resource "google_compute_instance" "example" {
  name         = "test"
  machine_type = "n1-standard-1"
  zone         = "us-central1-a"
  boot_disk {}
-  access_config {
    ...
    }
}
----


---

## GCP MySQL instance with local_infile database flag is not disabled

**Prisma Cloud Policy ID:** 558185cd-8704-4709-8bea-e6c692f26d00

**Checkov ID:** CKV_GCP_50

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The *local_infile* database flag controls the server-side LOCAL capability for LOAD DATA statements.
Depending on the *local_infile* setting, the server refuses or permits local data loading by clients that have LOCAL enabled on the client side.
To explicitly cause the server to refuse LOAD DATA LOCAL statements start *mysqld* with *local_infile* disabled, regardless of how client programs and libraries are configured at build time or runtime.
*local_infile* can also be set at runtime.
We recommended you set the *local_infile* database flag for a Cloud SQL MySQL instance to *off* to address the security issues associated with the flag.


////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/sql/instances [Cloud SQL Instances].

. Select the * MySQL instance* where the database flag needs to be enabled.

. Click * Edit*.

. Scroll down to the * Flags* section.

. To set a flag that has not been set on the instance before, click * Add item*.

. Select the flag * local_infile* from the drop-down menu, and set its value to * off*.

. Click * Save*.

. Confirm the changes in the * Flags* section on the * Overview* page.


* CLI Command* 



. List all Cloud SQL database instances using the following command:  `gcloud sql instances list`

. Configure the local_infile database flag for every Cloud SQL Mysql database instance using the below command:  `gcloud sql instances patch INSTANCE_NAME --database-flags local_infile=off`
+
NOTE: This command will overwrite all database flags previously set. To keep those flags, and add new ones, include the values for all flags to be set on the instance.Any flag not specifically included is set to its default value.
For flags that do not take a value, specify the flag name followed by an equals sign (*=*).

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance
* *Arguments:* database_version = "MYSQL_* " 
settings::database_flags: key:"local_infile", value:  by default set to "on"


[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "master-instance"
  database_version = "MYSQL_8_0"
  region           = "us-central1"

  settings {
+         database_flags {
+            name  = "local_infile"
+            value = "off"
          }
  }
}
----



---

## GCP SQL Server instance database flag 'contained database authentication' is enabled

**Prisma Cloud Policy ID:** 7e105686-9939-48e8-8e76-bfdf42b75ef6

**Checkov ID:** CKV_GCP_59

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

A contained database includes all database settings and metadata required to define the database.
It has no configuration dependencies on the instance of the Database Engine where the database is installed.
Users can connect to the database without authenticating a login at the Database Engine level.
Isolating the database from the Database Engine makes it possible to easily move the database to another instance of SQL Server.
Contained databases have some unique threats that should be understood and mitigated by SQL Server Database Engine administrators.
Most of the threats are related to the USER WITH PASSWORD authentication process, which moves the authentication boundary from the Database Engine level to the database level,
We recommend you ensure the *contained database authentication* database flag for SQL Server database instances is disabled.
To achieve this, set the value to *Off*.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/sql/instances [Cloud SQL Instances].

. Select the * PostgreSQL instance* where the database flag needs to be enabled.

. Click * Edit*.

. Scroll down to the * Flags* section.

. To set a flag that has not been set on the instance before, click * Add item*.

. Select the flag * contained database authentication* from the drop-down menu, and set its value to * Off*.

. Click * Save*.

. Confirm the changes in the * Flags* section on the * Overview* page.


* CLI Command* 



. List all Cloud SQL database Instances using the following command: `gcloud sql instances list`

. Configure the * contained database authentication* database flag for every Cloud SQL SQL Server database instance using the below command:
----
gcloud sql instances patch INSTANCE_NAME
--database-flags "contained database authentication=off"
----
+
NOTE: This command will overwrite all database flags previously set. To keep these flags, and add new ones, include the values for all flags to be set on the instance.
Any flag not specifically included is set to its default value.
For flags that do not take a value, specify the flag name followed by an equals sign (*=*).

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance

* *Arguments:*  database_version = "SQLSERVER_* " settings::database_flags: key:"contained database authentication", value:  by default set to "on"


[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "master-instance"
  database_version = "SQLSERVER_2017_STANDARD"
  region           = "us-central1"
  
  settings {
+         database_flags {
+            name  = "cross db ownership chaining""
+            value = "off"
          }
  }
}
----



---

## GCP Cloud SQL database instances have public IPs

**Prisma Cloud Policy ID:** 9de130c6-1748-421c-b2c1-c8ad6f601912

**Checkov ID:** CKV_GCP_60

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

To lower the organization's attack surface, Cloud SQL databases should not have public IPs.
Private IPs provide improved network security and lower latency for your application.
We recommend you configure Second Generation SQL instances to use private IPs instead of public IPs.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/sql/instances [Cloud SQL Instances].

. Click the instance name to open its *Instance details **page.

. Select * Connections*.

. Clear the * Public IP* checkbox.

. To update the instance, click * Save*.


* CLI Command* 



. For every instance remove its public IP and assign a private IP instead: `gcloud beta sql instances patch INSTANCE_NAME --network=VPC_NETWOR_NAME --no- assign-ip`

. Confirm the changes using the following command: `gcloud sql instances describe INSTANCE_NAME`
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance
* *Arguments:*  database_version = "SQLSERVER_* " settings::ip_configuration: by default set to "true"


[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "master-instance"
  database_version = "SQLSERVER_2017_STANDARD"
  region           = "us-central1"
 
  settings {
+         ip_configuration{
+            ipv4_enabled    = "false"
          }
  }
}
----



---

## GCP PostgreSQL instance with log_checkpoints database flag is disabled

**Prisma Cloud Policy ID:** 6058e452-648f-44d3-a6c0-4e3616f11210

**Checkov ID:** CKV_GCP_51

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling *log_checkpoints* causes checkpoints and restart points to be logged in the server log.
Some statistics are included in the log messages, including the number of buffers written, and the time spent writing them.
This parameter can only be set in the *postgresql.conf* file or on the server command line.
We recommended you set the *log_checkpoints* database flag for the Cloud SQL PostgreSQL instance to *on*.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/sql/instances [Cloud SQL Instances].

. Select the * PostgreSQL instance* where the database flag needs to be enabled.

. Click * Edit*.

. Scroll down to the * Flags* section.

. To set a flag that has not been set on the instance before, click * Add item*.

. Select the flag * log_checkpoints* from the drop-down menu, and set its value to * On*.

. Click * Save*.

. Confirm the changes in the * Flags* section on the * Overview* page.


* CLI Command* 



. List all Cloud SQL database instances using the following command: `gcloud sql instances list`

. Configure the `log_checkpoints` database flag for every Cloud SQL PosgreSQL database instance using the below command: `gcloud sql instances patch INSTANCE_NAME --database-flags log_checkpoints=on`
+
NOTE: This command will overwrite all previously set database flags. To keep those flags, and add new ones, include the values for all flags to be set on the instance.
Any flag not specifically included is set to its default value.
For flags that do not take a value, specify the flag name followed by an equals sign (*=*).

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance
* *Arguments:*  database_version = "POSTGRES_* " settings::database_flags: key:"log_checkpoints", value:  by default set to "off"


[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "master-instance"
  database_version = "POSTGRES_11"
  region           = "us-central1"

  settings {
+         database_flags {
+            name  = "log_checkpoints"
+            value = "on"
          }
  }
}
----



---

## GCP PostgreSQL instance database flag log_connections is disabled

**Prisma Cloud Policy ID:** ae01f28b-cfee-4c1d-b089-0cd0c1151f0d

**Checkov ID:** CKV_GCP_52

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

PostgreSQL does not log attempted connections by default.
Enabling the *log_connections* setting creates log entries for each attempted connection to the server, along with successful completion of client authentication.
This information can be useful in troubleshooting issues and to determine any unusual connection attempts to the server.
We recommend you set the *log_connections* database flag for Cloud SQL PostgreSQL instances to *on*.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/sql/instances [Cloud SQL Instances].

. Select the * PostgreSQL instance* for which you want to enable the database flag.

. Click * Edit*.

. Scroll down to the * Flags* section.

. To set a flag that has not been set on the instance before, click * Add item*.

. Select the flag * log_connections* from the drop-down menu, and set the value to * on*.

. Click * Save*.

. Confirm the changes in the * Flags* section on the * Overview* page.


* CLI Command* 



. List all Cloud SQL database instances using the following command: `gcloud sql instances list`

. Configure the log_connections database flag for every Cloud SQL PosgreSQL database instance using the following command: `gcloud sql instances patch INSTANCE_NAME --database-flags log_connections=on`
+
NOTE: This command will overwrite all previously set database flags. To keep those and add new ones, include the values for all flags to be set on the instance;
any flag not specifically included is set to its default value.
For flags that do not take a value, specify the flag name followed by an equals sign (=).se flags.
To keep those and add new ones, include the values for all flags to be set on the instance.
Any flag not specifically included is set to its default value.
For flags that do not take a value, specify the flag name followed by an equals sign (*=*).

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance
* *Arguments:*  database_version = "POSTGRES_* " settings::database_flags: key:"log_connections", value:  by default set to "off"


[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "master-instance"
  database_version = "POSTGRES_11"
  region           = "us-central1"

  settings {
+         database_flags {
+            name  = "log_connections"
+            value = "on"
          }
  }
}
----



---

## GCP PostgreSQL instance database flag log_disconnections is disabled

**Prisma Cloud Policy ID:** 286e7808-c15c-4759-a0c4-759298ee7769

**Checkov ID:** CKV_GCP_53

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling the *log_disconnections* database flag logs the end of each session, including the session duration.
PostgreSQL does not log session details by default, including duration and session end details.
Enabling the *log_disconnections* database flag creates log entries at the end of each session, useful when troubleshooting issues and determining unusual activity across a time period.
The *log_disconnections* and *log_connections* work hand in hand and usually the pair would be enabled/disabled together.
We recommended you set the *log_disconnections* flag for a PostgreSQL instance to *On*.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/sql/instances [Cloud SQL Instances].

. Select the * PostgreSQL instance* where the database flag needs to be enabled.

. Click * Edit*.

. Scroll down to the * Flags* section.

. To set a flag that has not been set on the instance before, click * Add item*.

. Select the flag * log_disconnections* from the drop-down menu, and set its value to * On*.

. Click * Save*.

. Confirm the changes in the * Flags* section on the * Overview* page.


* CLI Command* 



. List all Cloud SQL database Instances using the following command: `gcloud sql instances list`

. Configure the log_disconnections database flag for every Cloud SQL PosgreSQL database instance using the below command: `gcloud sql instances patch INSTANCE_NAME --database-flags log_disconnections=on`
+
NOTE: This command will overwrite all previously set database flags. To keep those flags, and add new ones, include the values for all flags to be set on the instance.
Any flag not specifically included is set to its default value.
For flags that do not take a value, specify the flag name followed by an equals sign (*=*).

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance
* *Arguments:*  database_version = "POSTGRES_* " settings::database_flags: key:"log_disconnections", value:  by default set to "off"


[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "master-instance"
  database_version = "POSTGRES_11"
  region           = "us-central1"

  settings {
+         database_flags {
+            name  = "log_disconnections"
+            value = "on"
          }
  }
}
----



---

## GCP PostgreSQL instance database flag log_lock_waits is disabled

**Prisma Cloud Policy ID:** 9570d08f-1795-493f-b88d-7a7a68078ff6

**Checkov ID:** CKV_GCP_54

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Deadlock timeout defines the time to wait on a lock before checking for any conditions.
Frequent runovers on deadlock timeout can be an indication of an underlying issue.
Log these waits on locks using the *log_lock_waits* database flag and use the information to identify poor performance due to locking delays, or if a specially-crafted SQL is attempting to starve resources through holding locks for excessive amounts of time.
We recommended you set the *log_lock_waits* flag for a PostgreSQL instance to *On*.
This will create a log for any session and allow you to identify waits that take longer than the allotted *deadlock_timeout* time to acquire a lock.

////

### Fix - Runtime
Remediation


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/sql/instances [Cloud SQL Instances].

. Select the * PostgreSQL instance* where the database flag needs to be enabled.

. Click * Edit*.

. Scroll down to the * Flags* section.

. To set a flag that has not been set on the instance before, click * Add item*.

. Select the flag * log_lock_waits* from the drop-down menu, and set its value to * On*.

. Click * Save*.

. Confirm the changes in the * Flags* section on the * Overview* page.


* CLI Command* 



. List all Cloud SQL database instances using the following command: `gcloud sql instances list`

. Configure the log_lock_waits database flag for every Cloud SQL PosgreSQL database instance using the below command: `gcloud sql instances patch INSTANCE_NAME --database-flags log_lock_waits=on`
+
NOTE: This command will overwrite all database flags previously set. To keep these flags, and add new ones, include the values for all flags to be set on the instance.
Any flag not specifically included is set to its default value.
For flags that do not take a value, specify the flag name followed by an equals sign (*=*).

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance
* *Arguments:*  database_version = "POSTGRES_* " settings::database_flags: key:"log_lock_waits", value:  by default set to "off"


[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "master-instance"
  database_version = "POSTGRES_11"
  region           = "us-central1"

  settings {
+         database_flags {
+            name  = "log_lock_waits"
+            value = "on"
          }
  }
}
----



---

## GCP PostgreSQL instance database flag log_min_messages is not set

**Prisma Cloud Policy ID:** 86150e32-f69c-400b-9bc2-444b03795545

**Checkov ID:** CKV_GCP_55

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The *log_min_error_statement* database flag defines the minimum message severity level that is considered to be an error statement.
Messages for error statements are logged with the SQL statement.
Valid values include: DEBUG5, DEBUG4, DEBUG3, DEBUG2, DEBUG1, INFO, NOTICE, WARNING, ERROR, LOG, FATAL, and PANIC.
Each severity level includes subsequent levels.
Deadlock timeout defines the time to wait on a lock before checking for any conditions.
Frequent runovers on deadlock timeout can be an indication of an underlying issue.
Log these waits on locks using the *log_lock_waits* database flag and use the information to identify poor performance due to locking delays, or if a specially-crafted SQL is attempting to starve resources through holding locks for excessive amounts of time.
We recommend you set the *log_min_error_statement* flag for PostgreSQL database instances in accordance with your organization's logging policy for auditing purposes.
Auditing helps you troubleshoot operational problems, and also permits forensic analysis.
If *log_min_error_statement* is not set to the correct value, messages may not be classified as error messages appropriately.
Considering general log messages as error messages would make it difficult to find actual errors, while considering only stricter severity levels as error messages may skip actual errors to log their SQL statements.

NOTE: To effectively turn off logging failing statements, set this parameter to PANIC.
ERROR is considered the best practice setting.
Changes should only be made in accordance with the organization's logging policy.


////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/sql/instances [Cloud SQL Instances].

. Select the * PostgreSQL instance* where the database flag needs to be enabled.

. Click * Edit*.

. Scroll down to the * Flags* section.

. To set a flag that has not been set on the instance before, click * Add item*.

. Select the flag * log_min_error_statement* from the drop-down menu, and set an appropriate value.

. Click * Save*.

. Confirm the changes in the * Flags* section on the * Overview* page.


* CLI Command* 



. List all Cloud SQL database Instances using the following command: `gcloud sql instances list`

. Configure the log_min_error_statement database flag for every Cloud SQL PosgreSQL database instance using the below command.
+
`gcloud sql instances patch INSTANCE_NAME --database-flags  log_min_error_statement=& lt;DEBUG5|DEBUG4|DEBUG3|DEBUG2|DEBUG1|INFO|NOTICE|WARNI NG|ERROR|LOG|FATAL|PANIC>`
+
NOTE: This command will overwrite all database flags previously set. To keep those and add new ones, include the values for all flags to be set on the instance;
any flag not specifically included is set to its default value.
For flags that do not take a value, specify the flag name followed by an equals sign (*= *).

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance
* *Arguments:*  database_version = "POSTGRES_* " settings::database_flags: key:"log_min_messages", value:  by default set to "ERROR" Argument value can be one of the following: `DEBUG5`, `DEBUG4`, `DEBUG3`, `DEBUG2`, `DEBUG1`, `INFO`, `NOTICE`, `WARNING`, `ERROR`, `LOG`, `FATAL`, and `PANIC`


[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "master-instance"
  database_version = "POSTGRES_11"
  region           = "us-central1"

  settings {
+         database_flags {
+            name  = "log_min_messages"
+            value = "DEBUG5"
          }
  }
}
----


---

## GCP PostgreSQL instance database flag log_temp_files is not set to 0

**Prisma Cloud Policy ID:** 2b9b082c-7e83-4695-92ab-8eca4c5dd4fd

**Checkov ID:** CKV_GCP_56

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

PostgreSQL can create a temporary file for actions such as sorting, hashing and temporary query results when these operations exceed *work_mem*.
The *log_temp_files* flag controls logging names and the file size when it is deleted.
Configuring *log_temp_files* to zero (*0*) causes all temporary file information to be logged, while positive values log only files whose size are greater than or equal to the specified number of kilobytes.
A value of *-1* disables temporary file information logging.
We recommend you set the *log_temp_files* database flag for Cloud SQL PostgreSQL instances is set to zero (*0*).
If temporary files are not logged, it may be difficult to identify potential performance issues caused by either poor application coding, or deliberate resource starvation attempts.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/sql/instances [Cloud SQL Instances].

. Select the * PostgreSQL instance* where the database flag needs to be enabled.

. Click * Edit*.

. Scroll down to the * Flags* section.

. To set a flag that has not been set on the instance before, click * Add item*.

. Select the flag * log_temp_files* from the drop-down menu, and set its value to * 0*.

. Click * Save*.

. Confirm the changes in the * Flags* section on the * Overview* page.


* CLI Command* 



. List all Cloud SQL database instances using the following command: `gcloud sql instances list`

. Configure the log_temp_files database flag for every Cloud SQL PosgreSQL database instance using the below command.
+
``gcloud sql instances patch INSTANCE_NAME --database-flags log_temp_files=``0``

NOTE: This command will overwrite all database flags previously set.
+
To keep those and add new ones, include the values for all flags to be set on the instance;
+
any flag not specifically included is set to its default value.
+
For flags that do not take a value, specify the flag name followed by an equals sign ("=").
////
### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance
* *Arguments:* database_version = "POSTGRES_* " settings::database_flags: key:"log_temp_files", value:  by default set to "-1"


[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "master-instance"
  database_version = "POSTGRES_11"
  region           = "us-central1"

  settings {
+         database_flags {
+            name  = "log_temp_files"
+            value = "0"
          }
  }
}
----



---

## GCP PostgreSQL instance database flag log_min_duration_statement is not set to -1

**Prisma Cloud Policy ID:** 45f30dc1-4253-4afb-987a-b09e26bfc166

**Checkov ID:** CKV_GCP_57

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Logging SQL statements may include sensitive information that should not be recorded in logs.
This recommendation is applicable to PostgreSQL database instances.
The *log_min_duration_statement* database flag defines the minimum amount of execution time in milliseconds of a statement where the total duration of the statement is logged.
We recommend you ensure the *log_min_duration_statement* database flag for Cloud SQL PostgreSQL instances is disabled.
To achieve this, set the value to *-1*.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/sql/instances [Cloud SQL Instances].

. Select the * PostgreSQL instance* where the database flag needs to be enabled.

. Click * Edit*.

. Scroll down to the * Flags* section.

. To set a flag that has not been set on the instance before, click * Add item*.

. Select the flag * og_min_duration_statement* from the drop-down menu, and set its value to * -1*.

. Click * Save*.

. Confirm the changes in the * Flags* section on the * Overview* page.


* CLI Command* 



. List all Cloud SQL database instances using the following command: `gcloud sql instances list`

. Configure the `log_min_duration_statement` flag for every Cloud SQL PosgreSQL database instance using the below command: `gcloud sql instances patch INSTANCE_NAME --database-flags log_min_duration_statement=-1`
+
NOTE: This command will overwrite all database flags previously set. To keep those and add new ones, include the values for all flags to be set on the instance; any flag not specifically included is set to its default value.
For flags that do not take a value, specify the flag name followed by an equals sign (*=*).

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance
* *Arguments:*  database_version = "POSTGRES_* " settings::database_flags: key:"log_min_duration_statement", value:  by default set to -1


[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "master-instance"
  database_version = "POSTGRES_11"
  region           = "us-central1"

  settings {
+         database_flags {
+            name  = "log_min_duration_statement"
+            value = "-1"
          }
  }
}
----



---

## GCP SQL Server instance database flag 'cross db ownership chaining' is enabled

**Prisma Cloud Policy ID:** fc6634c3-7ab9-4a84-a447-09499b1e418c

**Checkov ID:** CKV_GCP_58

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Use the *cross db ownership chaining* database flag to configure cross-database ownership chaining for an instance of Microsoft SQL Server.
This server option allows you to control cross-database ownership chaining at database-level, or to allow cross-database ownership chaining for all databases.
We recommend you disable the *cross db ownership chaining* flag for Cloud SQL SQL Server instances, by setting it to *Off*.
Enabling *cross db ownership chaining* is only effective when all of the databases hosted by the instance of SQL Server participate in cross-database ownership chaining, and you are aware of the security implications of this setting.

////

### Fix - Runtime


* GCP Console To change the policy using the GCP Console, follow these steps:* 



. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/sql/instances [Cloud SQL Instances].

. Select the * PostgreSQL instance* where the database flag needs to be enabled.

. Click * Edit*.

. Scroll down to the * Flags* section.

. To set a flag that has not been set on the instance before, click * Add item*.

. Select the flag * cross db ownership chaining* from the drop-down menu, and set its value to * Off*.

. Click * Save*.

. Confirm the changes in the * Flags* section on the * Overview* page.


* CLI Command* 



. List all Cloud SQL database instances using the following command: `gcloud sql instances list`

. Configure the * cross db ownership chaining* database flag for every Cloud SQL SQL Server database instance using the below command:
----
gcloud sql instances patch INSTANCE_NAME
--database-flags "cross db ownership chaining=off"
----
+
NOTE: This command will overwrite all database flags previously set. To keep those flags, and add new ones, include the values for all flags to be set on the instance.
Any flag not specifically included is set to its default value.
For flags that do not take a value, specify the flag name followed by an equals sign (* =*).

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance
* *Arguments:*  database_version = "SQLSERVER_* " settings::database_flags: key:"cross db ownership chaining", value:  by default set to "on"


[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "master-instance"
  database_version = "SQLSERVER_2017_STANDARD"
  region           = "us-central1"
  
  settings {
+         database_flags {
+            name  = "cross db ownership chaining""
+            value = "off"
          }
  }
}
----



---

## GCP Cloud Function is publicly accessible

**Prisma Cloud Policy ID:** 34836a26-00ef-4e29-80f7-93e16611f0a5

**Checkov ID:** CKV_GCP_107

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that cloud functions are not set as public. It falls under the category of Application Security. The rationale behind this check is that making cloud functions public exposes them to potential unauthorized access. This can lead to misuse or exploitation of the functions, potentially causing disruption to services, data breaches, or other security incidents. Therefore, it is crucial to ensure that only authorized entities have access to these functions for the purpose of maintaining robust security.

### Fix - Buildtime

*Terraform*

* *Resource:* "google_cloudfunctions_function_iam_member", "google_cloudfunctions_function_iam_binding" "google_cloudfunctions2_function_iam_member", "google_cloudfunctions2_function_iam_binding"
* *Arguments:* member, members

To fix this issue, you need to ensure that the access control is set to allow only specific services or accounts to invoke the function.

[source,hcl]
----
resource "google_cloudfunctions2_function_iam_binding" "fail" {
  project        = google_cloudfunctions_function.pikey.project
  region         = google_cloudfunctions_function.pikey.region
  cloud_function = google_cloudfunctions_function.pikey.name
  role = "roles/viewer"
  members = [
-    "allUsers",
  ]
}
----


---

## GCP PostgreSQL instance database flag log_hostname is not set to off

**Prisma Cloud Policy ID:** 96c7404f-856a-42df-b4ea-61b3486806a5

**Checkov ID:** CKV_GCP_108

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is concerned with monitoring and logging activities within Google Cloud Platform's (GCP) PostgreSQL databases. It verifies that hostnames are being logged. The absence of this feature could hinder an organization's ability to track user activities, troubleshoot issues or conduct forensic investigations in the event of a data breach or an attack. Proper logging could help in detecting foul play quicker and in responding to regulatory compliance checks or audits. Thus, it's critical to ensure hostnames are logged for GCP PostgreSQL databases for robust security control.

### Fix - Buildtime

*Terraform*

* *Resource:* google_sql_database_instance

To correct this issue, you should set the flag, log_hostname, to ON. This will ensure that all hostnames of clients attempting to connect to the database are logged.

[source,hcl]
----
resource "google_sql_database_instance" "database_instance" {
  database_version = "POSTGRES_13"
  settings {
    database_flags {
      name  = "log_hostname"
      value = "on"
    }
  }
}
----

In this code, setting the log_hostname flag to ON means that PostgreSQL will include the hostname of connecting clients in the logs. This is helpful for security purposes, because if there are unauthorized attempts to access the database, the log information can help identify where the attempts are coming from.



---

## Log levels of the GCP PostgreSQL database are not set to ERROR or lower

**Prisma Cloud Policy ID:** be41aab1-d2ea-47a0-802b-e1511109ec08

**Checkov ID:** CKV_GCP_109

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking for the log levels of a Google Cloud Platform (GCP) PostgreSQL database. It makes sure that these log levels are set to ERROR or lower.

Why is this important? In short, it's about maintaining the appropriate level of security and managing the efficiency of your log management. 

If log levels are set too high, you might capture too much unnecessary information, which can create a lot of noise in your logs, making it harder to identify serious issues. On the other hand, it can also lead to increased costs, as a larger volume of data requires more storage and computational power to analyze.

Setting the log level to ERROR or lower ensures that log captures focus mainly on error events or those of higher significance. This way, troubleshooting becomes more efficient, it's easier to identify and rectify problematic issues, and unnecessary expenditure on data analysis can be reduced. Therefore, not adhering to this policy can lead to inefficient resource management and difficulty in identifying critical database issues.

### Fix - Buildtime

*Terraform*

* *Resource:* google_sql_database_instance

To fix the issue:

You need to set the logging level for your GCP PostgreSQL database to 'ERROR' or lower. This can be done in your Terraform code by setting the `log_min_messages` parameter to ERROR.

[source,hcl]
----
resource "google_sql_database_instance" "default" {
  settings {
    database_flags {
      name  = "log_min_messages"
      value = "ERROR"
    }
  }
}
----

The provided code is secure because it ensures the GCP PostgreSQL database log levels are set to error or lower. This helps in limiting the amount of logged information, thereby keeping the system secure from unnecessary exposure. It allows to log only critical information which is beneficial from a security and resource standpoint.



---

## pgAudit is disabled for your GCP PostgreSQL database

**Prisma Cloud Policy ID:** 98e4c06e-2ccb-4786-aa46-03b8ba450e45

**Checkov ID:** CKV_GCP_110

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that pgAudit is activated for your Google Cloud Platform PostgreSQL database. The pgAudit extension provides detailed session and/or object audit logging via the standard logging facility provided by PostgreSQL. The reason this is important is that it enables tracking of who did what and when in the database, providing valuable information if there's ever a security breach or an unexpected change. Not having this could expose the database to risk as you would lack the ability to conduct a proper investigation or audit.

### Fix - Buildtime

*Terraform*

* *Resource:* google_sql_database_instance

To fix this issue, you need to enable pgAudit for your GCP PostgreSQL database. This can be done by setting the `database_flags` attribute to `pgaudit.log` in the `google_sql_database_instance` resource block to capture the database activities. 

[source,hcl]
----
resource "google_sql_database_instance" "default" {
  settings {
    database_flags {
      name  = "pgaudit.log"
      value = "'all'"
    }
  }
}
----

In the above code, the `pgaudit.log` flag is set to `'all'` which means that all queries and operations that occur on the PostgreSQL database will be logged. This ensures a comprehensive audit log is maintained for the data operations in the database, therefore adhering to the best practices and improving the security of the GCP PostgreSQL database setup. This is crucial for maintaining compliance and for post-incident investigations.



---

## SQL statements of GCP PostgreSQL are not logged

**Prisma Cloud Policy ID:** 8136a48f-75a2-4e92-a102-fcc578a83cfd

**Checkov ID:** CKV_GCP_111

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy (CKV_GCP_111) pertains to logging practices in Google Cloud Platform's (GCP) PostgreSQL. It ensures that SQL statements are being logged. Logging SQL statements is beneficial because it helps tracks all the actions and queries performed on a database server. From a security viewpoint, logging SQL statements is critical to detect and investigate suspicious database activity, reduce risk of data loss, and gather forensic evidence in case of a data breach. If SQL statements are not logged, an organization may miss crucial data and alerts about potential security threats or operational issues.

### Fix - Buildtime

*Terraform*

* *Resource:* google_sql_database_instance

To fix this issue, you should enable the SQL logging for your GCP PostgreSQL database. Modify your `google_sql_database_instance` resource in the following way:

[source,go]
----
resource "google_sql_database_instance" "default" {
  name             = "database"
  region           = "us-central1"
  database_version = "POSTGRES_11"

  settings {
    ...

    database_flags {
      name  = "log_statement"
      value = "all"
    }

    ...
  }
}
----

The above code is secure because it sets the `log_statement` flag to `all` in the `google_sql_database_instance` settings, which means that all SQL statements sent to the server will be logged â€“ a good tool for troubleshooting and auditing. It is inline with Google Cloud's best practices for secure and dependable applications.



---

## KMS policy allows public access

**Prisma Cloud Policy ID:** 2e4f4a53-1bdf-4f15-a198-0e3b7d1992f7

**Checkov ID:** CKV_GCP_112

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that the Key Management Service (KMS) policy does not allow public access. The Key Management Service is a critical component for managing encryption keys that are used to secure your data. If a KMS policy allows public access, it means anyone on the internet could potentially access your encryption keys. This is a significant security risk because if malicious actors gain access to your encryption keys, they can encrypt and decrypt your data, leading to potential data breaches or loss. Therefore, it's essential to keep KMS policies restricted to specific, trusted individuals or services.

### Fix - Buildtime

*Terraform*

* *Resource:* "google_kms_crypto_key_iam_policy", "google_kms_crypto_key_iam_binding", "google_kms_crypto_key_iam_member"
* *Arguments:* policy_data

To fix the issue, you need to ensure that the KMS policy does not allow public access. This can be done by ensuring that the member in the `bindings` block of KMS crypto keys and KMS key rings is not 'allUsers' or 'allAuthenticatedUsers'.

[source,hcl]
----
resource "google_kms_crypto_key_iam_binding" "crypto_key" {
  crypto_key_id     = google_kms_crypto_key.my_crypto_key.self_link
  role              = "roles/cloudkms.cryptoKeyEncrypterDecrypter"

  members = [
    "user:jane@example.com"
  ]
}

resource "google_kms_key_ring_iam_binding" "key_ring" {
  key_ring_id       = google_kms_key_ring.my_key_ring.self_link
  role              = "roles/cloudkms.admin"
  
  members = [
    "user:john@example.com"
  ]
}
----

This updated Terraform code is secure because it doesn't provide public access to the KMS crypto keys and KMS key rings. Instead, access is restricted to specified users, in this case 'jane@example.com' for the crypto key and 'john@example.com' for the key ring.



---

## IAM policy defines public access

**Prisma Cloud Policy ID:** c60aad83-d7df-4a69-9718-a7b3160b36c2

**Checkov ID:** CKV_GCP_113

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Allowing public access is generally a bad practice in security terms, as it can potentially expose sensitive data or functionality. Without proper access controls in place, unauthorized users could potentially gain access to secure areas, manipulate data, invoke functions, or even take control of the system or resources. This policy ensures that public access is not permitted, thereby maintaining a tighter control over who can interact with the system.

### Fix - Buildtime

*Terraform*

* *Resource:* google_iam_policy
* *Arguments:* binding

Instead of using 'allUsers' or 'allAuthenticatedUsers' which grants permissions to any user on the internet, specific user, role, or service account should be given permissions.

[source,go]
----
resource "google_project_iam_policy" "project" {
  project     = "your-project-id"
  policy_data = "${data.google_iam_policy.admin.policy_data}"
}

data "google_iam_policy" "admin" {
  binding {
    role = "roles/storage.objectViewer"

    members = [
      "user:individual-email",
      "serviceAccount:service-account-email",
    ]
  }
}
----

This code allows only the specified users and service account to get 'objectViewer' permissions. Making such changes to your IAM policies will keep your resources secure by preventing unauthorized access. This adheres to the policy of ensuring IAM policy does not define public access.



---

## GCP Storage buckets are publicly accessible to all users

**Prisma Cloud Policy ID:** 1530d5de-34de-4de9-bb0a-82444607fe66

**Checkov ID:** CKV_GCP_114

**Severity:** HIGH

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy reviews if a Google Cloud Storage bucket is safeguarded against public access. It essentially checks if measures to prevent public access are enforced on these storage buckets. If storage buckets are left publicly accessible, sensitive and private data stored within them could be exposed to unauthorized users. This potentially leads to data breaches, sabotage, or the unlawful use of this data. Therefore, this policy ensures these storage buckets are secured and not vulnerable to such risks.

### Fix - Buildtime

*Terraform*

* *Resource:* google_storage_bucket
* *Arguments:* public_access_prevention

To fix the identified issue, you should ensure the "public_access_prevention" setting is enabled for your Google Cloud Storage bucket. This would help to protect your bucket from unintentional or unauthenticated public access. 

Here is an example:

[source,hcl]
----
resource "google_storage_bucket" "example_bucket" {
  name = "example_bucket"
  location = "US"
  uniform_bucket_level_access = true
  bucket_policy_only = true
  iam_configuration {
    uniform_bucket_level_access {
      enabled = true
    }
    public_access_prevention = "enforced"
  }
}
----

The above code sets 'public_access_prevention' to 'enforced' for the Google Cloud Storage bucket. This enables public access prevention, so the Google Cloud Storage bucket cannot be accessed publicly.



---

## Basic roles utilized at the organization level

**Prisma Cloud Policy ID:** 21cd1d03-ecc6-4f64-b046-07a8d36d099a

**Checkov ID:** CKV_GCP_115

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that basic roles are not used at the organizational level within Google Cloud Platform. Basic roles such as Owner, Editor, and Viewer are broad and include a wide range of permissions, so assigning these roles at the organizational level could result in users having access to more resources or actions than they actually need. This is a potential security risk as it violates the principle of least privilege, where users should only have the minimum access necessary to perform their job functions. If these roles are used at the organization level, it could lead to unintentional data exposure or other damaging actions.

### Fix - Buildtime

*Terraform*

* *Resource:* 'google_organization_iam_member', 'google_organization_iam_binding'

The policy states that you should not use basic roles at the organization level. Basic roles in Google Cloud are Owner, Editor, and Viewer and these roles include a multitude of permissions that cannot be restricted, which might pose a security risk. 

To fix the issue, you should move towards using the pre-defined roles and custom roles in Google Cloud, as they offer finer grained access control. 

[source,go]
----
resource "google_project_iam_member" "project" {
  project = "your-project-id"
  role    = "roles/editor"
  member  = "user:jane@example.com"
}
----

In the above code, instead of using basic roles such as `roles/owner`, `roles/editor`, or `roles/viewer`, a pre-defined role (`roles/editor`) is being given to the user. The pre-defined roles of Google Cloud IAM are granular and have the necessary permissions to perform a specific job, and nothing more. This follows the principle of least privilege (PoLP) and makes your infrastructure more secure.



---

## Basic roles used at the folder level

**Prisma Cloud Policy ID:** 2aa38259-53cd-40e4-b072-f498ffe889f4

**Checkov ID:** CKV_GCP_116

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking for the use of basic roles at the folder level within Google Cloud Platform (GCP). Basic roles include primitive roles (Owner, Editor, Viewer) and predefined roles that have a wide range of permissions. Using these basic roles at the folder level can be a security risk as it might grant more permissions than necessary to users or services, violating the principle of least privilege. Accessibility or modification of sensitive data beyond what's required can lead to data breaches or unwanted changes. Therefore, it's recommended to grant only specific, necessary permissions to users or services.

### Fix - Buildtime

*Terraform*

* *Resource:* 'google_folder_iam_member', 'google_folder_iam_binding'

Apply the principle of least privilege. Always provide only the level of access necessary to the services your applications need, no more and no less.

[source,go]
----
resource "google_folder_iam_binding" "folder_iam_binding" {
  members = [
    "user:jane@example.com",
  ]

  role = "roles/monitoring.editor"
}
----

This provides the user 'jane@example.com' with the 'Monitoring editor' role. This is one step up from 'basic roles', and is expected to be secure enough as per the policy because it restricts the broad access provided by basic roles. 

Avoid running basic roles at folder level, like 'roles/editor', 'roles/viewer' or 'roles/owner'. These roles are legacy and over-grant permissions. In contrast, predefined roles offer more granular access control to resources.



---

## Project level utilization of basic roles

**Prisma Cloud Policy ID:** 67bcea2a-fbf7-4f74-b30a-d351c595121e

**Checkov ID:** CKV_GCP_117

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy, identified as CKV_GCP_117, belongs to the IAM (Identity and Access Management) category and is named "Ensure basic roles are not used at project level." This policy is checking to ensure that basic roles, which are broad, pre-defined roles in Google Cloud Platform, are not being used at a project level.

This policy tries to enforce more granular, least privilege principles for policy making. Basic roles could allow for overly broad permissions, potentially enabling unauthorized access or actions within the project. Over granting permissions through the use of basic roles could lead to potential breaches in security and unnecessary vulnerabilities may be exploited by malicious users. Thus, it is bad practice to use these basic roles at the project level. Itâ€™s always a better security strategy to custom define roles with the least privileges necessary, and applying them to the appropriate users or groups.

### Fix - Buildtime

*Terraform*

* *Resource:* 'google_project_iam_member', 'google_project_iam_binding'

To fix this issue, you need to replace any use of basic roles at the project level with predefined or custom roles. Predefined roles cover all the possible services and actions that might be needed, while custom roles can be defined with the exact set of permissions necessary.

[source,go]
----
resource "google_project_iam_member" "project" {
  project = "your-project-id"
  role    = "roles/logging.viewer" # replace basic roles (e.g., roles/editor) with predefined or custom roles
  member  = "user:jdoe@example.com"
}
----

The above code is secure because it follows the principle of least privilege, a key security concept which means giving a user the minimum levels of access necessary to complete his/her job functions. As a result, potential damage is limited even in the case of a breach.



---

## IAM workload identity pool provider is not restricted

**Prisma Cloud Policy ID:** aa3b7953-cf32-4f2e-90b1-058348802f02

**Checkov ID:** CKV_GCP_118

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is designed to check that the Identity and Access Management (IAM) workload identity pool provider is restricted. IAM workload identity pool provider is a way to authenticate services in Google Cloud Platform (GCP) by providing short-lived credentials. If this provider is not restricted, it can potentially allow unauthorized users to impersonate authorized services. As a result, this could cause security risks such as data leakage, unauthorized access to confidential information, and potential tampering with service operations. Therefore, it's crucial to ensure that the IAM workload identity pool provider is restricted to enhance security.

### Fix - Buildtime

*Terraform*

* *Resource:* 'google_iam_workload_identity_pool_provider'
* *Arguments:* attribute_condition

To fix the issue of not restricting the IAM workload identity pool provider, you need to set the attribute `attribute_condition` for the workload identity pool provider block.

[source,go]
----
resource "google_workload_identity_pool_provider" "example_provider" {
  provider_id     = "my_identity_provider"
  workload_identity_pool_id = google_workload_identity_pool.example_pool_id
  issuer_uri = "https://oidc.issuer.example.com"
  attribute_mapping {
    attribute_name  = "attribute_from_assertion"
    attribute_value = "attribute_in_assertion"
  }
  attribute_condition = "attribute.from.subject == \"my-service-account@my-project.iam.gserviceaccount.com\""
}
----

The `attribute_condition` parameter is a condition string. It is used to restrict the tokens accepted from the specified issuer or federation URL. When the condition is specified, only tokens that satisfy the condition are accepted.



---

## Deletion protection for Spanner Database is disabled

**Prisma Cloud Policy ID:** 00475a66-aff3-4853-8960-6e97cd73332b

**Checkov ID:** CKV_GCP_119

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is examining Google Cloud Platform's Spanner Databases to ensure that deletion protection is enabled. Deletion protection is a safeguard that prevents accidental deletion of the database, which could lead to data loss or disruption of services. Without this protective measure, valuable or sensitive information could be accidentally destroyed, significantly impacting a business or operation. Therefore, activating deletion protection is considered a best practice in terms of security and data management.

### Fix - Buildtime

*Terraform*

* *Resource:* google_spanner_database
* *Arguments:* deletion_protection

To fix this issue, you should enable the deletion protection in your Spanner Database configuration. 

[source,hcl]
----
resource "google_spanner_database" "database" {
   instance = "your-spanner-instance"
   name     = "your-database-name"

   ddl = [
     "CREATE TABLE t1 (t1 INT64 NOT NULL,) PRIMARY KEY(t1)",
   ]
   
   deletion_protection = true
}
----
The above code is secure because it enables the 'deletion_protection' property of the Spanner Database. This setting avoids accidental deletion of databases, providing an extra layer of security for your data.



---

## BigQuery tables do not have deletion protection enabled

**Prisma Cloud Policy ID:** a3a3dac2-77be-44e1-ad09-641edc789dab

**Checkov ID:** CKV_GCP_121

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy (CKV_GCP_121) is looking to confirm that deletion protection is enabled for all BigQuery tables in a Google Cloud Platform (GCP) environment. The reason this is important is because tables without deletion protection can be deleted either accidentally or maliciously. In both cases, valuable data could be permanently lost. By ensuring deletion protection is enabled, the data within the tables is safeguarded from such accidental or malicious deletions, maintaining its integrity and availability.

### Fix - Buildtime

*Terraform*

* *Resource:* google_bigquery_table
* *Arguments:* deletion_protection

To fix this issue, you need to enable deletion protection in your BigQuery tables. This can be done by setting the `deletion_protection` argument to `true` in the BigQuery table resource block in your Terraform code.

[source,go]
----
resource "google_bigquery_table" "example" {
  dataset_id = google_bigquery_dataset.example.dataset_id
  table_id   = "example_table"

  deletion_protection = true
}
----

The above code is secure because it ensures that BigQuery tables have deletion protection enabled. This means that these tables cannot be deleted without first disabling the deletion protection, greatly reducing the risk of tables being accidentally deleted. This is a crucial safeguard to prevent the accidental loss of data.



---

## Big Table Instances do not have deletion protection enabled

**Prisma Cloud Policy ID:** a81af0fe-3ebc-49b9-9265-7f70409da07c

**Checkov ID:** CKV_GCP_122

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that Big Table Instances operated within Google Cloud Platform (GCP) have deletion protection enabled. The purpose of this check is to prevent unintended data loss or service disruption from the accidental deletion of important Big Table Instances. If deletion protection is not enabled, an erroneous delete command could lead to permanent loss of data or service functionality, affecting business operations or possibly leading to a breach in compliance obligations.

### Fix - Buildtime

*Terraform*

* *Resource:* google_bigtable_instance
* *Arguments:* deletion_protection

To fix this issue, enable deletion protection on BigTable Instances in your terraform configuration file.

[source,go]
```
resource "google_bigtable_instance" "instance" {
  deletion_protection = true
  ...
}
```

The code above is considered secure because `deletion_protection` is set to `true`. When `deletion_protection` is enabled, this ensures that accidental deletion of the instance is prevented because the instance cannot be deleted when `deletion_protection` is set to `true`. This is a security best practice that adds an additional layer of protection to prevent data loss.



---

## GKE NodePool configuration managed at cluster level

**Prisma Cloud Policy ID:** 7d82bdac-74df-4719-9cfd-16ae0946c6ca

**Checkov ID:** CKV_GCP_123

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether Google Kubernetes Engine (GKE) clusters uses NodePools within their configuration. The reason for this check is that using NodePools in the cluster configuration can unnecessarily complicate cluster management.


When NodePools are used at the cluster level, modifying the node configuration creates a new NodePool, increasing operational complexity. Additionally, failing to delete older NodePools after creating new ones can lead to excess resource consumption. It is recommended to manage node configurations separately from the cluster to prevent these issues.

### Fix - Buildtime

*Terraform*

* *Resource:* google_container_cluster
* *Arguments:* node_pool

To fix the issue, separate the node pool configuration from your cluster configuration. By doing so, you can manage and scale your node pools independently from the cluster. This approach makes it easier to manage resources and make changes to your cluster without affecting your applications. Additionally, it prevents the reuse of the default node pool, which could lead to unintended consequences. Here's an example of how you can achieve this in your configuration

[source,go]
----
resource "google_container_cluster" "my_cluster" {
  name               = "my-cluster"
  location           = "us-central1"
  initial_node_count = 1

  master_auth {
    username = ""
    password = ""

    client_certificate_config {
      issue_client_certificate = false
    }
  }
}


resource "google_container_node_pool" "my_nodes" {
  name       = "my-nodes"
  location   = "us-central1"
  cluster    = google_container_cluster.my_cluster.name
  node_count = 1

  node_config {
    oauth_scopes = [
      "https://www.googleapis.com/auth/logging.write",
      "https://www.googleapis.com/auth/monitoring",
    ]

    labels = {
      my-label = "my-label-value"
    }

    tags = ["my-tag"]
  }
}
----



---

## GCP Cloud Function configured with overly permissive Ingress setting

**Prisma Cloud Policy ID:** 02b159ed-59df-4924-8b96-868ea6eacf93

**Checkov ID:** CKV_GCP_124

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether GCP Cloud Functions are configured with overly permissive Ingress settings. Overly permissive Ingress settings allow all inbound requests to the function, both from the public and from resources within the same project. It is recommended to restrict the traffic to improve network-based access control, allowing traffic only from VPC networks within the same project or through the Cloud Load Balancer.

### Fix - Buildtime

*Terraform*

* *Resource:* google_cloudfunctions_function, google_cloudfunctions2_function
* *Arguments:* ingress_settings

To fix this issue, configure the "ingress" setting of the GCP Cloud Function to either "ALLOW_INTERNAL_AND_GCLB" or "ALLOW_INTERNAL_ONLY" to restrict the sources able to access the function.

In the following example, the code is secure as it sets the ingress_settings of the Google Cloud Function to ALLOW_INTERNAL_ONLY, meaning that the function can only be accessed internally. This significantly restricts the potential sources of incoming traffic and reduces the risk of unauthorized access to the function.

[source,go]
----
resource "google_cloudfunctions_function" "function" {
  name        = "function-test"
  description = "My function"
  runtime     = "nodejs10"

  available_memory_mb   = 128
  source_archive_bucket = "my-bucket"
  source_archive_object = "functions/my-function.zip"
  trigger_http          = true
+  ingress_settings      = "ALLOW_INTERNAL_ONLY"
  entry_point           = "httpsRequest"
}
----



---

## GCP Vertex AI Workbench user-managed notebook has vTPM disabled

**Prisma Cloud Policy ID:** b63e36e5-576d-48e3-8b92-a325c3e89b73

**Checkov ID:** CKV_GCP_126

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies GCP Vertex AI Workbench user-managed notebooks that have Virtual Trusted Platform Module (vTPM) feature disabled. 

Virtual Trusted Platform Module (vTPM) validates guest VM pre-boot and boot integrity and offers key generation and protection. The vTPM's root keys and the keys it generates can't leave the vTPM, thus gaining enhanced protection from compromised operating systems or highly privileged project admins.

It is recommended to enable virtual TPM device on supported virtual machines to facilitate measured Boot and other OS security features that require a TPM.

### Fix - Buildtime

*Terraform*

Ensure that your Vertex AI Notebook instances are launched with Shielded VM enabled by specifying the `shielded_instance_config` block in your Terraform configuration. This block should include the `enable_vtpm` attribute set to `true`.

[source,go]
----
resource "google_notebooks_instance" "example" {
  ...
  shielded_instance_config {
-    enable_vtpm               = false
  }
}
----



---

## GCP Vertex AI Workbench user-managed notebook has Integrity monitoring disabled

**Prisma Cloud Policy ID:** 32863163-9440-4b46-9c61-613cb2a2da5e

**Checkov ID:** CKV_GCP_127

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies GCP Vertex AI Workbench user-managed notebooks that have Integrity monitoring disabled.

Integrity Monitoring continuously monitors the boot integrity, kernel integrity, and persistent data integrity of the underlying VM of the shielded user-managed notebooks. It detects unauthorized modifications or tampering, enhancing security by verifying the trusted state of VM components throughout their lifecycle. It provides active alerting allowing administrators to respond to integrity failures and prevent compromised nodes from being deployed into the cluster.

It is recommended to enable integrity monitoring for user-managed notebooks to detect and mitigate advanced threats like rootkits and bootkit malware.

### Fix - Buildtime

*Terraform*

Ensure that integrity monitoring is enabled for your Shielded Vertex AI Notebook Instances by setting the `enable_integrity_monitoring` argument to `true` in your Terraform configuration. This setting helps improve the security posture of your Notebook Instances by ensuring that the integrity of the instance is monitored.

[source,go]
----
resource "google_notebooks_instance" "example" {
   ...
   shielded_instance_config {
-      enable_integrity_monitoring = false
   }
}
----



---

## Vertex AI instance disks not encrypted with a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** f77cb04b-0035-46f1-a872-19dd39807ec6

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is assessing whether instance disks in Vertex AI are encrypted using a Customer Managed Key (CMK). This is critical in providing a higher level of security for your data at rest. By using CMK, you have more control over your cryptographic key, increasing data protection. Forgoing use of a CMK could potentially lead to sensitive data being exposed or compromised. The encryption you employ should be as strong as possible to ensure maximum data security.

### Fix - Buildtime

*Terraform*

* *Resource:* google_notebooks_instance
* *Arguments:* kms_key, disk_encryption

To fix this issue, you need to specify a Customer Managed Key (CMK) for encrypting the Vertex AI instance disks. You can do this by setting the `kms_key` field and the `disk_encryption` to `CMEK`.

[source,go]
----
resource "google_notebooks_instance" "instance_good_vm" {
  ...
  disk_encryption = "CMEK"
  kms_key = var.kms_key
  ...
}
----

The above code is secure because it ensures that the Vertex AI instance disks are encrypted with a CMK. This provides better encryption management and control, as well as an added layer of security for the data stored in these disks. The data can only be decrypted with the specified key which is under the control of the customer, making it much harder for unauthorized persons to access the data.



---

## Document AI Processors not encrypted with a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** f9b840e8-214c-480e-a0dd-a350eba583db

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Document AI Processors are encrypted with a Customer Managed Key (CMK). The purpose of this is to protect sensitive information that may be contained in the documents being processed. If Document AI Processors are not properly encrypted, an unauthorized individual could potentially gain access to this data. This could lead to a serious confidentiality breach. Therefore, encryption using a Customer Managed Key (CMK) is recommended as it offers more control and security, reducing the risk of data exposure.

### Fix - Buildtime

*Terraform*

* *Resource:* google_document_ai_processor
* *Arguments:* kms_key_name

To fix this issue, you should modify the Document AI Processors in your Terraform code to specify a "kms_key_name" attribute. This attribute represents the Cloud KMS key used for encryption/decryption. This will ensure encryption with a Customer Managed Key (CMK).

[source,go]
----
resource "google_document_ai_processor" "example" {
  ...
  kms_key_name = "key_name"
  ...
}
----

The above code is secure because it applies the Google Cloud customer-managed encryption keys (CMEKs) to this Document AI Processor. By doing this, you ensure that even Google will only be able to access the data in an encrypted format. The keys are centrally managed by you and will give you full control over who can decrypt and access the data. This is a recommended best practice for sensitive or regulated data.



---

## Document AI Warehouse Location is not configured to use a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 986b4881-40da-4272-a12e-9872d8ccb876

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to make sure that Document AI Warehouse Location is configured to use a Customer Managed Key (CMK). This step is important because it ensures that data stored in Document AI Warehouse in Google Cloud Platform is protected by encryption. Using a Customer Managed Key gives the user more control over their encryption settings, as they can set key rotation periods and disable the key when necessary. This reduces the risk of unauthorized access to data. Without a CMK, data might become vulnerable to security threats.

### Fix - Buildtime

*Terraform*

* *Resource:* google_document_ai_warehouse_location
* *Arguments:* kms_key

In order to fix this issue, you need to specify the customer-managed encryption key while creating a document warehouse. This can be done by using the `kms_key` attribute in your `google_document_ai_warehouse_location` resource.

[source,go]
----
resource "google_document_ai_warehouse_location" "example" {
  ...
  kms_key = "some_value"
  ...
}
----

The updated code now properly employs a Customer Managed Key (CMK) for handling the encryption of the document AI warehouse. This enhances the overall security as it provides tighter control over the cryptographic keys by the cloud customer compared to default encryption that uses Google-managed keys. Key Access Justifications helps to ensure that only the expected keys are being accessed. This also provides audit logging for all key usage, aiding in regulatory and compliance efforts.



---

## Vertex AI endpoint is not using a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 3f6940f3-6be4-4439-9991-16b96d801b05

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that a Vertex AI endpoint uses a Customer Managed Key (CMK). This is significant because the use of a CMK allows organizations to maintain control over their encryption keys. This can help improve the security of data by adding an additional layer of protection - any data encrypted with a CMK can only be accessed with the appropriate decryption key. Without using a CMK, organizations would be relying solely on provider managed keys, which could potentially leave them more exposed to data breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* google_vertex_ai_endpoint
* *Arguments:* encryption_spec

To fix the issue you need to modify the terraform code for the Vertex AI endpoint to use a customer managed key (CMK) instead of the default Google-managed key. Set the "encryption_spec" field in the Vertex AI endpoint block to use a customer managed key.

[source,go]
----
resource "google_vertex_ai_endpoint" "endpoint" {
  ...
  encryption_spec {
    kms_key_name = "some_name"
    ...
  }
  ...
}
----

The above code instructs Google Cloud to use a customer managed encryption key (CMK) for the Vertex AI endpoint. In the "encryption_spec" block, "kms_key_name" is the resource ID of the customer managed key. This is secure as it gives you more control over the key management, as well as the ability to audit key use and issue key revocation.



---

## Vertex AI featurestore is not configured to use a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 3cff6b96-75c5-4f68-85bb-169a62971ca6

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is examining whether a Vertex AI feature store is using a Customer Managed Key (CMK) for encryption. It is highly important to follow this policy because using a CMK provides greater control over the keys used for encryption. If a default key is used, it could potentially be more vulnerable to certain types of risks such as unauthorized access. With a Customer Managed Key, the user has complete control over the key's rotation, disablement, and deletion, which significantly improves data security.

### Fix - Buildtime

*Terraform*

* *Resource:* google_vertex_ai_featurestore
* *Arguments:* encryption_spec

To fix this issue, you need to designate a Customer-Managed Encryption Key (CMEK) for your GCP Vertex AI feature store. You can do this by specifying the "encryption_spec" block and pointing to your Customer-Managed Key in your terraform resource for the feature store.

[source,go]
----
data "google_vertex_ai_featurestore" "example" {
  ...
  encryption_spec {
    kms_key_name = "some_name"
  }
  ...
}
----

The updated Terraform code now includes the "encryption_spec" configuration, which is set to utilize a Customer-Managed Encryption Key. Now, the feature store data is encrypted using the customer-managed key which enhances the security of sensitive data, as the customer has direct control over key management activities.



---

## Vertex AI tensorboard does not use a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** ea638a4b-d99b-4799-aa1d-e110cdbaff73

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is ensuring that Vertex AI tensorboard in the Google Cloud Platform (GCP) is using a Customer Managed Key (CMK) for encryption. Not using a CMK exposes the system to potential data breaches because the default automated key management might not meet the specific security needs of the business. With CMKs, users have granular control including determining when and where the keys are used, and who can access them.

### Fix - Buildtime

*Terraform*

* *Resource:* google_vertex_ai_tensorboard
* *Arguments:* encryption_spec

You must ensure that you use a Customer Managed Key (CMK) for your Vertex AI tensorboard in your Terraform script. 

[source,go]
----
resource "google_vertex_ai_tensorboard" "example" {
  ...
  encryption_spec {
    kms_key_name = "some_name"
  }
}
----

The above script ensures the security of your Vertex AI tensorboard by specifying the use of Customer Managed Key (CMK), which is referenced in the `encryption_spec` block of `google_vertex_ai_tensorboard`. Customer Managed Key (CMK) provides advanced security features such as the ability to control who can manage and access your data.



---

## Vertex AI workbench instance disks not encrypted with a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** ea79c555-1233-4abf-be24-ccaedafe1db2

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is evaluating whether Vertex AI workbench instance disks in Google Cloud Platform (GCP) are encrypted with a Customer Managed Key (CMK). The use of a CMK provides an additional level of control over cryptographic keys to maintain high security. If this policy is not followed, the default Google-managed option would be used, meaning Google would control the keys. In cases where strict compliance and data ownership is required, allowing Google to manage the encryption key may not be preferential. Hence, not employing a CMK can potentially lessen control over data security and may lead to data being less secure.

### Fix - Buildtime

*Terraform*

* *Resource:* google_workbench_instance
* *Arguments:* gce_setup.boot_disk.kms_key, gce_setup.data_disks.kms_key

To fix the issue, you need to use a Customer Managed Key (CMK) for disk encryption in the Vertex AI workbench instance.

[source,go]
----
resource "google_workbench_instance" "example" {
  ...
  
  gce_setup {
    ...
    boot_disk {
      ...
      kms_key = google_kms_crypto_key.example.id
    }
  }
  ...
}
----

The modified code ensures the disk used by the Vertex AI workbench instance is encrypted with a CMK. Google Cloud Platform (GCP) gives you control over managing cryptographic keys, which are used to protect your data. The disk is not only encrypted, but the key used for encryption is also under your control, enhancing the security of your data.



---

## Vertex AI workbench instances are not private

**Prisma Cloud Policy ID:** 19c51087-64e6-4d07-a6e6-1ced6a1f9586

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to make sure that Vertex AI workbench instances are set to private. 

The policy is primarily concerned with data privacy and security. When AI workbench instances are public, they may be accessed, viewed, or modified by unauthorized individuals. This could result in the loss or corruption of data and the potential exposure of sensitive information. By setting these instances to private, access is restricted thus enhancing data security. Therefore, non-compliance with this policy compromises data security, confidentiality, and potentially, the proper functioning of the AI applications.

### Fix - Buildtime

*Terraform*

* *Resource:* google_workbench_instance
* *Arguments:* gce_setup.disable_public_ip

To fix the issue, make sure that `disable_public_ip` attribute is set to `true` inside the `gce_setup` block in the Vertex AI workbench instance configuration. 

[source,go]
----
resource "google_workbench_instance" "instance_good" {
  ...
  gce_setup {
    ...
    disable_public_ip = true
  }
}
----

The above Terraform code is secure because it ensures that the Vertex AI workbench instance is not exposed to the public internet. This is a best practice as it minimizes the attack surface by preventing direct attacks on the VMs from the internet. Private instances can only be accessed within the same VPC network, via a Cloud VPN tunnel, or through Cloud Interconnect from on-premises.



---

## Logging is disabled for Dialogflow agents

**Prisma Cloud Policy ID:** 4786106e-05b8-4184-b650-b10fa6b1b6a0

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that logging is enabled for Dialogflow agents in the Google Cloud Platform (GCP). Dialogflow is a tool used to create conversational interfaces and chatbots. It's important to have logging enabled for this tool to monitor its activity and performance. If logging is not enabled, potential issues or abnormalities within the system might go undetected, making it harder to debug and troubleshoot problems. Additionally, the absence of logging hampers auditability, hence thwarting any efforts to uphold compliance with certain regulations that require logging and monitoring of activities.

### Fix - Buildtime

*Terraform*

* *Resource:* google_dialogflow_agent
* *Arguments:* enable_logging

To fix this policy issue, you need to ensure that logging is enabled for Dialogflow agents. The attribute `enable_logging` must be set to `true` in the settings for your Dialogflow agents.

[source,go]
----
resource "google_dialogflow_agent" "default" {
  ...
  enable_logging = true
}
----

The above Terraform code is secure because it enables logging for the Dialogflow agent. This means that all interactions with the agent are logged and can be reviewed later on for debugging or auditing purposes. This is an important security requirement for monitoring and detecting potential issues or malicious activities.



---

## Logging for Dialogflow CX agents is disabled

**Prisma Cloud Policy ID:** 8a7d482c-be9d-489b-9830-f71e4692fa0a

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is examining whether logging is enabled for Dialogflow CX agents. Dialogflow CX is a sophisticated conversational AI tool that can be used to build and manage virtual agents. If logging isn't enabled, it would be challenging to track interactions, troubleshoot issues, or monitor the performance and usage of these virtual agents. This could potentially lead to a loss of critical data, failure to adhere to certain compliance requirements, and a lack of visibility over the system. Hence, it's regarded as a poor practice not to have logging enabled for Dialogflow CX agents.

### Fix - Buildtime

*Terraform*

* *Resource:* google_dialogflow_cx_agent
* *Arguments:* enable_stackdriver_logging

To fix the issue, introduce the `enable_stackdriver_logging` field in your `google_dialogflow_cx_agent` resource and set it to `true`:

[source,go]
----
resource "google_dialogflow_cx_agent" "agent" {
  ...
  enable_stackdriver_logging = true
}
----

The above code is secure because it enables Stackdriver logging for the Google Dialogflow CX agent, ensuring all interactions and events are logged and monitored, which is essential for troubleshooting, auditing and security purposes. This aligns with the security best practices, compliance requirements and can help identify potential security concerns or performance issues at an early stage.



---

## Logging for Dialogflow CX webhooks is disabled

**Prisma Cloud Policy ID:** d839d6a4-9ac2-4135-8af6-2fc6a339a9d8

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to see if logging is enabled for Dialogflow CX webhooks. Dialogflow CX is a conversational AI platform that can be used to create virtual agents, IVR systems, and chatbots. Webhooks provide a way to deliver data to other applications, therefore logging for these webhooks is essential.

Not having logging enabled for Dialogflow CX webhooks could lead to several problems. For instance, without logging, it becomes extremely difficult to debug issues or understand the performance and usage patterns of your webhooks. Additionally, this may expose the system to security threats as potential malicious activities or breaches cannot be traced or understood. Therefore, enabling logging is an important best practice for monitoring and maintaining the security, performance and reliability of the system.

### Fix - Buildtime

*Terraform*

* *Resource:* google_dialogflow_cx_webhook
* *Arguments:* enable_stackdriver_logging

To fix the issue, you should enable logging for Dialogflow CX webhooks in the Google Cloud Platform.

[source,go]
----
resource "google_dialogflow_cx_webhook" "default" {
  ...
  enable_stackdriver_logging = true
}
----

In the above secure Terraform code, `enable_stackdriver_logging` is set to `true`. This ensures that logging is enabled for Dialogflow CX webhooks, which helps in monitoring and debugging. Compliance with this policy will decrease the chance of data loss, unauthorized access, or downtime.



---

## TPU v2 VM is public

**Prisma Cloud Policy ID:** bcc85617-47ce-4c79-80f5-1b01ec3941de

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Tensor Processing Units (TPU) virtual machines are set to private in a Google Cloud Platform (GCP) environment. TPUs are Google's custom-developed application-specific integrated circuits (ASICs) used to accelerate machine learning workloads. 

Keeping TPU VMs set to private is necessary as it makes sure the TPU resources are not exposed to the public internet, thereby reducing the risk of unauthorized access. If a TPU is not private, it can be exposed to potential cyber threats including data breaches, hacking, and data corruption. Hence, the non-compliance with this policy can lead to potential security vulnerabilities.

### Fix - Buildtime

*Terraform*

* *Resource:* google_tpu_v2_vm
* *Arguments:* network_config.enable_external_ips

To fix this issue, set the "enable_external_ips" attribute to "false" in your resource configuration.

[source,go]
----
resource "google_tpu_v2_vm" "tpu_good" {
  ...
  network_config {
    ...
    enable_external_ips = false
  }
}
----



---

## Vertex AI endpoint is public

**Prisma Cloud Policy ID:** 33fee74c-548e-4ff2-b36c-068a28002661

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to make sure that the Vertex AI endpoint is private. This is important because if the endpoint is public, it could be easily accessible to anyone on the internet, increasing the risk of unauthorized access and potential data breaches. By ensuring that the endpoint is private, it helps in safeguarding sensitive data and mitigating potential security threats.

### Fix - Buildtime

*Terraform*

* *Resource:* google_vertex_ai_endpoint
* *Arguments:* network

To fix this issue, make sure there is a network attached to your Vertex AI endpoint. This makes sure that the Vertex AI endpoint remains private and not exposed to public internet.

[source,go]
----
resource "google_vertex_ai_endpoint" "example" {
  ...
  network = google_service_networking_connection.private_vpc_connection.id
}
----



---

## Vertex AI index endpoint is public

**Prisma Cloud Policy ID:** 7c6ea43f-6b73-47f0-a11b-86cf8347c427

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy evaluates whether the Vertex AI index endpoint is set to private in Google Cloud Platform. If it is not private, it means that the endpoint could be exposed to the public, potentially disclosing sensitive information and opening up avenues for undesired changes to be made. This could lead to security vulnerabilities, such as data breaches or unauthorized access. Thus, ensuring that the Vertex AI index endpoint is private enhances the security of the system.

### Fix - Buildtime

*Terraform*

* *Resource:* google_vertex_ai_index_endpoint
* *Arguments:* public_endpoint_enabled

To fix this issue, set `public_endpoint_enabled` to `false` or do not include this parameter.

[source,go]
----
resource "google_vertex_ai_index_endpoint" "default" {
  ...
-  public_endpoint_enabled = true
}
----



---

## Vertex AI runtime is not encrypted with a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 93ab2b32-5f28-4831-b29d-dd236742f377

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy's function is to assure that the runtime for Vertex AI, a Google Cloud service focused on machine learning, is encrypted using a Customer Managed Key, or CMK, rather than a default or auto-generated key.

The lack of such encryption could expose data to security threats. A CMK offers an additional protection layer, since the customer fully manages the key's rotation, revocation, and audit logging. If one doesn't use a CMK, control over these elements is lost, increasing the risk of unauthorized access or data breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* google_notebooks_runtime
* *Arguments:* virtual_machine.virtual_machine_config.encryption_config.kms_key

To fix this issue, you need to ensure that the Vertex AI runtime is set to be encrypted with a customer-managed key (CMK).

[source,go]
----
resource "google_notebooks_runtime" "example" {
  ...
  virtual_machine {
    virtual_machine_config {
      encryption_config {
        kms_key = "an-actual-key"
      }
      ...
    }
  }
}
----

In general, managing keys on your own adds an extra layer of security to your applications. It also gives you more control over how and when those keys are used and retired.



---

## Vertex AI runtime is public

**Prisma Cloud Policy ID:** 9efe7da5-17bb-42b6-b120-5d567557b261

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to see if the Vertex AI runtime is set to private within a Google Cloud Platform (GCP) environment. The reasoning for this is to enhance security by reducing the exposure of the AI runtime to potential external threats. When set to private, the Vertex AI runtime isn't accessible from the public internet, which minimizes the risk of unauthorized access or attacks. Public runtimes are more susceptible to vulnerabilities, making this a key policy to implement when maintaining robust security practices.

### Fix - Buildtime

*Terraform*

* *Resource:* google_notebooks_runtime
* *Arguments:* virtual_machine.virtual_machine_config.internal_ip_only

To fix this issue, you'll need to set your Vertex AI runtime to private mode. This can be achieved by setting the `internal_ip_only` property to `true` in your Vertex AI resource block, as shown below:

[source,go]
----
resource "google_notebooks_runtime" "runtime_good" {
  ...
  virtual_machine {
    virtual_machine_config {
      internal_ip_only = true
      ...
    }
  }
}
----


---

## GCP public-facing (external) regional load balancer using HTTP protocol

**Prisma Cloud Policy ID:** 646f94d4-6499-4c24-99ec-949a1ea6f311

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies GCP public-facing (external) regional load balancers that are using HTTP protocol.

Using the HTTP protocol with a GCP external load balancer transmits data in plaintext, making it vulnerable to eavesdropping, interception, and modification by malicious actors. This lack of encryption exposes sensitive information, increases the risk of man-in-the-middle attacks, and compromises the overall security and privacy of the data exchanged between clients and servers.

It is recommended to use HTTPS protocol with external-facing load balancers.

### Fix - Buildtime

*Terraform*

To fix the issue, ensure that the forwarding rule associated with your load balancer does not utilize HTTP proxies. Instead, you should set the `load_balancing_scheme` to `EXTERNAL` with a backend that does not rely on HTTP proxy configurations. Make sure that your forwarding rules effectively utilize the appropriate backend service while complying with this requirement.

[source,go]
----
resource "google_compute_forwarding_rule" "example" {
   ...
   load_balancing_scheme = "EXTERNAL"
-     target                = "https://www.googleapis.com/compute/v1/projects/my-project/global/targetHttpProxies/my-target-proxy"
+     target                = "https://www.googleapis.com/compute/v1/projects/my-project/global/targetSslProxies/my-target-proxy"
   ...
}
----


---

## GCP public-facing (external) global load balancer using HTTP protocol

**Prisma Cloud Policy ID:** 8e46318c-34c8-4751-86e8-86b7dd971e07

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This rule identifies GCP public-facing (external) global load balancers that are using HTTP protocol.

Using the HTTP protocol with a GCP external load balancer transmits data in plaintext, making it vulnerable to eavesdropping, interception, and modification by malicious actors. This lack of encryption exposes sensitive information, increases the risk of man-in-the-middle attacks, and compromises the overall security and privacy of the data exchanged between clients and servers.

It is recommended to use HTTPS protocol with external-facing load balancers.

### Fix - Buildtime

*Terraform*

If the `load_balancing_scheme` of the `google_compute_global_forwarding_rule` resource is set to `EXTERNAL` then assure the `target` does not include `targetHttpProxies`.

[source,go]
----
resource "google_compute_global_forwarding_rule" "example" {
  ...
  load_balancing_scheme = "EXTERNAL"
-  target                = "https://www.googleapis.com/compute/v1/projects/my-project/global/targetHttpProxies/my-target-proxy"
}
----



---

## GCP Kubernetes cluster intra-node visibility disabled

**Prisma Cloud Policy ID:** bee0893d-85fb-403f-9ba7-a5269a46d382

**Checkov ID:** CKV_GCP_61

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enable VPC Flow Logs and Intranode Visibility to see pod-level traffic, even for traffic within a worker node.
With this feature, you can use VPC Flow Logs or other VPC features for intranode traffic.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_container_cluster
* *Arguments:* enable_intranode_visibility


[source,go]
----
{
 "resource "google_container_cluster" "example" {
  name               = var.name
  location           = var.location
  project            = data.google_project.project.name
+ enable_intranode_visibility = true
",
}
----



---

## Boot disks for instances do not use CSEKs

**Prisma Cloud Policy ID:** 1d7dcc71-2237-45ca-8ec3-7f8e71eb8444

**Checkov ID:** CKV_GCP_38

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Customer-Supplied Encryption Keys (CSEK) are a feature in Google Cloud Storage and Google Compute Engine.
Google Compute Engine encrypts all data at rest by default.
Compute Engine handles and manages this encryption automatically, with no additional action required.
When you provide your own encryption keys Compute Engine uses your key to protect the Google-generated keys used to encrypt and decrypt your data.
Only users that provide the correct key can use resources protected by a customer-supplied encryption key.
Google does not store your keys on its servers and cannot access your protected data unless you provide the key.
If you forget or lose your key Google is unable to recover the key or to recover any data encrypted with that key.
To control and manage this encryption yourself, you must provide your own encryption keys.
We recommend you supply your own encryption keys for Google to use, at a minimum to encrypt boot disks for instances.
This helps protect the Google-generated keys used to encrypt and decrypt your data.

////

### Fix - Runtime


* GCP Console Currently there is no way to update the encryption of an existing disk.*


Ensure you create new disks with Encryption set to Customer supplied.
To change the policy using the GCP Console, follow these steps:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/compute/disks [Compute Engine Disks].

. Click * CREATE DISK*.

. Set * Encryption type* to * Customer supplied*.

. In the dialog box, enter the * Key*.

. Select * Wrapped key*.

. Click * Create*.


* CLI Command* 


In the gcloud compute tool, encrypt a disk, use the following command: `--csek-key-file flag during instance creation`
If you are using an RSA-wrapped key, use the gcloud beta component and the following command: `gcloud (beta) compute instances create INSTANCE_NAME --csek-key-file & lt;example-file.json>`
To encrypt a standalone persistent disk, use the following command: `gcloud (beta) compute disks create DISK_NAME --csek-key-file & lt;examplefile.json>`
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_disk
* *Field:* disk_encryption_key
* *Resource:* google_compute_instance
* *Arguments:* boot_disk:disk_encryption_key_raw


[source,go]
----
//Option 2
resource "google_compute_disk" "default" {
  name  = "test-disk"
  type  = "pd-ssd"
  zone  = "us-central1-a"
  image = "debian-8-jessie-v20170523"
  physical_block_size_bytes = 4096
+  disk_encryption_key {
+    raw_key = <raw key>
  or
+    kms_key_self_link = <key link>
    }
}

//Option 2
resource "google_compute_instance" "default" {
  name         = "test"
  machine_type = "n1-standard-1"
  zone         = "us-central1-a"
  boot_disk {
    disk_encryption_key_raw = <encryption key>
    }
}
----



---

## GCP Cloud Armor policy not configured with cve-canary rule

**Prisma Cloud Policy ID:** 3045acbb-395c-45a0-980b-7e9e605ceaa5

**Checkov ID:** CKV_GCP_73

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Using a vulnerable version of Apache Log4j library might enable attackers to exploit a Lookup mechanism that supports making requests using special syntax in a format string which can potentially lead to a risky code execution, data leakage and more.
Set your Cloud Armor to prevent executing such mechanism using the rule definition below.
Learn more around https://nvd.nist.gov/vuln/detail/CVE-2021-44228[CVE-2021-44228]

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_security_policy


[source,go]
----
resource "google_compute_security_policy" "example" {
  name = "example"

  rule {
    action   = "deny(403)"
    priority = 1
    match {
      expr {
        expression = "evaluatePreconfiguredExpr('cve-canary')"
      }
    }
  }
}
----



---

## GCP Cloud Run services are anonymously or publicly accessible

**Prisma Cloud Policy ID:** 5c1b1e3a-02d4-45d7-bbcd-a6bc17bc38dd

**Checkov ID:** CKV_GCP_102

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description



### Fix - Runtime


* GCP Console* 


To remove anonymous or public access to your Cloud Run service:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/run [Cloud Run].

. View your service's _Service details_ page by clicking on your * Service Name*.

. Select the * PERMISSIONS* tab.

. To remove a specific role assignment, select * allUsers* or * allAuthenticatedUsers*, and then click * Delete*.


* CLI Command* 


To remove anonymous or public access to your Cloud Run service execute the following command:


[source,shell]
----
{
 "gcloud run services remove-iam-policy-binding SERVICE-NAME \\
    --member=MEMBER-TYPE \\
    --role=ROLE",
}
----

Replace * SERVICE-NAME* with your Cloud Run service name.
Replace * MEMBER-TYPE* with the member you want to delete (either * allUsers* or * allAuthenticatedUsers*).
Replace * ROLE* the IAM member's assigned role.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_cloud_run_service_iam_binding
* *Field:* members
* *Resource:* google_cloud_run_service_iam_member
* *Field:* member


[source,go]
----
resource "google_cloud_run_service_iam_binding" "public_binding" {
  location = google_cloud_run_service.default.location
  service = google_cloud_run_service.default.name
  role = "roles/run.invoker"

  members = [
-    "allUsers",
-    "allAuthenticatedUsers",
  ]
}

resource "google_cloud_run_service_iam_member" "public_member" {
  location = google_cloud_run_service.default.location
  service = google_cloud_run_service.default.name
  role = "roles/run.invoker"

-  member = "allUsers"
-  member = "allAuthenticatedUsers"
}
----


---

## GCP Kubernetes Engine Clusters not configured with private nodes feature

**Prisma Cloud Policy ID:** f5db1fcd-aa46-490e-9068-dd499ddb364b

**Checkov ID:** CKV_GCP_64

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Disable public IP addresses for cluster nodes, so that they only have private IP addresses.
Private Nodes are nodes with no public IP addresses.
Disabling public IP addresses on cluster nodes restricts access to only internal networks, forcing attackers to obtain local network access before attempting to compromise the underlying Kubernetes hosts.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_container_cluster
* *Arguments:* private_cluster_config


[source,go]
----
resource "google_container_cluster" "example" {
  name               = var.name
  location           = var.location
  project            = data.google_project.project.name

+ private_cluster_config {
+   enable_private_nodes    = var.private_cluster_config["enable_private_nodes"]
+   enable_private_endpoint = var.private_cluster_config["enable_private_endpoint"]
+   master_ipv4_cidr_block  = var.private_cluster_config["master_ipv4_cidr_block"]
+ }
----



---

## GCP Artifact Registry repositories are not encrypted with Customer Supplied Encryption Keys (CSEK)

**Prisma Cloud Policy ID:** ce1a6762-478b-48c6-b01c-f5a1479512c6

**Checkov ID:** CKV_GCP_84

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Customer-Supplied Encryption Keys (CSEK) are a feature in Google Cloud Storage and Google Compute Engine.
Google Compute Engine encrypts all data at rest by default.
Compute Engine handles and manages this encryption automatically, with no additional action required.
When you provide your own encryption keys Compute Engine uses your key to protect the Google-generated keys used to encrypt and decrypt your data.
Only users that provide the correct key can use resources protected by a customer-supplied encryption key.
Google does not store your keys on its servers and cannot access your protected data unless you provide the key.
If you forget or lose your key Google is unable to recover the key or to recover any data encrypted with that key.
To control and manage this encryption yourself, you must provide your own encryption keys.
We recommend you supply your own encryption keys for Google to use, at a minimum to encrypt business critical Artifact Registry repositories.
This helps protect the Google-generated keys used to encrypt and decrypt your data.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_artifact_registry_repository
* *Arguments:* kms_key_name


[source,go]
----
resource "google_artifact_registry_repository" "pass" {
  provider = google-beta

  location      = "us-central1"
  repository_id = "my-repository"
  description   = "example docker repository with cmek"
  format        = "DOCKER"
  kms_key_name  = google_kms_crypto_key.example.name
}
----



---

## GCP Artifact Registry repositories are anonymously or publicly accessible

**Prisma Cloud Policy ID:** 8c238bd3-9898-4cee-878f-99874eafd326

**Checkov ID:** CKV_GCP_101

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform

### Description



### Fix - Runtime


* GCP Console* 


To remove anonymous or public access for your Artifact Registry repository:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/artifacts [Repositories].

. Select the target * Artifact Registry* repository.

. Expand the _Info Panel_ by selecting * Show Info Panel*.

. To remove a specific role assignment, select  allUsers* or * allAuthenticatedUsers*, and then click * Remove member*.


* CLI Command* 


To remove anonymous or public access for your Artifact Registry repositories use the following command:


[source,shell]
----
{
 "gcloud artifacts repositories remove-iam-policy-binding REPOSITORY  \\
  --member=MEMBER  \\
  --role=ROLE",
}
----

----
Replace * REPOSITORY* with your repository ID.
Replace * MEMBER* with _allUsers_ or _allAuthenticatedUsers_ depending on your Checkov alert.
Replace * ROLE* with the member's role.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_artifact_registry_repository_iam_binding
* *Field:* members
* *Resource:* google_storage_bucket_iam_member
* *Field:* member


[source,go]
----
resource "google_artifact_registry_repository_iam_binding" "public_binding" {
  provider = google-beta
  location = google_artifact_registry_repository.my-repo.location
  repository = google_artifact_registry_repository.my-repo.name
  role = "roles/artifactregistry.writer"

  members = [
-    "allUsers",
-    "allAuthenticatedUsers",
  ]
}
----


[source,go]
----
resource "google_artifact_registry_repository_iam_member" "public_member" {
  provider = google-beta
  location = google_artifact_registry_repository.my-repo.location
  repository = google_artifact_registry_repository.my-repo.name
  role = "roles/artifactregistry.writer"

-  member = "allUsers"
-  member = "allAuthenticatedUsers"
}
----


---

## GCP Big Query Datasets are not encrypted with Customer Supplied Encryption Keys (CSEK)

**Prisma Cloud Policy ID:** 0993e534-88c1-40c2-913b-0d10c8806c52

**Checkov ID:** CKV_GCP_81

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Customer-Supplied Encryption Keys (CSEK) are a feature in Google Cloud Storage that is available for Big Query Tables.
Google does not store your keys on its servers and cannot access your protected data unless you provide the key.
If you forget or lose your key Google is unable to recover the key or to recover any data encrypted with that key.
To control and manage this encryption yourself, you must provide your own encryption keys.
We recommend you supply your own encryption keys for Google to use, at a minimum to encrypt business critical Big Query Tables.
This helps protect the Google-generated keys used to encrypt and decrypt your data.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_bigquery_dataset" "pass" {
  dataset_id                  = var.dataset.dataset_id
  friendly_name               = var.dataset.friendly_name
  description                 = var.dataset.description
  location                    = var.location
  default_table_expiration_ms = var.dataset.default_table_expiration_ms

  default_encryption_configuration {
    kms_key_name = google_kms_crypto_key.example.name
  }
}
----



---

## GCP Big Query Tables are not encrypted with Customer Supplied Encryption Keys (CSEK)

**Prisma Cloud Policy ID:** a87cc89c-014f-43c0-9e4c-b77776ed96d4

**Checkov ID:** CKV_GCP_80

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Customer-Supplied Encryption Keys (CSEK) are a feature in Google Cloud Storage and Google Compute Engine.
Google Compute Engine encrypts all data at rest by default.
Compute Engine handles and manages this encryption automatically, with no additional action required.
When you provide your own encryption keys Compute Engine uses your key to protect the Google-generated keys used to encrypt and decrypt your data.
Only users that provide the correct key can use resources protected by a customer-supplied encryption key.
Google does not store your keys on its servers and cannot access your protected data unless you provide the key.
If you forget or lose your key Google is unable to recover the key or to recover any data encrypted with that key.
To control and manage this encryption yourself, you must provide your own encryption keys.
We recommend you supply your own encryption keys for Google to use, at a minimum to encrypt business critical Big Query Tables.
This helps protect the Google-generated keys used to encrypt and decrypt your data.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_bigquery_table
* *Arguments:* encryption_configuration.kms_key_name


[source,go]
----
resource "google_bigquery_table" "pass" {
  dataset_id = google_bigquery_dataset.default.dataset_id
  table_id   = "sheet"

  external_data_configuration {
    autodetect    = true
    source_format = "GOOGLE_SHEETS"

    google_sheets_options {
      skip_leading_rows = 1
    }

    source_uris = [
      "https://docs.google.com/spreadsheets/d/123456789012345",
    ]
  }

  encryption_configuration {
    kms_key_name = var.kms_key_name
  }
}
----



---

## GCP Big Table Instances are not encrypted with Customer Supplied Encryption Keys (CSEKs)

**Prisma Cloud Policy ID:** 8e588018-92ea-40f2-a5fe-ad8ccc030b65

**Checkov ID:** CKV_GCP_85

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Customer-Supplied Encryption Keys (CSEK) are a feature in Google Cloud Storage and Google Compute Engine.
Google Compute Engine encrypts all data at rest by default.
Compute Engine handles and manages this encryption automatically, with no additional action required.
When you provide your own encryption keys Compute Engine uses your key to protect the Google-generated keys used to encrypt and decrypt your data.
Only users that provide the correct key can use resources protected by a customer-supplied encryption key.
Google does not store your keys on its servers and cannot access your protected data unless you provide the key.
If you forget or lose your key Google is unable to recover the key or to recover any data encrypted with that key.
To control and manage this encryption yourself, you must provide your own encryption keys.
We recommend you supply your own encryption keys for Google to use, at a minimum to encrypt business critical Big Table Instances.
This helps protect the Google-generated keys used to encrypt and decrypt your data.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_bigtable_instance
* *Arguments:* cluster.kms_key_name


[source,go]
----
resource "google_bigtable_instance" "pass" {
  name = "tf-instance"

  cluster {
    cluster_id   = "tf-instance-cluster"
    num_nodes    = 1
    storage_type = "HDD"
    kms_key_name = google_kms_crypto_key.example.name
  }

  labels = {
    my-label = "prod-label"
  }
}
----



---

## GCP BigQuery Tables are anonymously or publicly accessible

**Prisma Cloud Policy ID:** bdb9b829-d0ef-425f-839d-7f9ff9a99f25

**Checkov ID:** CKV_GCP_100

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform

### Description



### Fix - Runtime


* GCP Console* 


To change the policy using the GCP Console, follow these steps:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/bigquery [BigQuery].

. On the * Dataset Explorer* details page, expand the _dataset_ that contains your _table_.

. Select your target table's kebab menu and then select * open*.

. Click the * SHARE* button to open the table's IAM policies.

. To remove a specific role assignment, to the front of * allUsers* and * allAuthenticatedUsers*, click * Delete*.


* CLI Command* 


To remove access to * allUsers* and * allAuthenticatedUsers*, you need to first get the BigQuery tables existing IAM policy.
To retrieve the existing policy and copy it to a local file:


[source,shell]
----
{
 "bq get-iam-policy --format=prettyjson \\
 PROJECT-ID:DATASET.TABLE \\
 > policy.jso",
}
----


Replace * PROJECT-ID* with the project ID where the BigQuery table lives.
Replace * DATASET* with the name of the BigQuery dataset that contains the table.
Replace * TABLE* with the table name.
Next, locate and remove the IAM bindings with either * allUsers* or * allAuthenticatedUsers* depending on your Checkov error.
After modifying the `policy.json` file, update BigQuery table with the following command:


[source,shell]
----
{
 "bq set-iam-policy \\
 PROJECT-ID:DATASET.TABLE \\
 policy.json",
       
}
----
Replace * PROJECT-ID* with the project ID where the BigQuery table lives.
Replace * DATASET* with the name of the BigQuery dataset that contains the table.
Replace * TABLE* with the table name.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_bigquery_table_iam_member
* *Field:* member
* *Resource:* google_bigquery_table_iam_binding
* *Field:* members


[source,go]
----
//Option 1
resource "google_bigquery_table_iam_member" "member" {
  dataset_id = google_bigquery_table.default.dataset_id
  table_id = google_bigquery_table.default.table_id
  role = "roles/bigquery.dataOwner"
-  member        = "allUsers"
-  member        = "allAuthenticatedUsers"
}

//Option 2
resource "google_bigquery_table_iam_binding" "binding" {
  dataset_id = google_bigquery_table.default.dataset_id
  table_id = google_bigquery_table.default.table_id
  role = "roles/bigquery.dataOwner"
  members = [
-    "allUsers",
-    "allAuthenticatedUsers"
  ]
}
----


---

## GCP cloud build workers are not private

**Prisma Cloud Policy ID:** 954e7d8e-bbb5-427f-a43b-266552d37b56

**Checkov ID:** CKV_GCP_86

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Google Cloud Build is a fully managed continuous integration and delivery platform that allows developers to build, test, and deploy applications on Google Cloud Platform.
When you create a build using Cloud Build, the service automatically provisions a build worker to execute the build.
Build workers are virtual machines that are used to run the build steps defined in your build configuration.
They are responsible for executing the commands specified in your build configuration, such as building a Docker image, running tests, or deploying an application.
Build workers can be either public or private.
Public build workers have internet access and can access external resources or services, while private build workers do not have internet access and are isolated from external networks.
You can choose which type of worker to use based on your build requirements and the level of security and isolation you need.
We recommend you remove the public IPs for your Data Fusion instance.
By isolating your build workers from the internet, you can reduce the risk of external threats such as hackers or malware infiltrating your build environment.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_cloudbuild_worker_pool" "pass" {
  name = "my-pool"
  location = "europe-west1"
  worker_config {
    disk_size_gb = 100
    machine_type = "e2-standard-4"
    no_external_ip = true
  }
}
----



---

## GCP Dataflow jobs are not private

**Prisma Cloud Policy ID:** 0dac0cf1-0ac1-43df-8bdc-6b0ea4c31143

**Checkov ID:** CKV_GCP_94

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform

### Description

Cloud Dataflow in GCP is a service used for streaming and batch data processing.
A Dataflow job consists of at least one management node and one compute node (both are GCE VMs).
By default, these nodes are configured with public IPs that allow them to communicate with the public internet, but this also means they increase your potential attack surface by being publicly accessible.
We recommend you remove the public IPs for your Dataflow jobs.
View the https://cloud.google.com/dataflow/docs/guides/routes-firewall#internet_access_for[official Google documentation] for the currently supported internet access configuration options.

////

### Fix - Runtime


* GCP Console Making Dataflow jobs private via the console is not currently supported.* 




* CLI Command* 


Making * running* Dataflow jobs private via the `gcloud` CLI is not currently supported.
Instead, you need to * drain* or * cancel* your job and then re-create with the correct flag configured.


[source,shell]
----
{
 "# To cancel a Dataflow job
gcloud dataflow jobs cancel JOB_ID",
}
----

Replace * JOB_ID* with your Dataflow job ID.


[source,shell]
----
{
 "# To drain a Dataflow job
gcloud dataflow jobs drain JOB_ID",
       
}
----
Replace * JOB_ID* with your Dataflow job ID.


[source,shell]
----
{
 "# To create a new Dataflow job without public IPs
gcloud dataflow jobs run JOB_NAME \\
  --disable-public-ips \\
  --gcs-location=GCS_LOCATION",
       
}
----
Replace * JOB_ID* with your Dataflow job ID.
Replace * GCS_LOCATION* with the GCS bucket name where your job template lives.
Must be a URL beginning with `gs://`.
Google also provides documentation on how to https://cloud.google.com/dataflow/docs/guides/routes-firewall#turn_off_external_ip_address[Turn off external IP address] for your Dataflow jobs.
This documentation has examples for * Java* and * Python*.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_dataflow_job
* *Field:* ip_configuration


[source,go]
----
resource "google_dataflow_job" "big_data_job" {
  name              = "dataflow-job"
  template_gcs_path = "gs://my-bucket/templates/template_file"
  temp_gcs_location = "gs://my-bucket/tmp_dir"
  parameters = {
    foo = "bar"
    baz = "qux"
  }

-  ip_configuration = "WORKER_IP_PUBLIC"
+  ip_configuration = "WORKER_IP_PRIVATE"
}
----


---

## GCP Cloud Function HTTP trigger is not secured

**Prisma Cloud Policy ID:** 4eab897c-f9a8-439d-b3d5-ac48f5d827e7

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies GCP Cloud Functions for which the HTTP trigger is not secured.
When you configure HTTP functions to be triggered only with HTTPS, user requests will be redirected to use the HTTPS protocol, which is more secure.
It is recommended to set the 'Require HTTPS' for configuring HTTP triggers while deploying your function.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_cloudfunctions_function" "pass" {
  name        = "function-test"
  description = "My function"
  runtime     = "nodejs16"

  available_memory_mb          = 128
  source_archive_bucket        = google_storage_bucket.bucket.name
  source_archive_object        = google_storage_bucket_object.archive.name
  trigger_http                 = true
  https_trigger_security_level = "SECURE_ALWAYS"
  timeout                      = 60
  entry_point                  = "helloGET"
  labels = {
    my-label = "my-label-value"
  }
}
----



---

## GCP KMS crypto key is anonymously accessible

**Prisma Cloud Policy ID:** e4c7d880-c590-481c-86cc-8c55245609b0

**Checkov ID:** 

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

*Cloud KMS cryptokeys* are your encryption keys that protect your data in GCP. 
Allowing anonymous or public access to a cryptokey could allow untrusted individuals to access your sensitive data. 
We recommend you ensure anonymous and public access to *Cloud KMS cryptokeys* is not allowed.

////

### Fix - Runtime


* GCP Console* 


To change the policy using the GCP Console, follow these steps:

. Log in to the https://console.cloud.google.com [GCP Console].

. Navigate to https://console.cloud.google.com/security/kms/keyrings [Key Management].

. On the * Key Rings* details page, select your _key ring_ where your cryptokey is stored.

. Select your cryptokey from the _Key ring details_ page.

. Expand the _Info Panel_ by selecting * Show Info Panel*.

. To remove a specific role assignment, select * allUsers* or * allAuthenticatedUsers*, and then click * Remove member*.


* CLI Command* 


To remove access to * allUsers* and * allAuthenticatedUsers*, use the following command:


[source,shell]
----
{
 "gcloud kms keys remove-iam-policy-binding KEY-NAME \\
    --keyring KEY-RING \\
    --location LOCATION \\
    --member PRINCIPAL \\
    --role roles/ROLE-NAME",
}
----

Replace * KEY-NAME* with the name of the public cryptokey.
Replace * KEY-RING* with the name of the key ring.
Replace * LOCATION* with the location of the key ring.
Replace * PRINCIPAL* with either * allUsers* or * allAuthenticatedUsers* depending on your Checkov error.
Replace * ROLE-NAME* with the name of the role to remove.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_kms_crypto_key
* *Argument:* google_kms_crypto_key_iam_member / google_kms_crypto_key_iam_binding


[source,go]
----
resource "google_kms_key_ring" "keyring" {
  name = "keyring-example"
  location = "global"
}

resource "google_kms_crypto_key" "bad_key" {
  name = "crypto-key-example"
  key_ring = google_kms_key_ring.keyring.id
  rotation_period = "100000s"
  lifecycle {
    prevent_destroy = true
  }
}

resource "google_kms_crypto_key_iam_member" "bad_member_1" {
  crypto_key_id = google_kms_crypto_key.bad_key.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
- member        = "allUsers"
}

resource "google_kms_crypto_key_iam_member" "bad_member_2" {
  crypto_key_id = google_kms_crypto_key.bad_key.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
- member        = "allAuthenticatedUsers"
}

resource "google_kms_crypto_key_iam_binding" "bad_binding_1" {
  crypto_key_id = google_kms_crypto_key.bad_key.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
- members = [
-   "allUsers",
- ]
}

resource "google_kms_crypto_key_iam_binding" "bad_binding_2" {
  crypto_key_id = google_kms_crypto_key.bad_key.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
- members = [
-   "allAuthenticatedUsers",
- ]
}

resource "google_kms_crypto_key" "good_key" {
  name = "crypto-key-example"
  key_ring = google_kms_key_ring.keyring.id
  rotation_period = "100000s"
  lifecycle {
    prevent_destroy = true
  }
}

resource "google_kms_crypto_key_iam_member" "good_member" {
  crypto_key_id = google_kms_crypto_key.good_key.id
  role = "roles/cloudkms.cryptoKeyEncrypter"
+ member = "user:jane@example.com"
}

resource "google_kms_crypto_key_iam_binding" "good_binding" {
  crypto_key_id = google_kms_crypto_key.good_key.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
+ members = [
+   "user:jane@example.com",
+ ]
}
----


---

## GCP Cloud KMS Key Rings are anonymously or publicly accessible

**Prisma Cloud Policy ID:** d3c19de3-1388-4d33-972e-a0b1d6a19d02

**Checkov ID:** 

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform

### Description

GCP Cloud KMS key rings contain your encryption keys, and allowing anonymous or public access to a key ring grants permissions for anyone to access the cryptokeys stored inside the ring.
CryptoKeys should only be accessed by trusted parties because they are commonly used to protect sensitive data.
We recommend you ensure anonymous and public access to KMS key rings is not allowed.

////

### Fix - Runtime


* GCP Console* 


To change the policy using the GCP Console, follow these steps:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/security/kms/keyrings [Key Management].

. On the * Key Rings* details page, select your _key ring_.

. Click the * SHOW INFO PANEL* side bar.

. To remove a specific role assignment, to the front of * allUsers* and * allAuthenticatedUsers*, click * Delete*.


* CLI Command* 


To remove access to * allUsers* and * allAuthenticatedUsers*, use the following command:
----
gcloud kms keyrings remove-iam-policy-binding KEY-RING \
--location LOCATION \
--member PRINCIPAL \
--role roles/ROLE-NAME
----
Replace * KEY-RING* with the name of the key ring.
Replace * LOCATION* with the location of the key ring.
Replace * PRINCIPAL* with either * allUsers* or * allAuthenticatedUsers*.
Replace * ROLE-NAME* with the name of the role to remove.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_kms_key_ring_iam_member
* *Field:* member 
* *Resource:* google_kms_key_ring_iam_binding
* *Field:* members


[source,text]
----
{
 "
 //Option 1
resource "google_kms_key_ring_iam_member" "member" {
  key_ring_id = google_kms_key_ring.default.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
-  member        = "allUsers"
-  member        = "allAuthenticatedUsers"
}


//Option 2
resource "google_kms_key_ring_iam_binding" "binding" {
  key_ring_id = google_kms_key_ring.default.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
  members = [
-    "allUsers",
-    "allAuthenticatedUsers"
  ]
}

",
}
----



---

## GCP Cloud storage does not have versioning enabled

**Prisma Cloud Policy ID:** 5891ec5e-06a3-4aed-acc7-f23548b8dd5e

**Checkov ID:** CKV_GCP_78

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description



### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_storage_bucket" "pass" {
  name     = "foo"
  location = "EU"

  versioning = {
    enabled = true
  }=
}
----



---

## GCP Firewall rule allows all traffic on MySQL DB port (3306)

**Prisma Cloud Policy ID:** 1171a9b9-9648-405a-8e03-83e5025e81d3

**Checkov ID:** CKV_GCP_88

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is a best practice to ensure that your firewall ingress rules do not allow unrestricted access to your MySQL database, as it can increase the risk of unauthorized access or attacks on your database.
By restricting access to only specific IP addresses or ranges that you trust, you can help secure your database from potential threats.
Additionally, you can use tools like SSL/TLS to encrypt the connection between your database and client, which can help protect against interception of sensitive data.

### Fix - Buildtime


*Terraform* 




[source,go]
----
{
 "resource "google_compute_firewall" "restricted" {
  name    = "example"
  network = "google_compute_network.vpc.name"

  allow {
    protocol = "tcp"
    ports    = ["3306"]
  }


  source_ranges = ["172.1.2.3/32"]
}

",
}
----



---

## GCP data flow jobs are not encrypted with Customer Supplied Encryption Keys (CSEK)

**Prisma Cloud Policy ID:** 16e69d18-0a3c-4049-9c9c-a1f0d1bc7212

**Checkov ID:** CKV_GCP_90

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Customer-Supplied Encryption Keys (CSEK) are a feature in Google Cloud Storage and Google Compute Engine.
Google Compute Engine encrypts all data at rest by default.
Compute Engine handles and manages this encryption automatically, with no additional action required.
When you provide your own encryption keys Compute Engine uses your key to protect the Google-generated keys used to encrypt and decrypt your data.
Only users that provide the correct key can use resources protected by a customer-supplied encryption key.
Google does not store your keys on its servers and cannot access your protected data unless you provide the key.
If you forget or lose your key Google is unable to recover the key or to recover any data encrypted with that key.
To control and manage this encryption yourself, you must provide your own encryption keys.
We recommend you supply your own encryption keys for Google to use, at a minimum to encrypt business critical data flow jobs.
This helps protect the Google-generated keys used to encrypt and decrypt your data.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_dataflow_job
* *Arguments:* kms_key_name


[source,go]
----
resource "google_dataflow_job" "pass" {
  name              = "dataflow-job"
  template_gcs_path = "gs://my-bucket/templates/template_file"
  temp_gcs_location = "gs://my-bucket/tmp_dir"
  parameters = {
    foo = "bar"
    baz = "qux"
  }
  kms_key_name = "SecretSquirrel"
}
----



---

## GCP data fusion instances are not private

**Prisma Cloud Policy ID:** dad1746b-73ac-45c8-bf9f-17531937dbd1

**Checkov ID:** CKV_GCP_87

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

GCP Data fusion is a fully managed, cloud-native data integration service that helps users build and manage ETL (extract, transform, and load) pipelines.
It is designed to simplify and accelerate the process of building and maintaining data pipelines, allowing users to create data pipelines that can ingest data from a variety of sources, transform and cleanse the data, and then load the data into a destination of their choice.
A Data Fusion instance is a logical container that is used to host and run data pipelines.
It is created within a Google Cloud project, and users can create multiple instances within a single project.
Each instance has its own resources and configuration settings, allowing users to tailor the instance to their specific needs.
We recommend you remove the public IPs for your Data Fusion instance.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_data_fusion_instance" "pass" {
  provider = google-beta
  name = "my-instance"
  description = "My Data Fusion instance"
  region = "us-central1"
  type = "BASIC"
  enable_stackdriver_logging = true
  enable_stackdriver_monitoring = true
  labels = {
    example_key = "example_value"
  }
  private_instance = true
  network_config {
    network = "default"
    ip_allocation = "10.89.48.0/22"
  }
  version = "6.3.0"
  dataproc_service_account = data.google_app_engine_default_service_account.default.email
}
----



---

## GCP DataFusion does not have stack driver logging enabled

**Prisma Cloud Policy ID:** 619ea932-56a1-499f-8e54-be6f7aa2e96e

**Checkov ID:** CKV_GCP_104

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description



### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_data_fusion_instance" "pass" {
  project                       = "examplea"
  provider                      = google-beta
  name                          = "my-instance"
  description                   = "My Data Fusion instance"
  region                        = "us-central1"
  type                          = "BASIC"
   enable_stackdriver_logging    = true
   enable_stackdriver_monitoring = true
  labels = {
    example_key = "example_value"
  }
  //private_instance = false
  network_config {
    network       = "default"
    ip_allocation = "10.89.48.0/22"
  }
  version                  = "6.3.0"
  dataproc_service_account = data.google_app_engine_default_service_account.default.email
}
----



---

## GCP DataFusion does not have stack driver monitoring enabled

**Prisma Cloud Policy ID:** d207319b-a2d3-4896-8cdd-a7d4efbb7c1d

**Checkov ID:** CKV_GCP_105

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description



### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_data_fusion_instance" "pass" {
  project                       = "examplea"
  provider                      = google-beta
  name                          = "my-instance"
  description                   = "My Data Fusion instance"
  region                        = "us-central1"
  type                          = "BASIC"
   enable_stackdriver_logging    = true
   enable_stackdriver_monitoring = true
  labels = {
    example_key = "example_value"
  }
  //private_instance = false
  network_config {
    network       = "default"
    ip_allocation = "10.89.48.0/22"
  }
  version                  = "6.3.0"
  dataproc_service_account = data.google_app_engine_default_service_account.default.email
}
----



---

## GCP Dataproc Clusters have public IPs

**Prisma Cloud Policy ID:** 541aafce-57c0-445f-9945-abd9fec2d5c4

**Checkov ID:** CKV_GCP_103

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform

### Description



### Fix - Runtime


* GCP Console* 


It is not currently possible to edit a running * Dataproc cluster* to remove it's public IPs.
To create a * Dataproc cluster* with only private IPs:

. Log in to the GCP Console.

. Navigate to https://urldefense.com/v3/%5F%5Fhttps://console.cloud.google.com/dataproc/clustersAdd%5F%5F;!!Mt_FR42WkD9csi9Y!PObL5n10Gkw-7w659OQCGsznK2hEIiTF4FRanyTSwxjHt_5T7NWzzLsaA9BnNO6HvFz-$[Dataproc].

. Select _Customize Cluster_ to view * Network Configuration* settings.

. Locate the _Internal IP Only_ section and select the checkbox next to * Configure all instances to have only internal IP addresses*


* CLI Command* 


It is not currently possible to edit a running * Dataproc cluster* to remove it's public IPs.
To create a * Dataproc cluster* with only private IPs you need to specify the `--no-address` flag.
As an example:


[source,shell]
----
{
 "gcloud beta dataproc clusters create my_cluster  \\
  --region=us-central1  \\
  --no-address",
}
----

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_dataproc_cluster
* *Field:* internal_ip_only


[source,go]
----
resource "google_dataproc_cluster" "accelerated_cluster" {
  name   = "my-cluster-with-gpu"
  region = "us-central1"

  cluster_config {
    gce_cluster_config {
      zone = "us-central1-a"
-     internal_ip_only = false
+     internal_ip_only = true
    }

    master_config {
      accelerators {
        accelerator_type  = "nvidia-tesla-k80"
        accelerator_count = "1"
      }
    }
  }
}
----


---

## GCP Dataproc Cluster not configured with Customer-Managed Encryption Key (CMEK)

**Prisma Cloud Policy ID:** 398aa1d3-0edd-4cf3-b2c3-b861a27be225

**Checkov ID:** CKV_GCP_91

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Customer-Supplied Encryption Keys (CSEK) are a feature in Google Cloud Storage and Google Compute Engine.
Google Compute Engine encrypts all data at rest by default.
Compute Engine handles and manages this encryption automatically, with no additional action required.
When you provide your own encryption keys Compute Engine uses your key to protect the Google-generated keys used to encrypt and decrypt your data.
Only users that provide the correct key can use resources protected by a customer-supplied encryption key.
Google does not store your keys on its servers and cannot access your protected data unless you provide the key.
If you forget or lose your key Google is unable to recover the key or to recover any data encrypted with that key.
To control and manage this encryption yourself, you must provide your own encryption keys.
We recommend you supply your own encryption keys for Google to use, at a minimum to encrypt business critical Dataproc cluster.
This helps protect the Google-generated keys used to encrypt and decrypt your data.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_dataproc_cluster
* *Arguments:* cluster_config.encryption_config.kms_key_name


[source,go]
----
resource "google_dataproc_cluster" "pass" {
  name   = "simplecluster"
  region = "us-central1"
  cluster_config {
     encryption_config{
       kms_key_name="SecretSquirrel"
     }
  }
}
----



---

## GCP Dataproc clusters are anonymously or publicly accessible

**Prisma Cloud Policy ID:** a2137a15-0625-4e4c-b6c3-29062acad177

**Checkov ID:** CKV_GCP_98

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform

### Description



### Fix - Runtime


* GCP Console* 


To remove anonymous or public access for Dataproc clusters:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/dataproc/clusters [Clusters].

. Select the target * Dataproc cluster*.

. Expand the _Info Panel_ by selecting * Show Info Panel*.

. To remove a specific role assignment, select * allUsers* or * allAuthenticatedUsers*, and then click * Remove member*.


* CLI Command* 


To remove access for * allUsers* and * allAuthenticatedUsers*, you need to first get the Dataproc cluster's existing IAM policy.
To retrieve the existing policy and copy it to a local file:


[source,shell]
----
{
 "gcloud dataproc clusters get-iam-policy CLUSTER-ID  \\
  --format json > policy.json",
}
----

Replace * CLUSTER-ID* with your Dataproc cluster ID.
Next, locate and remove the IAM bindings with either * allUsers* or * allAuthenticatedUsers* depending on your Checkov error.
After modifying the `policy.json` file, update the Dataproc cluster with the following command:


[source,shell]
----
{
 "gcloud dataproc clusters set-iam-policy CLUSTER-ID policy.json",
       
}
----
Replace * CLUSTER-ID* with your Dataproc cluster ID.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_dataproc_cluster_iam_member
* *Field:* member
* *Resource:* google_dataproc_cluster_iam_binding
* *Field:* members


[source,go]
----
//Option 1
resource "google_dataproc_cluster_iam_member" "editor" {
  cluster = "your-dataproc-cluster"
  role    = "roles/editor"
-  member        = "allUsers"
-  member        = "allAuthenticatedUsers"
}

//Option 2
resource "google_dataproc_cluster_iam_binding" "editor" {
  cluster = "your-dataproc-cluster"
  role    = "roles/editor"
  members = [
-    "allUsers",
-    "allAuthenticatedUsers"
  ]
}
----


---

## GCP Firewall rule allows all traffic on MySQL DB port (3306)

**Prisma Cloud Policy ID:** 1171a9b9-9648-405a-8e03-83e5025e81d3

**Checkov ID:** CKV_GCP_88

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Firewall rules setup fine grained allow/deny traffic policies to and from a virtual machine (VM).
Enabled rules are always enforced and help protect instances from unwanted traffic.
Firewall rules are defined at the network level, and only apply to the network where they are created.
While firewall rules are defined at the network level, connections are allowed or denied on a per-instance basis.
Additionally, it is possible to create firewall rules that allow ingress traffic from any source on the  internet.
This firewall rule may be useful for troubleshooting but can inadvertently allow malicious or unwanted access to your instances.
One such insecure firewall rule is for MySQL databases running on port TCP 3306.
We recommend you restrict or remove the the `0.0.0.0/0` MySQL firewall rule when you no longer need it.

////

### Fix - Runtime


* GCP Console* 


To remove your `0.0.0.0/0` MySQL firewall rule:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/networking/firewalls/list [Firewall].

. In the * Firewall rules in this project* section, use the * Filter* option and search for `Filter:0.0.0.0/0`.
+
This filter returns all public firewall rules.

. Select your public MySQL (TCP port 3306) firewall rule and then select * DELETE*.


* CLI Command* 


To delete your public MySQL firewall rule execute the following command:

[,sh]
----
gcloud compute firewall-rules delete FIREWALL-NAME
----

Replace * FIREWALL-NAME* with your target MySQL firewall rule name.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_compute_firewall
* *Field:* source_ranges


[source,go]
----
resource "google_compute_firewall" "mysql-example" {
  name    = "mysql-example"
  network = google_compute_network.default.name
  allow {
    protocol = "tcp"
    ports    = ["3306"]
  }
-  source_ranges = ["0.0.0.0/0"]
}
----


---

## GCP GCR Container Vulnerability Scanning is disabled

**Prisma Cloud Policy ID:** 0367679b-7384-4d67-9673-22e6ba99719e

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies GCP accounts where GCR Container Vulnerability Scanning is not enabled.
GCR Container Analysis and other third party products allow images stored in GCR to be scanned for known vulnerabilities.
Vulnerabilities in software packages can be exploited by hackers or malicious users to obtain unauthorized access to local cloud resources.
It is recommended to enable vulnerability scanning for images stored in Google Container Registry.

### Fix - Buildtime


*Terraform* 




[source,go]
----
{
 "resource "google_project_services" "pass_1" {
  project = "your-project-id"
  services   = ["iam.googleapis.com", "cloudresourcemanager.googleapis.com", "containerscanning.googleapis.com"]
}

",
}
----



---

## GCP Google compute firewall ingress allow FTP port (20) access

**Prisma Cloud Policy ID:** f7eab932-e3bb-47aa-82d1-104f22fe1581

**Checkov ID:** CKV_GCP_77

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is a best practice to ensure that your firewall ingress rules do not allow unrestricted access to FTP port 20, as it can increase the risk of unauthorized access or attacks on your network.
FTP (File Transfer Protocol) is a widely used protocol for transferring files between computers, but it can also be a potential security risk if not properly configured.
By restricting access to only specific IP addresses or ranges that you trust, you can help secure your network from potential threats.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_compute_firewall" "restricted" {
  name    = "example"
  network = "google_compute_network.vpc.name"

  allow {
    protocol = "tcp"
    ports    = ["20"]
  }

  source_ranges = ["172.1.2.3/32"]
  target_tags   = ["ftp"]
}
----



---

## GCP Firewall with Inbound rule overly permissive to All Traffic

**Prisma Cloud Policy ID:** ff6a9cca-8bc5-4a72-9235-ec7b65c547d5

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies GCP Firewall rules which allows inbound traffic on all protocols from public internet.
Doing so, may allow a bad actor to brute force their way into the system and potentially get access to the entire network.

### Fix - Buildtime


*Terraform* 




[source,go]
----
# pass
resource "google_compute_firewall" "compute-firewall-ok-1" {
  name    = "compute-firewall-ok-1"
  network = google_compute_network.example.name

  deny {
    protocol = "all"
  }
  source_ranges = ["0.0.0.0/0"]
  disabled = false
}
----



---

## GCP Firewall rule allows all traffic on FTP port (21)

**Prisma Cloud Policy ID:** fab6a8ee-dc82-49f0-8c2c-a2a5c7666539

**Checkov ID:** CKV_GCP_75

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

=

### Fix - Buildtime


*Terraform* 




[source,go]
----
# pass

resource "google_compute_firewall" "restricted" {
  name    = "example"
  network = "google_compute_network.vpc.name"

  allow {
    protocol = "tcp"
    ports    = ["21"]
  }

  source_ranges = ["172.1.2.3/32"]
  target_tags   = ["ftp"]
}
----



---

## GCP Firewall rule allows all traffic on HTTP port (80)

**Prisma Cloud Policy ID:** 9f6d22f9-873a-4a71-91a8-41a82e4c9314

**Checkov ID:** CKV_GCP_106

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

You should also consider restricting access to HTTP port 80 to only the IP addresses or ranges that need it.
This can help reduce the risk of your network being accessed by unauthorized users or devices, and can also help reduce the risk of attacks such as denial of service (DoS) or distributed denial of service (DDoS) attacks.

### Fix - Buildtime


*Terraform* 




[source,go]
----
{
 "
resource "google_compute_firewall" "restricted" {
  name    = "example"
  network = "google_compute_network.vpc.name"

  allow {
    protocol = "tcp"
    ports    = ["80"]
  }


  source_ranges = ["172.1.2.3/32"]
  target_tags   = ["ssh"]
}

",
}
----



---

## GCP KMS keys are not protected from deletion

**Prisma Cloud Policy ID:** db3149cb-de18-4818-b917-ead102d871b4

**Checkov ID:** CKV_GCP_82

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Protecting your Google Cloud Platform (GCP) KMS keys from deletion can help ensure the security and integrity of your keys.
KMS keys are used to encrypt and decrypt data, and deleting them can cause data loss and disrupt the operation of your systems.
By protecting your KMS keys from deletion, you can help prevent accidental or unauthorized deletion of your keys.
This can help ensure that your keys are always available when needed, and can help protect your data from potential security threats such as data breaches or unauthorized access.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_kms_crypto_key" "pass" {
  name            = "crypto-key-example"
  key_ring        = google_kms_key_ring.keyring.id
  rotation_period = "15552000s"

  lifecycle {
    prevent_destroy = true
  }
}
----


---

## GCP Memorystore for Redis has AUTH disabled

**Prisma Cloud Policy ID:** b485b8a5-1a76-42d3-ba14-aa51e9bc5700

**Checkov ID:** CKV_GCP_95

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

https://cloud.google.com/memorystore/docs/redis/auth-overview[AUTH] is an optional security feature on Memorystore for Redis that requires incoming connections to authenticate with an AUTH string.
Every AUTH string is a Universally Unique Identifier (UUID), and each Redis instance with AUTH enabled has a unique AUTH string.
When you enable the AUTH feature on your Memorystore instance, incoming client connections must authenticate in order to connect.
Once a client authenticates with an AUTH string, it remains authenticated for the lifetime of that connection, even if you change the AUTH string.
We recommend that you enble AUTH on your Memorystore for Redis database to protect against unwanted or non-approved connections.

////

### Fix - Runtime


* GCP Console* 


To enable * AUTH* on your Memorystore for Redis database:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/memorystore/redis/instances [Memorystore for Redis].

. View your instance's _Instance details_ page by clicking on your * Instance ID*.

. Select the * EDIT* button.

. Scroll to the _Security section_ and select the checkbox for * Enable AUTH*.


* CLI Command* 


To enable * AUTH* on your Memorystore for Redis instance execute the following command:


[source,shell]
----
{
 "gcloud beta redis instances update INSTANCE-ID \\
  --enable-auth \\
  --region=REGION",
      "name": "supported_resources"
}
----

Replace * INSTANCE-ID* with your Memorystore for Redis instance ID.
Replace * REGION* with the region where your Memorystore for Redis database lives.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_redis_instance
* *Field:* auth_enabled


[source,go]
----
{
 "resource "google_redis_instance" "cache" {
  name           = "memory-cache"
  display_name   = "memory cache db"
  tier           = "STANDARD_HA"
  memory_size_gb = 1

- auth_enabled = false
+ auth_enabled = true",
 
}
----


---

## GCP Memorystore for Redis does not use intransit encryption

**Prisma Cloud Policy ID:** 31eb817a-15ca-4bfa-a92b-0afa481eb4de

**Checkov ID:** CKV_GCP_97

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies the GCP Memorystore for Redis that are configured with disabled in-transit data encryption.
It is recommended that these resources will be configured with in-transit data encryption to minimize risk for sensitive data being leaked.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_redis_instance" "pass" {
  provider       = google-beta
  name           = "mrr-memory-cache"
  tier           = "STANDARD_HA"
  memory_size_gb = 5

  location_id             = "us-central1-a"
  alternative_location_id = "us-central1-f"

  authorized_network = data.google_compute_network.redis-network.id

  redis_version      = "REDIS_6_X"
  display_name       = "Terraform Test Instance"
  reserved_ip_range  = "192.168.0.0/28"
  replica_count      = 5
  read_replicas_mode = "READ_REPLICAS_ENABLED"
  # auth_enabled=true
  labels = {
    my_key    = "my_val"
    other_key = "other_val"
  }
  transit_encryption_mode = "SERVER_AUTHENTICATION"
}
----



---

## GCP VPC Network subnets have Private Google access for IPv6 disabled

**Prisma Cloud Policy ID:** 34dc99b5-8f72-4ce4-a1d9-f4434ddbee6e

**Checkov ID:** CKV_GCP_76

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Enabling Private Google Access for IPv6 can help improve the security of your Google Cloud Platform (GCP) resources by allowing them to access Google APIs and services over IPv6 networks, rather than over the public internet.
This can help reduce the risk of your traffic being intercepted or tampered with, as it is routed through Google's private network.

Additionally, Private Google Access can help improve the performance and reliability of your GCP resources by reducing network latency and eliminating the need to route traffic through third-party networks.

### Fix - Buildtime


*Terraform* 

The inspected key is `private_ipv6_google_access``, and the acceptable values for this policy to pass are:

* ENABLE_OUTBOUND_VM_ACCESS_TO_GOOGLE
* ENABLE_BIDIRECTIONAL_ACCESS_TO_GOOGLE


[source,go]
----
resource "google_compute_subnetwork" "pass_bidi" {
  name             = "log-test-subnetwork"
  ip_cidr_range    = "10.2.0.0/16"
  stack_type       = "IPV4_IPV6"
  ipv6_access_type = "EXTERNAL"
  region           = "us-central1"
  network          = google_compute_network.custom-test.id
  # purpose="INTERNAL_HTTPS_LOAD_BALANCER" if set ignored
  # log_config {
  #   metadata="EXCLUDE_ALL_METADATA"
  # }
  private_ip_google_access   = true
+ private_ipv6_google_access = "ENABLE_BIDIRECTIONAL_ACCESS_TO_GOOGLE"
}
----



---

## GCP Pub/Sub Topics are anonymously or publicly accessible

**Prisma Cloud Policy ID:** 8a6f206c-9d55-4acc-bc84-c07fd4689404

**Checkov ID:** CKV_GCP_99

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

Pub/Sub is commonly used for asynchronous communication for applications in GCP.
Messages are published to a *Pub/Sub Topic* and the ability to publish a message is controlled via IAM policies.
It is possible to make *Pub/Sub Topics* publicly or anonymously accessible.
Public notification topics can expose sensitive data and are a target for data exfiltration.
We recommend you ensure that neither anonymous or public access to *Pub/Sub Topics* is allowed.

////

### Fix - Runtime


* GCP Console* 


To remove anonymous or public access to your Pub/Sub Topic:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/cloudpubsub/topic/list [Topics].

. Select the _Pub/Sub Topic checkbox_ next to your * Topic ID*.

. Select the * INFO PANEL* tab to view the topic's permissions.

. To remove a specific role assignment, select * allUsers* or * allAuthenticatedUsers*, and then click * Delete*.


* CLI Command* 


To remove access to * allUsers* and * allAuthenticatedUsers*, you need to first get the * Pub/Sub Topic's* existing IAM policy.
To retrieve the existing policy and copy it to a local file:


[source,shell]
----
{
 "gcloud pubsub topics get-iam-policy \\
   projects/PROJECT/topics/TOPIC \\
   --format json > topic_policy.json",
}
----

Replace * PROJECT* with the project ID where your Pub/Sub Topic is located.
Replace * TOPIC* with the Pub/Sub Topic ID.
Next, locate and remove the IAM bindings with either * allUsers* or * allAuthenticatedUsers* depending on your Checkov error.
After modifying the `topic_policy.json` file, update Pub/Sub Topic with the following command:


[source,shell]
----
{
 "gcloud pubsub topics set-iam-policy  \\
   projects/PROJECT/topics/TOPIC  \\
   topic_policy.json",
       
}
----
Replace * PROJECT* with the project ID where your Pub/Sub Topic is located.
Replace * TOPIC* with the Pub/Sub Topic ID.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_pubsub_topic_iam_binding
* *Field:* members
* *Resource:* google_pubsub_topic_iam_member
* *Field:* member


[source,go]
----
resource "google_pubsub_topic_iam_binding" "public_binding" {
  topic = google_pubsub_topic.example.name
  role = "roles/pubsub.publisher"

  members = [
-    "allUsers",
-    "allAuthenticatedUsers",
  ]
}
----


[source,go]
----
resource "google_pubsub_topic_iam_member" "public_member" {
  topic = google_pubsub_topic.example.name
  role = "roles/pubsub.publisher"

-  member = "allUsers"
-  member = "allAuthenticatedUsers"
}
----


---

## GCP Pub/Sub Topics are not encrypted with Customer Supplied Encryption Keys (CSEK)

**Prisma Cloud Policy ID:** d14ed174-3ef7-4b69-b88e-545316a0c16e

**Checkov ID:** CKV_GCP_83

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Customer-Supplied Encryption Keys (CSEK) are a feature in Google Cloud Storage and Google Compute Engine.
Google Compute Engine encrypts all data at rest by default.
Compute Engine handles and manages this encryption automatically, with no additional action required.
When you provide your own encryption keys Compute Engine uses your key to protect the Google-generated keys used to encrypt and decrypt your data.
Only users that provide the correct key can use resources protected by a customer-supplied encryption key.
Google does not store your keys on its servers and cannot access your protected data unless you provide the key.
If you forget or lose your key Google is unable to recover the key or to recover any data encrypted with that key.
To control and manage this encryption yourself, you must provide your own encryption keys.
We recommend you supply your own encryption keys for Google to use, at a minimum to encrypt business critical Pub/Sub Topics.
This helps protect the Google-generated keys used to encrypt and decrypt your data.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_pubsub_topic
* *Arguments:* kms_key_name


[source,go]
----
resource "google_pubsub_topic" "pass" {
  name         = "example-topic"
  kms_key_name = google_kms_crypto_key.crypto_key.id
}
----



---

## GCP resources that support labels do not have labels

**Prisma Cloud Policy ID:** 5969c32e-6e8f-48ff-bc9e-3a60d5ddafe6

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Many different types of GCP resources support labels.
Labels allow you to add metadata to a resource to help identify ownership, perform cost / billing analysis, and to enrich a resource with other valuable information, such as descriptions and environment names.
While there are many ways that labels can be used, we recommend you follow a labeling practice.
View Google's recommended labeling best practices https://cloud.google.com/compute/docs/labeling-resources[here].


[source,text]
----
{
 "google_active_directory_domain
google_bigquery_dataset
google_bigquery_job
google_bigquery_table
google_bigtable_instance
google_cloud_identity_group
google_cloudfunctions_function
google_composer_environment
google_compute_disk
google_compute_image
google_compute_instance
google_compute_instance_from_template
google_compute_instance_template
google_compute_region_disk
google_compute_snapshot
google_dataflow_job
google_dataproc_cluster
google_dataproc_job
google_dns_managed_zone
google_eventarc_trigger
google_filestore_instance
google_game_services_game_server_cluster
google_game_services_game_server_config
google_game_services_game_server_deployment
google_game_services_realm
google_healthcare_consent_store
google_healthcare_dicom_store
google_healthcare_fhir_store
google_healthcare_hl7_v2_store
google_kms_crypto_key
google_ml_engine_model
google_monitoring_notification_channel
google_network_management_connectivity_test
google_notebooks_instance
google_project
google_pubsub_subscription
google_pubsub_topic
google_redis_instance
google_secret_manager_secret
google_spanner_instance
google_storage_bucket
google_tpu_node
google_workflows_workflow'",
      "name": "supported_resources"
}
----

### Fix - Buildtime


*Terraform* 


The example below shows how to label a security group in Terraform.
The syntax is generally the same for any label-enabled resource type.


[source,go]
----
{
 "resource "google_storage_bucket" "auto-expire" {
  name          = "auto-expiring-bucket"
  location      = "US"
  force_destroy = true

+  label {
+    type = prod
  }

  
  lifecycle_rule {
    condition {
      age = 3
    }

    action {
      type = "Delete"
    }

  }
}

",
 
}
----


---

## GCP Spanner Database is not encrypted with Customer Supplied Encryption Keys (CSEKs)

**Prisma Cloud Policy ID:** 8f4dcb9b-5a0c-43ad-b323-1de833542647

**Checkov ID:** CKV_GCP_93

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Customer-Supplied Encryption Keys (CSEK) are a feature in Google Cloud Storage and Google Compute Engine.
Google Compute Engine encrypts all data at rest by default.
Compute Engine handles and manages this encryption automatically, with no additional action required.
When you provide your own encryption keys Compute Engine uses your key to protect the Google-generated keys used to encrypt and decrypt your data.
Only users that provide the correct key can use resources protected by a customer-supplied encryption key.
Google does not store your keys on its servers and cannot access your protected data unless you provide the key.
If you forget or lose your key Google is unable to recover the key or to recover any data encrypted with that key.
To control and manage this encryption yourself, you must provide your own encryption keys.
We recommend you supply your own encryption keys for Google to use, at a minimum to encrypt business critical Spanner Database.
This helps protect the Google-generated keys used to encrypt and decrypt your data.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_spanner_database
* *Arguments:*  encryption_config.kms_key_name


[source,go]
----
resource "google_spanner_database" "pass" {
  instance = google_spanner_instance.example.name
  name     = "my-database"
  ddl = [
    "CREATE TABLE t1 (t1 INT64 NOT NULL,) PRIMARY KEY(t1)",
    "CREATE TABLE t2 (t2 INT64 NOT NULL,) PRIMARY KEY(t2)",
  ]
  deletion_protection = false
     encryption_config {
       kms_key_name= google_kms_crypto_key.example.name
     }
}
----



---

## GCP SQL database does not use the latest Major version

**Prisma Cloud Policy ID:** f13dff47-149d-4a80-b8ab-8cdb6d9aee7b

**Checkov ID:** CKV_GCP_79

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Using the latest major version for your Google Cloud Platform (GCP) SQL database can help improve the security and reliability of your database.
Newer versions of software often include security updates and bug fixes that can help protect your database from potential threats and improve its performance.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_sql_database_instance" "pass" {
  provider = google-beta

  name             = "private-instance-${random_id.db_name_suffix.hex}"
  region           = "us-central1"
  database_version = "MYSQL_8_0"

  depends_on = [google_service_networking_connection.private_vpc_connection]

  settings {
    tier = "db-f1-micro"
    ip_configuration {
      ipv4_enabled    = false
      private_network = google_compute_network.private_network.id
    }
  }
}
----



---

## GCP VPC Network subnets have Private Google access disabled

**Prisma Cloud Policy ID:** ec842076-78f1-4c9c-86dc-e1c0e00f6150

**Checkov ID:** CKV_GCP_74

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform

### Description

Enabling private IP Google access for your Google Cloud Platform (GCP) subnet can help improve the security and performance of your network.
Private IP Google access allows resources in your subnet to access Google APIs and services over a private IP connection, rather than a public connection.

### Fix - Buildtime


*Terraform* 


[source,go]
----
resource "google_compute_subnetwork" "pass" {
  name          = "example"
  ip_cidr_range = "10.0.0.0/16"
  network       = "google_compute_network.vpc.self_link"

  log_config {
    aggregation_interval = "INTERVAL_10_MIN"
    flow_sampling        = 0.5
    metadata             = "INCLUDE_ALL_METADATA"
  }
+ private_ip_google_access = true
}
----



---

## GCP Vertex AI datasets do not use a Customer Manager Key (CMK)

**Prisma Cloud Policy ID:** 891139f5-760f-4ed7-8718-278fe9b90798

**Checkov ID:** CKV_GCP_92

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Vertex AI datasets which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your Vertex AI datasets data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_vertex_ai_dataset
* *Arguments:*  region.encryption_spec.kms_key_name


[source,go]
----
resource "google_vertex_ai_dataset" "pass" {
  display_name        = "terraform"
  metadata_schema_uri = "gs://google-cloud-aiplatform/schema/dataset/metadata/image_1.0.0.yaml"
  region              = "us-central1"
     encryption_spec {
       kms_key_name=google_kms_crypto_key.example.name
     }

}
----



---

## GCP Vertex AI Metadata Store does not use a Customer Manager Key (CMK)

**Prisma Cloud Policy ID:** c50376d2-9539-4696-b018-2a12cbf3bb34

**Checkov ID:** CKV_GCP_96

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Vertex AI Metadata Stores which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer-managed KMS Keys to encrypt your Vertex AI Metadata Store data.
It gives you full control over the encrypted data.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_vertex_ai_metadata_store
* *Arguments:* region.encryption_spec.kms_key_name


[source,go]
----
resource "google_vertex_ai_metadata_store" "pass" {
  name        = "test-store"
  description = "Store to test the terraform module"
  region      = "us-central1"
     encryption_spec {
         kms_key_name=google_kms_crypto_key.example.name
     }
}
----



---

## GCP Vertex AI instances are not private

**Prisma Cloud Policy ID:** 60313d7a-ff41-40ed-8bf0-74087cc0be9e

**Checkov ID:** CKV_GCP_89

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform

### Description

*Vertex AI Workbench* is a data science service offered by GCP that leverages https://jupyterlab.readthedocs.io/en/stable/getting_started/overview.html[JupyterLab] to explore and access data.
Workbenches have public IPs assigned by default which can increase your attack surface and expose sensitive data.
We recommend you only assign private IPs to Vertex AI Workbenches.

////

### Fix - Runtime


* GCP Console* 


It's not currently possible to edit a * Vertex AI workbench* network setting to remove or add a public IP.
To create a * Vertex AI Workbench* with a private IP:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/vertex-ai/workbench/create-instance [Vertex AI Workbench].

. Scroll down to the _Networking_ section and expand.

. Locate the _External IP_ dropdown and select * None*.


* CLI Command* 


It's not currently possible to edit a * Vertex AI workbench* network settings to remove or add a public IP.
To create a private * Vertex AI Workbench* you'll need to specify the `--no-public-ip` command.
For example:


[source,shell]
----
{
 "# To create an instance from a VmImage name
gcloud beta notebooks instances create example-instance  \\
  --vm-image-project=deeplearning-platform-release  \\
  --vm-image-name=tf2-2-1-cu101-notebooks-20200110  \\
  --machine-type=n1-standard-4  \\
  --location=us-central1-b  \\
  --no-public-ip",
}
----

////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_notebooks_instance
* *Field:* no_public_ip


[source,go]
----
resource "google_notebooks_instance" "public_instance" {
  name = "my-notebook"
  location = "us-west1-a"
  machine_type = "e2-medium"
  vm_image {
    project      = "deeplearning-platform-release"
    image_family = "tf-latest-cpu"

- no_public_ip = false
+ no_public_ip = true
  }
}
----


---

## GCP Kubernetes Engine Cluster Nodes have default Service account for Project access

**Prisma Cloud Policy ID:** d4a28b1f-9a9b-4a40-874d-9da7f9d4e8a6

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Create and use minimally privileged Service accounts to run GKE cluster nodes instead of using the Compute Engine default Service account.
Unnecessary permissions could be abused in the case of a node compromise.
A GCP service account (as distinct from a Kubernetes ServiceAccount) is an identity that an instance or an application can use to run GCP API requests on your behalf.
This identity is used to identify virtual machine instances to other Google Cloud Platform services.
By default, Kubernetes Engine nodes use the Compute Engine default service account.
This account has broad access by default, as defined by access scopes, making it useful to a wide variety of applications on the VM, but it has more permissions than are required to run your Kubernetes Engine cluster.
You should create and use a minimally privileged service account to run your Kubernetes Engine cluster instead of using the Compute Engine default service account, and create separate service accounts for each Kubernetes Workload (See Recommendation 6.2.2).
Kubernetes Engine requires, at a minimum, the node service account to have the monitoring.viewer, monitoring.metricWriter, and logging.logWriter roles.
Additional roles may need to be added for the nodes to pull images from GCR.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_container_node_pool / google_container_cluster
* *Arguments:* google_project_default_service_accounts


[source,go]
----
{
 "resource "google_project_default_service_accounts" "not_ok" {
  project = "my-project-id"
  action = "DELETE"
  id="1234"
}


resource "google_container_node_pool" "primary_A_not_ok" {
  name       = "my-node-pool"
  ...

  -   service_account = google_project_default_service_accounts.not_ok.id
    oauth_scopes    = [
      "https://www.googleapis.com/auth/cloud-platform"
    ]
  }

}

resource "google_container_cluster" "primary_B_not_ok" {
  
  ...
  node_config {
-   service_account = google_project_default_service_accounts.not_ok.id
    oauth_scopes = [
      "https://www.googleapis.com/auth/cloud-platform"
    ]
  }

}

",
}
----



---

## GCP Container Registry repositories are anonymously or publicly accessible

**Prisma Cloud Policy ID:** 027a2049-cb36-4d7a-aea7-2a8e6e84aeae

**Checkov ID:** 

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform

### Description



### Fix - Runtime


* GCP Console* 


To remove anonymous or public access to your GCR repositories:

. Log in to the GCP Console at https://console.cloud.google.com.

. Navigate to https://console.cloud.google.com/gcr/settings [GCR Settings].

. Under _Public access_ locate the repositories that say * PUBLIC* under the _Visibility_ column.

. Select the dropdown and switch to * PRIVATE*.


* CLI Command* 


To remove anonymous or public access to your GCR repositories use the `gsutil` command:


[source,shell]
----
{
 "gsutil iam ch -d PRINCIPAL gs://BUCKET-NAME
",
}
----
Replace * PRINCIPAL* with either _allUsers_ or _allAuthenticatedUsers_ depending on your Checkov alert.
Replace * BUCKET-NAME* with the GCS bucket where your images are stored.
The * BUCKET-NAME* can be determined by executing `gsutil ls` and your Container Registry bucket URL will be listed as `gs://artifacts.PROJECT-ID.appspot.com` or `gs://STORAGE-REGION.artifacts.PROJECT-ID.appspot.com`.
* PROJECT-ID* and * STORAGE-REGION* will be replaced with your GCP project ID or the region where your GCR repository is configured.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* google_storage_bucket_iam_binding
* *Field:* members
* *Resource:* google_storage_bucket_iam_member
* *Field:* member
Google Container Registry (GCR) does not have IAM-specific resources in Terraform.
Instead, GCR IAM is handled via GCS IAM resources as seen in the below examples.


[source,go]
----
resource "google_storage_bucket_iam_binding" "gcr_public_binding" {
  bucket = google_storage_bucket.default.name
  role = "roles/storage.viewer"

  members = [
-    "allUsers",
-    "allAuthenticatedUsers",
  ]
}
----


[source,go]
----
resource "google_artifact_registry_repository_iam_member" "public_member" {
  provider = google-beta
  location = google_artifact_registry_repository.my-repo.location
  repository = google_artifact_registry_repository.my-repo.name
  role = "roles/artifactregistry.writer"

-  member = "allUsers"
-  member = "allAuthenticatedUsers"
}
----


[source,go]
----
resource "google_storage_bucket_iam_member" "gcr_public_member" {
  bucket = google_storage_bucket.default.name
  role = "roles/storage.viewer"

-  member = "allUsers"
-  member = "allAuthenticatedUsers"
}
----


---

## GCP Kubernetes cluster shielded GKE node with integrity monitoring disabled

**Prisma Cloud Policy ID:** d64da692-874d-48fd-9acf-391473ae94c9

**Checkov ID:** CKV_GCP_72

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enable Integrity Monitoring for Shielded GKE Nodes to be notified of inconsistencies during the node boot sequence.
Integrity Monitoring provides active alerting for Shielded GKE nodes which allows administrators to respond to integrity failures and prevent compromised nodes from being deployed into the cluster.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_container_cluster / google_container_node_pool
* *Arguments:* node_config.shielded_instance_config.enable_integrity_monitoring


[source,go]
----
resource "google_container_cluster" "fail" {
  name               = var.name
  location           = var.location
  initial_node_count = 1
  project            = data.google_project.project.name

  node_config {

    shielded_instance_config {
-     enable_integrity_monitoring = false
    }
  }
----



---

## GCP Kubernetes Engine Clusters have legacy compute engine metadata endpoints enabled

**Prisma Cloud Policy ID:** 3c2b1b56-a6d4-41c1-b306-4edc2c840c19

**Checkov ID:** CKV_GCP_67

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Disable the legacy GCE instance metadata APIs for GKE nodes.
Under some circumstances, these can be used from within a pod to extract the node's credentials.
The legacy GCE metadata endpoint allows simple HTTP requests to be made returning sensitive information.
To prevent the enumeration of metadata endpoints and data exfiltration, the legacy metadata endpoint must be disabled.
Without requiring a custom HTTP header when accessing the legacy GCE metadata endpoint, a flaw in an application that allows an attacker to trick the code into retrieving the contents of an attacker-specified web URL could provide a simple method for enumeration and potential credential exfiltration.
By requiring a custom HTTP header, the attacker needs to exploit an application flaw that allows them to control the URL and also add custom headers in order to carry out this attack successfully.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_container_cluster
* *Arguments:* min_master_version


[source,go]
----
resource "google_container_cluster" "example" {
  name               = var.name
  location           = var.location
  initial_node_count = 1
  project            = data.google_project.project.name

+ min_master_version = 1.12 // (or higher)
}
----



---

## GCP project is configured with legacy network

**Prisma Cloud Policy ID:** fa5df1d7-40d6-4629-a1a8-a7a6758d4a55

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

In order to prevent use of legacy networks, a project should not have a legacy network configured.
Legacy networks have a single network IPv4 prefix range and a single gateway IP address for the whole network.
The network is global in scope and spans all cloud regions.
Subnetworks cannot be created in a legacy network and are unable to switch from legacy to auto or custom subnet networks.
Legacy networks can have an impact for high network traffic projects and are subject to a single point of contention or failure.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_project
* *Arguments:* google_compute_network


[source,go]
----
resource "google_project" "bad_project" {
  name       = "My Project"
  project_id = "bad"
  org_id     = "1234567"
}

resource "google_compute_network" "vpc_network_bad" {
  name = "vpc-legacy"
- auto_create_subnetworks = true
  project = google_project.bad_project.id
}
----



---

## GCP Kubernetes cluster shielded GKE node with Secure Boot disabled

**Prisma Cloud Policy ID:** 9a2b73c4-dfb2-4926-9198-c8524894ab7e

**Checkov ID:** CKV_GCP_68

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enable Secure Boot for Shielded GKE Nodes to verify the digital signature of node boot components.
An attacker may seek to alter boot components to persist malware or root kits during system initialization.
Secure Boot helps ensure that the system only runs authentic software by verifying the digital signature of all boot components, and halting the boot process if signature verification fails.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_container_cluster / google_container_node_pool
* *Arguments:* node_config.shielded_instance_config.enable_secure_boot


[source,go]
----
resource "google_container_cluster" "success" {
  name               = var.name
  
  ...
  node_config {
    workload_metadata_config {
      node_metadata = "GKE_METADATA_SERVER"
    }
    shielded_instance_config {
-     enable_secure_boot = false
    }
  }
----



---

## GCP Kubernetes cluster Shielded GKE Nodes feature disabled

**Prisma Cloud Policy ID:** 7b14d2f7-0632-4adf-97c9-8c88b1d7f084

**Checkov ID:** CKV_GCP_71

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Shielded GKE Nodes provides verifiable integrity via secure boot, virtual trusted platform module (vTPM)-enabled measured boot, and integrity monitoring.
Shielded GKE nodes protects clusters against boot- or kernel-level malware or rootkits which persist beyond infected OS.
Shielded GKE nodes run firmware which is signed and verified using Google's Certificate Authority, ensuring that the nodes' firmware is unmodified and establishing the root of trust for Secure Boot.
GKE node identity is strongly protected via virtual Trusted Platform Module (vTPM) and verified remotely by the master node before the node joins the cluster.
Lastly, GKE node integrity (i.e., boot sequence and kernel) is measured and can be monitored and verified remotely.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_container_cluster
* *Arguments:* enable_shielded_nodes


[source,go]
----
{
 "resource "google_container_cluster" "success" {
  name               = var.name
  location           = var.location
  initial_node_count = 1
  project            = data.google_project.project.name

+ enable_shielded_nodes = true
}


",
}
----



---

## A MySQL database instance allows anyone to connect with administrative privileges

**Prisma Cloud Policy ID:** d2a0c2ce-19b3-4894-89d5-b01e8dd0fb5d

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is recommended to set a password for the administrative user (root by default) to prevent unauthorized access to the SQL database instances.
This recommendation is applicable only for MySQL Instances.
PostgreSQL does not offer any setting for No Password from the cloud console.
At the time of MySQL Instance creation, not providing an administrative password allows anyone to connect to the SQL database instance with administrative privileges.
The root password should be set to ensure only authorized users have these privileges.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_sql_database_instance
* *Arguments:* google_sql_user


[source,go]
----
resource "google_sql_user" "root_with_password" {
  name     = "root"
  instance = google_sql_database_instance.db_instance.name
  host     = "me.com"
+ password = "1234"
}
----



---

## GCP Project audit logging is not configured properly across all services and all users in a project

**Prisma Cloud Policy ID:** 237d9785-5d84-4b1d-9a46-d21f702648f0

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is recommended that Cloud Audit Logging is configured to track all admin activities and read, write access to user data.
Cloud Audit Logging maintains two audit logs for each project, folder, and organization: Admin Activity and Data Access.

. Admin Activity logs contain log entries for API calls or other administrative actions that modify the configuration or metadata of resources.
+
Admin Activity audit logs are enabled for all services and cannot be configured.

. Data Access audit logs record API calls that create, modify, or read user-provided data.
+
These are disabled by default and should be enabled.
+
There are three kinds of Data Access audit log information:
+
** Admin read: Records operations that read metadata or configuration information.
+
Admin Activity audit logs record writes of metadata and configuration information that cannot be disabled.
+
** Data read: Records operations that read user-provided data.
+
o Data write: Records operations that write user-provided data.
+
It is recommended to have an effective default audit config configured in such a way that:

. logtype is set to DATA_READ (to log user activity tracking) and DATA_WRITES (to log changes/tampering to user data).

. audit config is enabled for all the services supported by the Data Access audit logs feature.

. Logs should be captured for all users, i.e., there are no exempted users in any of the audit config sections.
+
This will ensure overriding the audit config will not contradict the requirement.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_project
* *Arguments:* google_project_iam_audit_config


[source,go]
----
resource "google_project" "good_project" {
  name = "good"
  project_id = "123456"
}

resource "google_project" "bad_project" {
  name = "bad"
  project_id = "123456"
}

resource "google_project_iam_audit_config" "project_good_audit" {
  project = google_project.good_project.id
+ service = "allServices"
  audit_log_config {
    log_type = "ADMIN_READ"
  }
  audit_log_config {
    log_type = "DATA_READ"
  }
  audit_log_config {
    log_type = "DATA_WRITE"
  }
}

resource "google_project_iam_audit_config" "project_bad_audit" {
  project = google_project.bad_project.id
- service = "someService"
  audit_log_config {
    log_type = "ADMIN_READ"
  }
  audit_log_config {
    log_type = "DATA_READ"
-   exempted_members = [
-     "user:joebloggs@hashicorp.com",
-   ]
  }
}
----



---

## GCP KMS crypto key is anonymously accessible

**Prisma Cloud Policy ID:** e4c7d880-c590-481c-86cc-8c55245609b0

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

It is recommended that the IAM policy on Cloud KMS cryptokeys should restrict anonymous and/or public access.
Granting permissions to allUsers or allAuthenticatedUsers allows anyone to access the dataset.
Such access might not be desirable if sensitive data is stored at the location.
In this case, ensure that anonymous and/or public access to a Cloud KMS cryptokey is not allowed.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_kms_crypto_key
* *Arguments:* google_kms_crypto_key_iam_member / google_kms_crypto_key_iam_binding


[source,go]
----
{
 "resource "google_kms_key_ring" "keyring" {
  name = "keyring-example"
  location = "global"
}


resource "google_kms_crypto_key" "bad_key" {
  name = "crypto-key-example"
  key_ring = google_kms_key_ring.keyring.id
  rotation_period = "100000s"
  lifecycle {
    prevent_destroy = true
  }

}

resource "google_kms_crypto_key_iam_member" "bad_member_1" {
  crypto_key_id = google_kms_crypto_key.bad_key.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
- member        = "allUsers"
}


resource "google_kms_crypto_key_iam_member" "bad_member_2" {
  crypto_key_id = google_kms_crypto_key.bad_key.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
- member        = "allAuthenticatedUsers"
}


resource "google_kms_crypto_key_iam_binding" "bad_binding_1" {
  crypto_key_id = google_kms_crypto_key.bad_key.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
- members = [
-   "allUsers",
- ]
}


resource "google_kms_crypto_key_iam_binding" "bad_binding_2" {
  crypto_key_id = google_kms_crypto_key.bad_key.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
- members = [
-   "allAuthenticatedUsers",
- ]
}


resource "google_kms_crypto_key" "good_key" {
  name = "crypto-key-example"
  key_ring = google_kms_key_ring.keyring.id
  rotation_period = "100000s"
  lifecycle {
    prevent_destroy = true
  }

}

resource "google_kms_crypto_key_iam_member" "good_member" {
  crypto_key_id = google_kms_crypto_key.good_key.id
  role = "roles/cloudkms.cryptoKeyEncrypter"
+ member = "user:jane@example.com"
}


resource "google_kms_crypto_key_iam_binding" "good_binding" {
  crypto_key_id = google_kms_crypto_key.good_key.id
  role          = "roles/cloudkms.cryptoKeyEncrypter"
+ members = [
+   "user:jane@example.com",
+ ]
}


",
}
----



---

## GCP Log bucket retention policy is not configured using bucket lock

**Prisma Cloud Policy ID:** 14356227-d5c6-4151-b885-4f21437f820a

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling retention policies on log buckets will protect logs stored in cloud storage buckets from being overwritten or accidentally deleted.
It is recommended to set up retention policies and configure Bucket Lock on all storage buckets that are used as log sinks.
Logs can be exported by creating one or more sinks that include a log filter and a destination.
As Stackdriver Logging receives new log entries, they are compared against each sink.
If a log entry matches a sink's filter, then a copy of the log entry is written to the destination.
Sinks can be configured to export logs in storage buckets.
It is recommended to configure a data retention policy for these cloud storage buckets and to lock the data retention policy;
thus permanently preventing the policy from being reduced or removed.
This way, if the system is ever compromised by an attacker or a malicious insider who wants to cover their tracks, the activity logs are definitely preserved for forensics and security investigations.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_logging_folder_sink / google_logging_project_sink / google_logging_organization_sink
* *Arguments:* google_storage_bucket


[source,go]
----
resource "google_storage_bucket" "log_bucket_bad" {
  name = "organization-logging-bucket"

  retention_policy {
    retention_period = 604800
-   is_locked = false
  }
}

resource "google_storage_bucket" "log_bucket_good" {
  name = "organization-logging-bucket"

  retention_policy {
    retention_period = 604800
+   is_locked = true
  }
}
----



---

## There are not only GCP-managed service account keys for each service account

**Prisma Cloud Policy ID:** e2becef9-8485-4a18-b9d5-803ed6bab232

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Anyone who has access to the keys will be able to access resources through the service account.
GCP-managed keys are used by Cloud Platform services such as App Engine and Compute Engine.
These keys cannot be downloaded.

Google will keep the keys and automatically rotate them on an approximately weekly basis.
User-managed keys are created, downloadable, and managed by users.
They expire 10 years from creation.

For user-managed keys, the user has to take ownership of key management activities which include:

* Key storage
* Key distribution
* Key revocation
* Key rotation
* Protecting the keys from unauthorized users
* Key recovery Even with key owner precautions, keys can be easily leaked by common development malpractices like checking keys into the source code or leaving them in the Downloads directory, or accidentally leaving them on support blogs/channels.

We recommended you prevent user-managed service account keys.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_service_account, google_service_account_key
* *Arguments:* service_account_id


[source,go]
----
{
 "resource "google_service_account" "account_ok" {
  account_id = "dev-foo-account"
}


resource "google_service_account_key" "ok_key" {
  service_account_id = google_service_account.account_ok.name
}

",
}
----



---

## The GKE metadata server is disabled

**Prisma Cloud Policy ID:** 2e464a60-e3ea-4e23-95a2-f7c5f7e624ec

**Checkov ID:** CKV_GCP_69

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Running the GKE Metadata Server prevents workloads from accessing sensitive instance metadata and facilitates Workload Identity.
Every node stores its metadata on a metadata server.
Some of this metadata, such as kubelet credentials and the VM instance identity token, is sensitive and should not be exposed to a Kubernetes workload.
Enabling the GKE Metadata server prevents pods (that are not running on the host network) from accessing this metadata and facilitates Workload Identity.
When unspecified, the default setting allows running pods to have full access to the node's underlying metadata server.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_container_cluster / google_container_node_pool
* *Arguments:* node_config.workload_metadata_config.node_metadata


[source,go]
----
{
 "resource "google_container_cluster" "example" {
  name               = var.name
  location           = var.location
  initial_node_count = 1
  project            = data.google_project.project.name

+ node_config {
+   workload_metadata_config {
+     node_metadata = "GKE_METADATA_SERVER"
+   }
+ }
  
}

",
}
----



---

## GCP Kubernetes Engine cluster not using Release Channel for version management

**Prisma Cloud Policy ID:** 6b65e730-d5bf-400c-9a08-9721d6ccdf4a

**Checkov ID:** CKV_GCP_70

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The release channels allow organizations to better set their expectation of what is stable.
GKE's release channel options include "`rapid,`" "`regular,`" and "`stable.`" This allows you to opt for the alpha releases as part of the "`rapid`" option, "`regular`" for standard release needs and "`stable`" when the tried-and-tested version becomes available.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_container_cluster" "success" {
  name               = var.name
  location           = var.location
  initial_node_count = 1
  project            = data.google_project.project.name

  network    = var.network
  subnetwork = var.subnetwork

  ip_allocation_policy {
    cluster_ipv4_cidr_block       = var.ip_allocation_policy["cluster_ipv4_cidr_block"]
    cluster_secondary_range_name  = var.ip_allocation_policy["cluster_secondary_range_name"]
    services_ipv4_cidr_block      = var.ip_allocation_policy["services_ipv4_cidr_block"]
    services_secondary_range_name = var.ip_allocation_policy["services_secondary_range_name"]
  }

  node_config {
    workload_metadata_config {
      node_metadata = "GKE_METADATA_SERVER"
    }
  }

  release_channel {
    channel = var.release_channel
  }

}
----



---

## GCP Kubernetes Engine Clusters have binary authorization disabled

**Prisma Cloud Policy ID:** 50d5ec3b-1710-4ff7-bb09-061c30deef96

**Checkov ID:** CKV_GCP_66

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Binary Authorization helps to protect supply-chain security by only allowing images with verifiable cryptographically signed metadata into the cluster.
Binary Authorization provides software supply-chain security for images that you deploy to GKE from Google Container Registry (GCR) or another container image registry.
Binary Authorization requires images to be signed by trusted authorities during the development process.
These signatures are then validated at deployment time.
By enforcing validation, you can gain tighter control over your container environment by ensuring only verified images are integrated into the build-and-release process.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_container_cluster
* *Arguments:* enable_binary_authorization


[source,go]
----
{
 "resource "google_container_cluster" "success" {
  name               = var.name
  location           = var.location
  initial_node_count = 1
  project            = data.google_project.project.name
+ enable_binary_authorization = true
",
}
----



---

## GCP GitHub Actions OIDC trust policy is insecurely configured

**Prisma Cloud Policy ID:** 70439453-40eb-46e4-99e4-e4688cf69092

**Checkov ID:** CKV_GCP_125

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether GCP GitHub Actions OIDC trust policies are insecurely configured, potentially allowing security vulnerabilities. Misconfigured policies can allow unauthorized access or introduce potential exploits via wildcards, abusable claims, or improperly formatted repository claims.

### Fix - Buildtime


*Terraform* 


* *Resource:*  google_iam_workload_identity_pool_provider
* *Arguments:* role

To mitigate this issue, make sure your `google_iam_workload_identity_pool_provider` resource is properly configured without insecure claims.

- Avoid wildcards (`*`) or unsafe claim structures.
- Ensure claims follow safe and restricted formats. Abusable claims include: "workflow", "environment", "ref", "context", "head_ref", "base_ref"
- Use a specific repository reference.

Example:

[source,go]
----
resource "google_iam_workload_identity_pool_provider" "example" {
  ...
  issuer_uri = "https://token.actions.githubusercontent.com"
  attribute_mapping = {
    "google.subject" = "assertion.sub"
  }
-  attribute_condition = "assertion.sub == 'repo:*'"
+  attribute_condition = "assertion.sub == 'repo:organization/repository'"
}
----


---

## Google Cloud Logging Policies

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_GCP_111

**Severity:** 

**Subtype:** 

**Frameworks:** 

### Description



---

## Kubernetes RBAC users are not managed with Google Groups for GKE

**Prisma Cloud Policy ID:** afe5614d-a235-4a73-a885-c312aa5619dd

**Checkov ID:** CKV_GCP_65

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Cluster Administrators should leverage G Suite Groups and Cloud IAM to assign Kubernetes user roles to a collection of users, instead of to individual emails using only Cloud IAM.
On- and off-boarding users is often difficult to automate and prone to error.
Using a single source of truth for user permissions via G Suite Groups reduces the number of locations that an individual must be off-boarded from, and prevents users gaining unique permissions sets that increase the cost of audit.

### Fix - Buildtime


*Terraform* 


* *Resource:* google_container_cluster
* *Arguments:* authenticator_groups_config.security_group


[source,go]
----
resource "google_container_cluster" "example" {
  name               = var.name
  location           = var.location
  project            = data.google_project.project.name
  
+ authenticator_groups_config{
+   security_group="gke-security-groups@yourdomain.com"
+ }
----



