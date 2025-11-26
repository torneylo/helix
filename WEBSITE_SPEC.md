# WEBSITE_SPEC.md - Helix (Encrypted Genomics Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

Helix is a genomics data storage platform with encrypted genetic information. Genetic data remains private while allowing secure analysis and sharing.

## Website Structure

### Home Page (/)

**Header:**
- Logo "Helix" (click → home)
- Navigation:
  - "Genomes" (click → /genomes)
  - "Upload Data" (click → /upload)
  - "My Data" (click → /my-data)
  - "Analysis" (click → /analysis)
- "Connect Wallet" button

**Hero:**
- Title: "Private Genomics Platform"
- Subtitle: "Store and analyze genetic data with complete privacy"
- Button "Upload Data" (click → /upload)

**Features:**
- "Encrypted Genetic Data" - genetic information stays private
- "Private Analysis" - analysis without data exposure
- "Secure Sharing" - share data with researchers securely
- "Data Privacy" - you control your genetic data

### Page "Genomes" (/genomes)

**Genome List:**
- Cards for each genome:
  - Genome ID
  - Owner (encrypted, shown as "***")
  - Data Type (DNA, RNA, etc.)
  - Upload Date
  - Analysis Status
  - Button "View Details"
  - Button "Run Analysis"

**Filters:**
- By Data Type
- By Date
- By Analysis Status
- Search bar

### Page "Upload Data" (/upload)

**Upload Form:**
- Field "Data Type" (dropdown: DNA Sequence, RNA Sequence, Protein Sequence, Other)
- Field "File Upload" (file input for genetic data files)
- Field "Description" (textarea, will be encrypted)
- Field "Tags" (tags input for categorization)
- Toggle "Allow Research Sharing" (yes/no)
- Button "Encrypt & Upload"
  - On click: encrypts data and uploads
  - Shows "Data uploaded successfully"
  - Redirects to /my-data

**Upload Progress:**
- File upload progress bar
- Encryption progress indicator
- Upload status

### Page "My Data" (/my-data)

**Tabs:**
- "All Data" (all uploaded genomes)
- "Analyzed" (data with completed analysis)
- "Shared" (data shared with researchers)

**Tab "All Data":**
- List of your genomes
- Data type
- Upload date
- File size (encrypted)
- Button "View Data"
- Button "Run Analysis"
- Button "Share Data"
- Button "Delete Data"

**Tab "Analyzed":**
- Genomes with analysis results
- Analysis type
- Results (encrypted, button "Decrypt")
- Analysis date
- Button "View Analysis"
- Button "Decrypt Results"

**Tab "Shared":**
- Data shared with researchers
- Recipient (encrypted)
- Permission level
- Share date
- Button "Revoke Access"

### Page "Analysis" (/analysis)

**Analysis Options:**
- Select genome to analyze
- Analysis Type (dropdown):
  - Disease Risk Assessment
  - Ancestry Analysis
  - Trait Prediction
  - Drug Response
  - Custom Analysis
- Button "Run Analysis"
  - On click: runs analysis on encrypted data
  - Shows "Analysis running..."
  - Results remain encrypted

**Analysis Results:**
- Analysis type
- Results (encrypted, shown as "***")
- Confidence scores (encrypted)
- Button "Decrypt Results" - decrypt analysis results
- Button "Export Results"
- Button "Share Results"

### Page "Share Data" (/share)

**Share Interface:**
- Select genome to share
- Field "Researcher Wallet Address" (address input)
- Field "Purpose" (textarea)
- Permission Level (dropdown: View, Analyze, Full Access)
- Expiration Date (optional)
- Button "Grant Access"
  - On click: grants encrypted access
  - Shows "Access granted successfully"

**Access Management:**
- List of researchers with access
- Permission levels
- Access dates
- Button "Revoke Access"
- Button "Modify Permissions"

## Common UI Elements

### Modals

**Modal "Genome Details":**
- Full genome information
- Data type
- Upload date
- File info (encrypted)
- Button "Decrypt Data"
- Button "Run Analysis"
- Button "Share"
- Button "Close"

**Modal "Decrypt Data":**
- Warning: "Decrypting will reveal genetic data. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

**Modal "Analysis Results":**
- Analysis type
- Results (encrypted, button "Decrypt")
- Confidence scores
- Button "Export"
- Button "Close"

### Notifications

- "Data uploaded successfully" (green)
- "Analysis completed" (green)
- "Data shared successfully" (green)
- "Data decrypted" (info)

### Loading

- "Encrypting data..."
- "Uploading data..."
- "Running analysis..."
- "Decrypting data..."

## Navigation

- `/` - Home
- `/genomes` - Browse genomes
- `/upload` - Upload data
- `/my-data` - My data
- `/analysis` - Run analysis
- `/share` - Share data

## Design

- Scientific/genomics theme
- Clean, modern design
- Data visualization (charts, graphs)
- Encrypted data as "***"
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for data encryption
- Display encrypted data as "***"
- File upload and encryption
- Analysis computation on encrypted data
- Decryption on user request
- Access control system

