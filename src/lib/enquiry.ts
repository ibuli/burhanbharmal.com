import { profile } from './site';

export const enquiryAction = 'website_enquiry';
export const findEnquiryProject = (slug: string | undefined) =>
  profile.projects.find((project) => project.slug === slug);

export interface Enquiry {
  name: string;
  email: string;
  details: string;
  service: string;
  timeline: string;
  project?: string;
}
export function enquiryEmail(input: Enquiry) {
  const project = findEnquiryProject(input.project);
  const subject = `[Website enquiry] ${project?.name || input.service || 'New project'}`;
  const body = [
    `Hi Burhan,`,
    `I’m ${input.name}.`,
    `What I’m working on:\n${input.details}`,
    ...(project ? [`Portfolio reference: ${project.name}`] : []),
    `Type of help: ${input.service || 'I’d like your advice on the right approach.'}`,
    ...(input.timeline ? [`Timing: ${input.timeline}`] : []),
    `You can reach me at ${input.email}.`,
    `Thanks,\n${input.name}`,
  ].join('\n\n');
  return { subject, body };
}
export function prepareEnquiry(email: string, input: Enquiry) {
  const { subject, body } = enquiryEmail(input);
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
