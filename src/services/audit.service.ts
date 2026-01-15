const logs: any[] = [];
class AuditService {
  log(userId: string, action: string, resource: string) {
    logs.push({ userId, action, resource, timestamp: new Date().toISOString() });
  }
  query(start?: string, end?: string) {
    return logs.filter(l => {
      const t = new Date(l.timestamp).getTime();
      return (!start || t >= new Date(start).getTime()) &&
             (!end || t <= new Date(end).getTime());
    });
  }
}
export const auditService = new AuditService();