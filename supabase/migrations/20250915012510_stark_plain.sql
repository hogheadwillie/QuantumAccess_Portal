/*
  # Seed Help Articles

  1. Initial Help Content
    - Getting Started articles
    - Security guidelines
    - Quantum Systems documentation
    - Troubleshooting guides
    - API documentation

  2. Sample Data
    - Comprehensive help articles for enterprise users
    - Categorized content with proper tags
    - Published articles ready for use
*/

-- Insert sample help articles
INSERT INTO help_articles (title, content, category, tags, is_published, view_count) VALUES
(
  'Getting Started with the Platform',
  '# Welcome to the Enterprise Platform

## Overview
This comprehensive platform is designed for quantum communications research and enterprise collaboration. Here''s everything you need to know to get started.

## First Steps
1. **Complete Your Profile**: Navigate to your profile settings and fill in your department and role information
2. **Security Clearance**: Your security clearance level determines what features you can access
3. **Dashboard Overview**: The main dashboard provides real-time insights into system performance

## Key Features
- **Real-time Data Processing**: Monitor quantum optical channels in real-time
- **Advanced Analytics**: Comprehensive data analysis tools for CV-QKD research
- **Collaboration Tools**: Share findings and collaborate with team members
- **Security Monitoring**: Enterprise-grade security with audit logging

## Navigation
- Use the top navigation bar to access different sections
- The help icon (?) provides contextual assistance
- Your profile menu is located in the top right corner

## Support
If you need assistance, use the help center or contact our support team.',
  'getting-started',
  ARRAY['basics', 'introduction', 'navigation'],
  true,
  45
),
(
  'Security Best Practices',
  '# Security Guidelines

## Password Requirements
- Minimum 8 characters
- Must include uppercase, lowercase, numbers, and special characters
- Avoid common passwords and personal information
- Change passwords regularly

## Account Security
- Enable two-factor authentication when available
- Log out from shared computers
- Report suspicious activity immediately
- Keep your contact information updated

## Data Protection
- Follow data classification guidelines
- Use secure channels for sensitive communications
- Regularly review access permissions
- Report data breaches immediately

## Security Clearance Levels

### Basic Clearance
- Access to general platform features
- Standard collaboration tools
- Basic reporting capabilities

### Elevated Clearance
- Advanced analytics tools
- Sensitive data access
- Enhanced collaboration features

### Restricted Clearance
- Full system access
- Administrative capabilities
- Quantum research data access

## Compliance
All users must comply with:
- Company security policies
- Industry regulations
- Data protection laws
- Export control requirements',
  'security',
  ARRAY['security', 'passwords', 'compliance', 'clearance'],
  true,
  67
),
(
  'Quantum Systems Overview',
  '# Quantum Communications Systems

## System Architecture
Our platform integrates cutting-edge quantum communications technology with enterprise-grade software solutions.

### Hardware Components
- **16-bit ADC/DAC**: 1 GSample/s for high-fidelity signal processing
- **JESD204B Protocol**: High-speed data interface
- **Xilinx Kintex Ultrascale**: FPGA-based signal processing
- **NVIDIA Xavier**: AI-accelerated computing platform
- **NVMe Storage**: High-speed data storage and retrieval

### Software Stack
- **Custom Kernel Driver**: Optimized XDMA implementation
- **Real-time Processing**: Low-latency data pipeline
- **Quantum Algorithms**: Advanced CV-QKD processing
- **Web Interface**: This enterprise platform

## Continuous-Variable Quantum Key Distribution (CV-QKD)
CV-QKD represents the next generation of quantum cryptography, offering:
- High key generation rates
- Compatibility with standard telecom infrastructure
- Advanced security guarantees
- Scalable implementation

## Data Flow Pipeline
1. **Optical Signal Acquisition**: Quantum states captured via ADC
2. **FPGA Processing**: Real-time signal demodulation
3. **Data Transfer**: High-speed PCIe to processing unit
4. **Algorithm Processing**: Quantum state decoding
5. **Key Generation**: Secure cryptographic keys
6. **Storage**: NVMe-based data persistence

## Performance Metrics
- **Throughput**: Up to 1 GSample/s
- **Latency**: Sub-microsecond processing
- **Accuracy**: 16-bit precision
- **Reliability**: 99.9% uptime target',
  'quantum-systems',
  ARRAY['quantum', 'cv-qkd', 'hardware', 'fpga', 'architecture'],
  true,
  89
),
(
  'Troubleshooting Common Issues',
  '# Troubleshooting Guide

## Login Issues

### Cannot Sign In
1. Verify your email address and password
2. Check if your account is active
3. Clear browser cache and cookies
4. Try incognito/private browsing mode
5. Contact support if issues persist

### Password Reset Not Working
1. Check your spam/junk folder
2. Ensure you''re using the correct email address
3. Wait a few minutes for the email to arrive
4. Try requesting a new reset link
5. Contact support for manual reset

## Performance Issues

### Slow Loading Times
1. Check your internet connection
2. Clear browser cache
3. Disable browser extensions
4. Try a different browser
5. Check system status page

### Data Not Updating
1. Refresh the page
2. Check your network connection
3. Verify your permissions
4. Log out and log back in
5. Contact support if data is critical

## Access Issues

### Permission Denied
1. Verify your security clearance level
2. Check if your account is active
3. Ensure you''re in the correct department
4. Contact your administrator
5. Review audit logs for details

### Missing Features
1. Check your user role permissions
2. Verify security clearance requirements
3. Ensure features are enabled for your department
4. Contact administrator for access requests

## Technical Issues

### Browser Compatibility
- Chrome 90+ (recommended)
- Firefox 88+
- Safari 14+
- Edge 90+

### System Requirements
- Minimum 4GB RAM
- Modern processor (2015+)
- Stable internet connection
- JavaScript enabled

## Getting Help
1. Search this help center
2. Check the FAQ section
3. Contact technical support
4. Submit a bug report
5. Join user community forums',
  'troubleshooting',
  ARRAY['troubleshooting', 'login', 'performance', 'access', 'technical'],
  true,
  123
),
(
  'API Documentation',
  '# API Documentation

## Authentication
All API requests require authentication using JWT tokens obtained through the login process.

### Headers
```
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
```

## User Management

### Get User Profile
```
GET /api/user/profile
```

### Update User Profile
```
PUT /api/user/profile
{
  "full_name": "John Doe",
  "department": "Quantum Research"
}
```

## Audit Logs

### Get User Audit Logs
```
GET /api/audit/logs?limit=50&offset=0
```

### Log User Action
```
POST /api/audit/log
{
  "action": "data_access",
  "resource": "quantum_data",
  "details": {"dataset_id": "12345"}
}
```

## Help Articles

### Search Articles
```
GET /api/help/search?q=quantum&category=quantum-systems
```

### Get Article
```
GET /api/help/articles/:id
```

### Increment View Count
```
POST /api/help/articles/:id/view
```

## Data Processing

### Submit Processing Job
```
POST /api/quantum/process
{
  "data_source": "adc_stream",
  "algorithm": "cv_qkd_decode",
  "parameters": {
    "sample_rate": 1000000000,
    "bit_depth": 16
  }
}
```

### Get Job Status
```
GET /api/quantum/jobs/:job_id
```

## Error Handling
All API endpoints return standard HTTP status codes:
- 200: Success
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error

Error responses include detailed messages:
```json
{
  "error": "Invalid parameters",
  "message": "Sample rate must be between 1MHz and 1GHz",
  "code": "INVALID_SAMPLE_RATE"
}
```',
  'api',
  ARRAY['api', 'documentation', 'development', 'integration'],
  true,
  34
),
(
  'Data Export and Backup',
  '# Data Management

## Export Options
The platform provides multiple ways to export your data for analysis and backup purposes.

### Supported Formats
- **CSV**: Comma-separated values for spreadsheet applications
- **JSON**: JavaScript Object Notation for programmatic access
- **HDF5**: Hierarchical data format for scientific computing
- **MATLAB**: Native MATLAB format files
- **Binary**: Raw binary data for custom processing

### Export Process
1. Navigate to the data section
2. Select the data you want to export
3. Choose your preferred format
4. Configure export parameters
5. Download the generated file

## Backup Procedures
Regular backups are essential for data protection and compliance.

### Automated Backups
- Daily incremental backups
- Weekly full system backups
- Monthly archive snapshots
- Quarterly compliance exports

### Manual Backup
Users can create manual backups:
1. Go to Settings > Data Management
2. Select "Create Backup"
3. Choose data scope and format
4. Wait for backup completion
5. Download backup file

## Data Retention
- Active data: Retained indefinitely
- Archived data: 7 years minimum
- Audit logs: 10 years for compliance
- Temporary files: 30 days maximum

## Security Considerations
- All exports are encrypted
- Access logging for compliance
- Watermarking for sensitive data
- Secure deletion of temporary files',
  'data-management',
  ARRAY['export', 'backup', 'data', 'security'],
  true,
  28
);

-- Update view counts to simulate usage
UPDATE help_articles SET view_count = view_count + floor(random() * 50) WHERE is_published = true;