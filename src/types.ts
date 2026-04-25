export type Team = 'Orion' | 'Pulsar' | 'Vega' | 'All';

export interface Contact {
  name: string;
  role: string;
  detail: string;
  team: Team;
  initials: string;
  color: string;
  jira?: string;
  warn?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  tags: Tag[];
  link?: {
    text: string;
    url: string;
  };
  contacts?: Contact[];
  jiraChips?: string[];
  slackChips?: string[];
  relatedIds?: string[];
  team?: Team;
}

export interface Tag {
  label: string;
  type: 'tip' | 'resource' | 'warn';
}

export interface Section {
  id: string;
  title: string;
  icon: string;
  items: FAQItem[];
}
