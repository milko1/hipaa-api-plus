export function redact(obj: any) {
  const clone = JSON.parse(JSON.stringify(obj));
  if (clone.patientId) clone.patientId = "***REDACTED***";
  return clone;
}