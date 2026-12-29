// Publishing approvals. `npm run deploy` stops while anything here is unapproved.
//   approved: set to true only after you have the permission.
//   visible:  set to false to hide those entries from the website.
export const approvals = {
  isolved: { label: 'isolved project details', visible: true, approved: false },
  flourish: { label: 'Flourish Counseling Space', visible: true, approved: false },
}

// Entries tagged with `approval: '<key>'` follow the switches above.
export const isVisible = (item) => !item.approval || approvals[item.approval].visible
