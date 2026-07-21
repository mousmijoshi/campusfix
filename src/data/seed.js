// Category metadata: which team handles it, and the SLA window (hours)
// used to compute each ticket's deadline.
export const CATEGORIES = {
  Electrical: { team: "Electrical Team", slaHours: 6 },
  Plumbing: { team: "Plumbing Team", slaHours: 12 },
  Furniture: { team: "Carpentry Team", slaHours: 48 },
  Cleaning: { team: "Housekeeping", slaHours: 24 },
  Other: { team: "General Facilities", slaHours: 48 },
};

export const STATUSES = ["Submitted", "Assigned", "In Progress", "Resolved"];

const hoursAgo = (h) => new Date(Date.now() - h * 60 * 60 * 1000).toISOString();
const hoursFromNow = (h) => new Date(Date.now() + h * 60 * 60 * 1000).toISOString();

let idCounter = 2031;
export const nextTicketId = () => `WO-${idCounter++}`;

export const seedTickets = [
  {
    id: "WO-2028",
    category: "Electrical",
    block: "Block C",
    room: "204",
    description: "Tube light flickering constantly, strains eyes during evening study hours.",
    status: "In Progress",
    reporter: "Aditi R.",
    createdAt: hoursAgo(4),
    deadline: hoursFromNow(2),
    team: CATEGORIES.Electrical.team,
  },
  {
    id: "WO-2019",
    category: "Plumbing",
    block: "Hostel B",
    room: "Wing 2 Washroom",
    description: "Tap in the common washroom has been leaking continuously since yesterday.",
    status: "Assigned",
    reporter: "Rohan K.",
    createdAt: hoursAgo(3),
    deadline: hoursFromNow(9),
    team: CATEGORIES.Plumbing.team,
  },
  {
    id: "WO-2011",
     category: "Furniture",
