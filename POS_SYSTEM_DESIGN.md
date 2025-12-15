# Point of Sale (POS) System Design & Implementation Plan

## Overview

A comprehensive Point of Sale system for beauty supply retail stores and salons that integrates seamlessly with the Planet Beauty e-commerce platform.

---

## 🎯 Goals

1. **Unified Inventory**: Real-time synchronization between online store and physical locations
2. **Customer Experience**: Seamless in-store and online shopping experience
3. **Staff Efficiency**: Fast checkout and appointment management
4. **Business Intelligence**: Comprehensive analytics and reporting
5. **Scalability**: Support multiple store locations

---

## 🏗️ System Architecture

### Technology Stack

**Frontend (POS Terminal)**
- **Desktop App**: Electron.js (cross-platform)
- **UI Framework**: React + TypeScript
- **Styling**: Tailwind CSS (consistent with web)
- **State Management**: Redux Toolkit
- **Offline Support**: IndexedDB + Service Workers

**Backend Integration**
- **Shared APIs**: Extend existing Next.js API routes
- **Real-time Sync**: Socket.io for live updates
- **Database**: Shared MongoDB instance
- **Authentication**: JWT with role-based access

**Hardware Support**
- Barcode scanners (USB/Bluetooth)
- Receipt printers (ESC/POS protocol)
- Cash drawers (RJ11/USB)
- Card readers (Stripe Terminal)
- Touch screen displays

---

## 📊 Database Schema Extensions

### New Collections

```typescript
// POS Transactions
{
  _id: ObjectId,
  transactionId: string,        // Unique transaction ID
  storeLocation: ObjectId,       // Reference to store
  cashier: ObjectId,             // Employee who processed
  customer?: ObjectId,           // Optional customer link
  items: [{
    product: ObjectId,
    name: string,
    sku: string,
    quantity: number,
    price: number,
    discount: number,
    subtotal: number
  }],
  paymentMethod: string,         // cash, card, split
  payments: [{
    method: string,
    amount: number,
    reference?: string           // Card transaction ID
  }],
  subtotal: number,
  tax: number,
  discount: number,
  total: number,
  changeGiven?: number,
  receiptNumber: string,
  status: string,                // completed, void, refund
  createdAt: Date,
  updatedAt: Date
}

// Store Locations
{
  _id: ObjectId,
  name: string,
  code: string,                  // Store identifier
  address: {
    street: string,
    city: string,
    state: string,
    zipCode: string,
    country: string
  },
  phone: string,
  email: string,
  manager: ObjectId,
  employees: [ObjectId],
  operatingHours: {
    monday: { open: string, close: string },
    tuesday: { open: string, close: string },
    // ... other days
  },
  isActive: boolean,
  settings: {
    taxRate: number,
    receiptMessage: string,
    printerConfig: object
  },
  createdAt: Date,
  updatedAt: Date
}

// Employee/Staff
{
  _id: ObjectId,
  employeeId: string,
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  role: string,                  // cashier, manager, stylist
  pin: string,                   // Hashed PIN for POS login
  permissions: [string],
  storeLocation: ObjectId,
  isActive: boolean,
  hireDate: Date,
  createdAt: Date,
  updatedAt: Date
}

// Cash Drawer Shifts
{
  _id: ObjectId,
  storeLocation: ObjectId,
  cashier: ObjectId,
  shiftNumber: string,
  openedAt: Date,
  closedAt?: Date,
  openingCash: number,
  closingCash?: number,
  expectedCash?: number,
  cashVariance?: number,
  transactions: [ObjectId],
  totalSales: number,
  totalRefunds: number,
  status: string,                // open, closed, balanced
  notes?: string,
  createdAt: Date,
  updatedAt: Date
}

// Inventory Adjustments
{
  _id: ObjectId,
  storeLocation: ObjectId,
  product: ObjectId,
  adjustmentType: string,        // receive, return, damage, theft, correction
  quantityBefore: number,
  quantityAfter: number,
  quantityChange: number,
  reason: string,
  employee: ObjectId,
  notes?: string,
  createdAt: Date
}
```

### Modified Collections

**Product Schema Updates**
```typescript
// Add inventory tracking per location
inventoryByLocation: [{
  storeLocation: ObjectId,
  quantity: number,
  reorderPoint: number,
  lastRestocked: Date
}]
```

**Order Schema Updates**
```typescript
// Add fulfillment info
fulfillment: {
  type: string,                  // online, in-store, pickup
  storeLocation?: ObjectId,
  pickupBy?: string,
  fulfilledBy?: ObjectId,
  fulfilledAt?: Date
}
```

---

## 🔌 API Endpoints

### POS-Specific Endpoints

```typescript
// Authentication
POST   /api/pos/auth/login           // PIN-based login for cashiers
POST   /api/pos/auth/logout          // End shift session
GET    /api/pos/auth/verify          // Verify session

// Transactions
POST   /api/pos/transactions         // Create new transaction
GET    /api/pos/transactions         // List transactions (filtered)
GET    /api/pos/transactions/:id     // Get transaction details
POST   /api/pos/transactions/:id/void // Void transaction
POST   /api/pos/transactions/:id/refund // Process refund

// Cash Drawer
POST   /api/pos/shifts/open          // Open cash drawer shift
POST   /api/pos/shifts/close         // Close shift and reconcile
GET    /api/pos/shifts/current       // Get current shift
POST   /api/pos/shifts/payout        // Record cash payout
POST   /api/pos/shifts/deposit       // Record cash deposit

// Products (POS-optimized)
GET    /api/pos/products/search      // Quick search by name/SKU/barcode
GET    /api/pos/products/barcode/:code // Scan barcode lookup
POST   /api/pos/products/inventory   // Update inventory

// Store Management
GET    /api/pos/store                // Get current store info
GET    /api/pos/stores               // List all stores (admin)
PUT    /api/pos/store/settings       // Update store settings

// Reports
GET    /api/pos/reports/sales        // Sales reports
GET    /api/pos/reports/inventory    // Inventory reports
GET    /api/pos/reports/employees    // Employee performance

// Salon Integration
GET    /api/pos/salon/appointments   // Today's appointments
POST   /api/pos/salon/checkin        // Check-in appointment
POST   /api/pos/salon/checkout       // Process service payment
```

---

## 💼 Core Features

### 1. Transaction Processing

**Quick Sale Flow:**
1. Scan or search products
2. Adjust quantities
3. Apply discounts (with authorization)
4. Select payment method
5. Process payment
6. Print receipt
7. Open cash drawer (if cash payment)

**Features:**
- Barcode scanning
- Quick product search
- Price override (manager approval)
- Discount application
- Tax calculation
- Split payments
- Loyalty points redemption
- Gift card processing
- Return/exchange handling

### 2. Inventory Management

**Real-time Sync:**
- Automatic inventory deduction on sale
- Low stock alerts
- Transfer between locations
- Receive shipments
- Inventory adjustments
- Stock count/audit mode

**Integration:**
- Bi-directional sync with e-commerce
- Prevent overselling across channels
- Reserve inventory for online orders
- Pickup from store support

### 3. Salon Integration

**Appointment Management:**
- View daily schedule
- Check-in customers
- Track service time
- Process service payments
- Retail product sales to salon clients
- Stylist commission tracking

**Features:**
- Link retail and service purchases
- Package deals
- Membership/subscription support
- Tip processing
- Stylist performance reports

### 4. Customer Management

**Customer Lookup:**
- Search by name, phone, email
- View purchase history
- View online orders
- Check loyalty points
- Access saved preferences

**Features:**
- Quick customer creation
- Link online and in-store accounts
- Email receipt option
- SMS notifications
- Birthday/anniversary tracking

### 5. Employee Management

**Access Control:**
- PIN-based login
- Role-based permissions
- Time clock integration
- Commission tracking
- Performance metrics

**Permissions:**
- Cashier: Basic sales
- Supervisor: Discounts, returns
- Manager: Reports, settings, refunds
- Admin: Full access

### 6. Reporting & Analytics

**Daily Reports:**
- Sales summary
- Payment breakdown
- Top selling products
- Employee performance
- Hourly sales trends

**Inventory Reports:**
- Stock levels by location
- Low stock alerts
- Inventory turnover
- Shrinkage tracking
- Transfer history

**Financial Reports:**
- Revenue by category
- Profit margins
- Tax collected
- Payment method breakdown
- Commission reports

### 7. Offline Mode

**Capabilities:**
- Continue selling during internet outage
- Local product database cache
- Queue transactions for sync
- Print receipts offline
- Automatic sync when online

**Limitations:**
- No real-time inventory across locations
- No customer lookup (use local cache)
- No online order integration

---

## 🖥️ User Interface Design

### Main POS Screen

```
┌─────────────────────────────────────────────────────────┐
│  Planet Beauty POS    Store: Downtown    Cashier: John  │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [Search Products]  [Scan Barcode]  [Quick Keys]       │
│                                                          │
│  ┌──────────────────────────┐  ┌────────────────────┐  │
│  │  Cart Items             │  │  Customer Info     │  │
│  │  1. Lipstick     $24.99 │  │  Jane Doe          │  │
│  │  2. Face Cream   $45.00 │  │  Loyalty: 250 pts  │  │
│  │  3. Hair Spray   $18.50 │  │  [Change Customer] │  │
│  │                          │  └────────────────────┘  │
│  │  Subtotal:      $88.49  │                          │
│  │  Tax (8.5%):     $7.52  │  ┌────────────────────┐  │
│  │  Total:         $96.01  │  │  Quick Actions     │  │
│  │                          │  │  [Appointments]    │  │
│  │  [Pay] [Discount] [Void]│  │  [Returns]         │  │
│  └──────────────────────────┘  │  [Reports]         │  │
│                                 │  [End Shift]       │  │
│                                 └────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Payment Screen

```
┌─────────────────────────────────────────────────────────┐
│  Process Payment                              Total: $96.01 │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Select Payment Method:                                 │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │
│  │   CASH   │  │   CARD   │  │  GIFT    │  │  SPLIT  │ │
│  │          │  │          │  │   CARD   │  │ PAYMENT │ │
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │
│                                                          │
│  For Cash Payment:                                       │
│  Amount Tendered: [____________]                        │
│  Change Due: $0.00                                      │
│                                                          │
│  [Complete Payment]  [Cancel]                           │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 🔐 Security Features

1. **Authentication**
   - PIN-based employee login
   - Session timeouts
   - Manager approval for sensitive actions

2. **Data Protection**
   - Encrypted storage of PINs
   - Secure payment processing (PCI-DSS)
   - Audit trail of all transactions

3. **Access Control**
   - Role-based permissions
   - Action logging
   - Void/refund authorization

4. **Hardware Security**
   - Cash drawer control
   - Receipt printer pairing
   - Card reader encryption

---

## 📱 Hardware Requirements

### Recommended Setup

**Option 1: All-in-One POS Terminal**
- Touch screen POS terminal (15-17")
- Built-in receipt printer
- Integrated barcode scanner
- Cash drawer
- Card reader (Stripe Terminal)
- **Cost**: ~$1,500-2,500

**Option 2: Budget Setup**
- Tablet (iPad/Android) + stand
- Bluetooth barcode scanner
- Mobile receipt printer
- Manual cash drawer
- Mobile card reader
- **Cost**: ~$500-800

**Option 3: Full Setup**
- Desktop PC + Touch monitor
- USB barcode scanner
- Thermal receipt printer
- Electric cash drawer
- Stripe Terminal S700
- Customer display
- **Cost**: ~$2,000-3,000

---

## 🚀 Implementation Phases

### Phase 1: Core POS (4-6 weeks)
- [ ] Electron app setup with React
- [ ] Product search and barcode scanning
- [ ] Shopping cart management
- [ ] Basic checkout flow
- [ ] Receipt printing
- [ ] Cash drawer integration
- [ ] Employee PIN authentication
- [ ] Local database setup
- [ ] API integration with existing backend

### Phase 2: Inventory & Sync (3-4 weeks)
- [ ] Real-time inventory updates
- [ ] Multi-location inventory
- [ ] Stock transfer system
- [ ] Receive shipments
- [ ] Inventory adjustments
- [ ] Low stock alerts
- [ ] Offline mode support
- [ ] Sync queue management

### Phase 3: Salon Integration (3-4 weeks)
- [ ] Appointment viewing
- [ ] Check-in system
- [ ] Service payment processing
- [ ] Stylist selection
- [ ] Commission tracking
- [ ] Combined retail + service sales
- [ ] Tip processing

### Phase 4: Advanced Features (4-6 weeks)
- [ ] Customer loyalty integration
- [ ] Gift card management
- [ ] Advanced discounting rules
- [ ] Return/exchange workflow
- [ ] Split payments
- [ ] Layaway/holds
- [ ] Email/SMS receipts
- [ ] Customer display

### Phase 5: Reporting & Analytics (3-4 weeks)
- [ ] Daily sales reports
- [ ] Shift reconciliation
- [ ] Inventory reports
- [ ] Employee performance
- [ ] Custom report builder
- [ ] Export to CSV/PDF
- [ ] Dashboard analytics

### Phase 6: Multi-Store & Admin (3-4 weeks)
- [ ] Store management portal
- [ ] Multi-location reporting
- [ ] Centralized inventory
- [ ] Employee management
- [ ] Store-to-store transfers
- [ ] Consolidated analytics
- [ ] Remote configuration

---

## 💰 Cost Estimates

### Development Costs
- Phase 1: $15,000 - $20,000
- Phase 2: $12,000 - $15,000
- Phase 3: $12,000 - $15,000
- Phase 4: $15,000 - $20,000
- Phase 5: $10,000 - $12,000
- Phase 6: $12,000 - $15,000
- **Total Development**: $76,000 - $97,000

### Hardware Costs (per location)
- Basic Setup: $500 - $800
- Standard Setup: $1,500 - $2,500
- Premium Setup: $2,000 - $3,000

### Monthly Operational Costs
- Stripe Terminal fees: 2.7% + $0.05 per transaction
- Cloud hosting (if needed): $50 - $200/month
- Support & maintenance: $500 - $1,000/month

---

## 🎓 Training & Documentation

### Training Materials
1. **Quick Start Guide** (15 minutes)
   - Basic checkout flow
   - Common tasks
   - Emergency procedures

2. **Cashier Training** (2 hours)
   - Product lookup
   - Processing sales
   - Handling returns
   - Cash management

3. **Manager Training** (4 hours)
   - Opening/closing procedures
   - Report generation
   - Inventory management
   - Employee management

4. **Video Tutorials**
   - Setup and installation
   - Daily operations
   - Troubleshooting

### Documentation
- User manual
- API documentation
- Troubleshooting guide
- Hardware setup guide

---

## 🔄 Integration Points with E-commerce

1. **Shared Product Database**
   - Single source of truth for products
   - Synchronized pricing and descriptions
   - Unified SKU system

2. **Unified Inventory**
   - Real-time stock updates
   - Prevent overselling
   - Reserve stock for online orders

3. **Customer Data**
   - Linked customer accounts
   - Unified loyalty program
   - Purchase history across channels

4. **Order Fulfillment**
   - Buy online, pick up in store (BOPIS)
   - In-store returns of online orders
   - Store inventory visibility online

5. **Analytics**
   - Combined sales reporting
   - Cross-channel customer insights
   - Unified business intelligence

---

## 🐛 Testing Strategy

### Unit Tests
- Component testing (React)
- API endpoint testing
- Database operations
- Calculation accuracy

### Integration Tests
- Payment processing
- Inventory sync
- Receipt printing
- Hardware integration

### User Acceptance Testing
- Cashier workflows
- Manager functions
- Edge cases
- Performance testing

### Load Testing
- Concurrent transactions
- Offline sync scenarios
- Large inventory databases
- Multi-location stress tests

---

## 📈 Success Metrics

### Performance Metrics
- Transaction speed: < 30 seconds average
- System uptime: > 99.5%
- Sync latency: < 5 seconds
- Offline capability: 8+ hours

### Business Metrics
- Checkout time reduction
- Inventory accuracy improvement
- Employee efficiency gains
- Customer satisfaction scores

---

## 🛠️ Maintenance & Support

### Regular Maintenance
- Monthly software updates
- Quarterly hardware inspections
- Annual full system audit
- Daily database backups

### Support Levels
- Tier 1: Basic troubleshooting (phone/email)
- Tier 2: Technical support (remote access)
- Tier 3: On-site support (hardware issues)
- Emergency: 24/7 critical issues

---

## 📋 Next Steps

1. **Approval**: Review and approve this design document
2. **Budget**: Allocate funds for development and hardware
3. **Timeline**: Set project start date and milestones
4. **Team**: Assemble development team or hire contractor
5. **Pilot**: Select 1-2 stores for initial rollout
6. **Feedback**: Gather user feedback and iterate
7. **Rollout**: Deploy to remaining locations

---

## 📞 Questions & Discussion

For questions or to discuss implementation details, please open an issue or contact the development team.

---

**Document Version**: 1.0  
**Last Updated**: December 15, 2024  
**Status**: Proposal - Pending Approval
