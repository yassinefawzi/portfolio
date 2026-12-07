export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function buildMailto({
  email,
  name,
  senderEmail,
  projectType,
  message,
}: {
  email: string;
  name: string;
  senderEmail: string;
  projectType: string;
  message: string;
}) {
  const subject = encodeURIComponent(`Project enquiry — ${projectType}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${senderEmail}\nProject type: ${projectType}\n\n${message}`,
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
