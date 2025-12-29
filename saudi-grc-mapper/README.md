# 🛡️ Saudi GRC Evidence Mapper

AI-powered compliance mapping tool that maps Saudi regulatory framework controls (NCA CCC, ECC, SAMA CSF, PDPL) to Prisma Cloud security policies.

## 🎯 What It Does

1. **Upload Saudi regulatory frameworks** (PDF, DOCX, or structured JSON/CSV)
2. **AI extracts control structure** using Claude
3. **AI maps controls to Prisma Cloud policies** with confidence scores
4. **Human validates** suggestions (accept/reject)
5. **Export mappings** as JSON or CSV

## 💰 Cost

- **API costs**: ~$2-5 per framework mapping
- **Hosting**: Free tier (Vercel + Supabase) or ~$20/month
- **Compared to manual**: Saves $25,000-50,000 vs. GRC contractor

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Anthropic API key ([get one here](https://console.anthropic.com/))

### 1. Clone & Install

```bash
git clone <your-repo>
cd saudi-grc-mapper
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
```

### 3. Parse Policy Data

Place your Prisma Cloud policy markdown files in `./data/`:
- `aws-policies-consolidated.md`
- `azure-policies-consolidated.md`
- `google-cloud-policies-consolidated.md`
- `oci-policies-consolidated.md`
- `alibaba-policies-consolidated.md`

Then run:

```bash
npm run parse-policies
```

This creates `./data/policies.json` with structured policy data.

### 4. Start the Server

```bash
npm start
# Server runs on http://localhost:3001
```

### 5. Start the Frontend

```bash
cd frontend
npm install
npm start
# Frontend runs on http://localhost:3000
```

---

## 📁 Project Structure

```
saudi-grc-mapper/
├── server.js                    # Express backend server
├── package.json                 # Dependencies & scripts
├── .env.example                 # Environment template
│
├── services/
│   ├── claude-mapping-service.js    # AI mapping engine
│   └── document-parser-service.js   # PDF/DOCX parser
│
├── scripts/
│   └── parse-policies.js        # Policy markdown parser
│
├── data/
│   ├── default-frameworks.json  # Pre-loaded CCC, ECC, SAMA, PDPL
│   ├── policies.json            # Parsed Prisma policies (generated)
│   ├── frameworks.json          # All frameworks (generated)
│   └── mappings/                # Mapping results per framework
│       └── {framework}-mappings.json
│
├── uploads/                     # Temporary upload storage
│
└── frontend/                    # React frontend app
    └── src/
        └── App.jsx              # Main UI component
```

---

## 🔌 API Endpoints

### Frameworks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/frameworks` | List all frameworks |
| GET | `/api/frameworks/:id` | Get single framework |
| POST | `/api/frameworks` | Create/update framework |
| DELETE | `/api/frameworks/:id` | Delete custom framework |

### Policies

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/policies` | List policies (with filters) |
| GET | `/api/policies/:id` | Get single policy |

**Query params for `/api/policies`:**
- `csp` - Filter by cloud provider (AWS, Azure, GCP, OCI, Alibaba)
- `category` - Filter by category (IAM, Network, Encryption, etc.)
- `severity` - Filter by severity (CRITICAL, HIGH, MEDIUM, LOW)
- `search` - Search by name or ID

### Document Upload

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload/framework` | Upload & parse framework document |

### AI Mapping

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/mappings/generate` | Generate AI mappings for framework |
| GET | `/api/mappings/:frameworkId` | Get mappings for framework |
| PATCH | `/api/mappings/:frameworkId/decision` | Update single mapping decision |
| POST | `/api/mappings/:frameworkId/bulk-decision` | Bulk update decisions |

### Export

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/export/:frameworkId/json` | Export mappings as JSON |
| GET | `/api/export/:frameworkId/csv` | Export mappings as CSV |

---

## 🧠 How AI Mapping Works

1. **Preprocessing**: Controls are batched (5 per batch), policies are pre-filtered by category
2. **Claude API Call**: Each batch gets a structured prompt with controls + relevant policies
3. **Response Parsing**: Claude returns JSON with mappings, confidence scores, and rationale
4. **Post-processing**: Scores adjusted based on severity, over-mapping penalties, etc.
5. **Gap Analysis**: Controls without high-confidence mappings are flagged

### Confidence Scoring

| Score | Coverage | Meaning |
|-------|----------|---------|
| 90-100 | DIRECT | Policy fully satisfies control |
| 70-89 | STRONG | Policy addresses core aspects |
| 50-69 | PARTIAL | Policy addresses some aspects |
| 30-49 | INDIRECT | Policy provides supporting evidence |
| 0-29 | WEAK | Minimal relevance |

---

## 🎨 Frontend Usage

### Dashboard View
- Select framework (CCC, ECC, SAMA, PDPL, or custom)
- Filter by CSP, category, severity
- View by Policy (expandable cards) or by Control (grouped)
- See visual mapping connections

### Framework Upload Wizard
1. **Upload**: Drop PDF/DOCX/JSON file
2. **Extract**: AI extracts framework structure
3. **Map**: AI generates policy mappings with confidence scores
4. **Validate**: Accept/reject individual mappings
5. **Publish**: Save framework and mappings

---

## 🚢 Deployment Options

### Option A: Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variable in Vercel dashboard
# ANTHROPIC_API_KEY=sk-ant-xxx
```

### Option B: Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3001
CMD ["npm", "start"]
```

```bash
docker build -t saudi-grc-mapper .
docker run -p 3001:3001 -e ANTHROPIC_API_KEY=sk-ant-xxx saudi-grc-mapper
```

### Option C: Traditional VPS

```bash
# On your server
git clone <repo>
cd saudi-grc-mapper
npm install
cp .env.example .env
# Edit .env with your API key
npm run parse-policies
pm2 start server.js --name grc-mapper
```

---

## 🔧 Customization

### Adding New Policy Sources

1. Add markdown file to `./data/`
2. Update `scripts/parse-policies.js` to include new file
3. Run `npm run parse-policies`

### Modifying AI Prompts

Edit `services/claude-mapping-service.js`:
- `getSystemPrompt()` - Claude's role/instructions
- `buildMappingPrompt()` - Per-batch prompt structure
- `postProcessMappings()` - Score adjustments

### Adding New Frameworks Manually

Edit `data/default-frameworks.json` following the existing structure.

---

## 📊 Sample API Usage

### Generate Mappings

```bash
curl -X POST http://localhost:3001/api/mappings/generate \
  -H "Content-Type: application/json" \
  -d '{
    "framework": {
      "key": "CCC",
      "name": "NCA Cloud Cybersecurity Controls",
      "controlDetails": {
        "2-2-P-1-1": {
          "name": "Access Control Policy",
          "description": "Define access control policies"
        }
      }
    }
  }'
```

### Get Mappings

```bash
curl http://localhost:3001/api/mappings/CCC
```

### Export CSV

```bash
curl http://localhost:3001/api/export/CCC/csv > ccc-mappings.csv
```

---

## 🐛 Troubleshooting

### "No policies loaded"
Run `npm run parse-policies` first.

### "Failed to parse AI response"
Claude sometimes wraps JSON in markdown. The service handles this, but check logs for specific errors.

### Slow mapping generation
Normal - each framework takes 30-60 seconds due to API rate limiting.

### Missing mappings
Not all controls have technical policy mappings. Check `requiresManualEvidence` field.

---

## 📝 License

MIT

---

## 🤝 Contributing

1. Fork the repo
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request
