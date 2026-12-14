export const organization = {
  foundedYear: 2002,
  communesServed: 62,
  regionsCovered: 5,
  partnersCount: 8,
} as const;

export const yearsOfExperience = new Date().getFullYear() - organization.foundedYear;
