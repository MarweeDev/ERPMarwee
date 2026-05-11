import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { BankAccountType, CertificateStatus, EmployeeStatus, EmploymentType, PrismaClient, UserRole } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Admin123*', 10);

  const company = await prisma.company.upsert({
    where: { id: '11111111-1111-4111-8111-111111111111' },
    update: {
      name: 'Marwee',
      legalName: 'Marwee SAS',
      taxId: '901000000-1',
      email: 'contacto@marwee.co',
      phone: '+57 601 781156',
      city: 'Bogota',
      country: 'Colombia',
      isActive: true
    },
    create: {
      id: '11111111-1111-4111-8111-111111111111',
      name: 'Marwee',
      legalName: 'Marwee SAS',
      taxId: '901000000-1',
      email: 'contacto@marwee.co',
      phone: '+57 601 781156',
      city: 'Bogota',
      country: 'Colombia',
      isActive: true
    }
  });

  const admin = await prisma.profile.upsert({
    where: { email: 'admin@marwee.co' },
    update: {
      fullName: 'Administrador Marwee',
      passwordHash,
      role: UserRole.admin,
      isActive: true
    },
    create: {
      fullName: 'Administrador Marwee',
      email: 'admin@marwee.co',
      passwordHash,
      role: UserRole.admin,
      isActive: true
    }
  });

  const operations = await prisma.department.upsert({
    where: { id: '22222222-2222-4222-8222-222222222222' },
    update: { name: 'Operaciones', isActive: true },
    create: {
      id: '22222222-2222-4222-8222-222222222222',
      companyId: company.id,
      name: 'Operaciones',
      description: 'Gestion operativa y procesos internos'
    }
  });

  const finance = await prisma.department.upsert({
    where: { id: '33333333-3333-4333-8333-333333333333' },
    update: { name: 'Finanzas', isActive: true },
    create: {
      id: '33333333-3333-4333-8333-333333333333',
      companyId: company.id,
      name: 'Finanzas',
      description: 'Control financiero y administrativo'
    }
  });

  const leadPosition = await prisma.position.upsert({
    where: { id: '44444444-4444-4444-8444-444444444444' },
    update: { name: 'Lider de operaciones', isActive: true },
    create: {
      id: '44444444-4444-4444-8444-444444444444',
      companyId: company.id,
      departmentId: operations.id,
      name: 'Lider de operaciones',
      description: 'Responsable de coordinar procesos internos'
    }
  });

  const analystPosition = await prisma.position.upsert({
    where: { id: '55555555-5555-4555-8555-555555555555' },
    update: { name: 'Analista administrativo', isActive: true },
    create: {
      id: '55555555-5555-4555-8555-555555555555',
      companyId: company.id,
      departmentId: finance.id,
      name: 'Analista administrativo',
      description: 'Apoya gestion documental, pagos y certificados'
    }
  });

  const costCenterOps = await prisma.costCenter.upsert({
    where: { companyId_code: { companyId: company.id, code: 'OPS-001' } },
    update: { name: 'Operacion Marwee', isActive: true },
    create: {
      companyId: company.id,
      code: 'OPS-001',
      name: 'Operacion Marwee',
      description: 'Centro principal de operacion'
    }
  });

  const costCenterAdmin = await prisma.costCenter.upsert({
    where: { companyId_code: { companyId: company.id, code: 'ADM-001' } },
    update: { name: 'Administracion Marwee', isActive: true },
    create: {
      companyId: company.id,
      code: 'ADM-001',
      name: 'Administracion Marwee',
      description: 'Centro administrativo'
    }
  });

  const manager = await prisma.employee.upsert({
    where: { companyId_documentNumber: { companyId: company.id, documentNumber: '1000000001' } },
    update: { status: EmployeeStatus.active },
    create: {
      companyId: company.id,
      costCenterId: costCenterOps.id,
      departmentId: operations.id,
      positionId: leadPosition.id,
      documentType: 'CC',
      documentNumber: '1000000001',
      firstName: 'Laura',
      lastName: 'Moreno',
      email: 'laura.moreno@marwee.co',
      phone: '+57 300 000 0001',
      hireDate: new Date('2025-01-15'),
      employmentType: EmploymentType.employee,
      status: EmployeeStatus.active
    }
  });

  const analyst = await prisma.employee.upsert({
    where: { companyId_documentNumber: { companyId: company.id, documentNumber: '1000000002' } },
    update: { status: EmployeeStatus.active },
    create: {
      companyId: company.id,
      costCenterId: costCenterAdmin.id,
      departmentId: finance.id,
      positionId: analystPosition.id,
      managerEmployeeId: manager.id,
      documentType: 'CC',
      documentNumber: '1000000002',
      firstName: 'Camilo',
      lastName: 'Rojas',
      email: 'camilo.rojas@marwee.co',
      phone: '+57 300 000 0002',
      hireDate: new Date('2025-03-01'),
      employmentType: EmploymentType.contractor,
      status: EmployeeStatus.active
    }
  });

  await prisma.employeeBankAccount.upsert({
    where: { id: '66666666-6666-4666-8666-666666666666' },
    update: { isActive: true },
    create: {
      id: '66666666-6666-4666-8666-666666666666',
      employeeId: manager.id,
      bankName: 'Bancolombia',
      accountType: BankAccountType.savings,
      accountNumber: '1234567890',
      accountHolder: 'Laura Moreno',
      isPrimary: true
    }
  });

  const laborCertificate = await prisma.certificateType.upsert({
    where: { id: '77777777-7777-4777-8777-777777777777' },
    update: { name: 'Certificado laboral', isActive: true },
    create: {
      id: '77777777-7777-4777-8777-777777777777',
      companyId: company.id,
      name: 'Certificado laboral',
      description: 'Constancia laboral general',
      templateKey: 'labor-basic'
    }
  });

  await prisma.certificate.upsert({
    where: { id: '88888888-8888-4888-8888-888888888888' },
    update: { status: CertificateStatus.issued },
    create: {
      id: '88888888-8888-4888-8888-888888888888',
      companyId: company.id,
      employeeId: manager.id,
      certificateTypeId: laborCertificate.id,
      title: 'Certificado laboral Laura Moreno',
      status: CertificateStatus.issued,
      filePath: 'certificates/demo-laura-moreno.pdf',
      issuedAt: new Date(),
      createdById: admin.id
    }
  });

  await prisma.document.upsert({
    where: { id: '99999999-9999-4999-8999-999999999999' },
    update: { isActive: true },
    create: {
      id: '99999999-9999-4999-8999-999999999999',
      companyId: company.id,
      employeeId: analyst.id,
      title: 'Contrato de prestacion de servicios',
      documentType: 'Contrato',
      filePath: 'documents/demo-contrato-camilo.pdf',
      createdById: admin.id,
      isActive: true
    }
  });

  await prisma.auditLog.create({
    data: {
      companyId: company.id,
      actorProfileId: admin.id,
      action: 'seed',
      entityName: 'system',
      metadata: { message: 'Initial Marwee ERP seed executed' }
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
