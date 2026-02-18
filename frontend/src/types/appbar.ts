export type AppBarLink = { label: string; to: string };

export type AppBarProps = {
  teamName?: string;
  teamCountry?: string;
  budget?: number | null;
  budgetVisible: boolean;
  onToggleBudget: () => void;
  onSignOut: () => void;
  links: AppBarLink[];
};