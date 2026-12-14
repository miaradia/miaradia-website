export type TeamCategory = 'Management' | 'Technical' | 'Field' | 'Support';
export type TeamStatus = 'active' | 'former' | 'available';

export type TeamMemberMeta = {
  id: string;
  name: string;
  category: TeamCategory;
  status: TeamStatus;
  photo?: string;
};

export const teamMeta: TeamMemberMeta[] = [
  {
    id: 'charles',
    name: 'RAKOTONIRINA Charles Gilbert',
    category: 'Management',
    status: 'available',
    photo: '/images/team/charles.jpg',
  },
  {
    id: 'michel',
    name: 'RANDRIAMBOLOLONA Michel',
    category: 'Management',
    status: 'available',
    photo: '/images/team/michel.jpg',
  },
  {
    id: 'christine',
    name: 'RAZAFINIRINA Christine',
    category: 'Support',
    status: 'former',
    photo: '/images/team/christine.jpg',
  },
  {
    id: 'louis',
    name: 'RAFIAFLIANA Louis Parfait',
    category: 'Technical',
    status: 'active',
    photo: '/images/team/louis.jpg',
  },
];
