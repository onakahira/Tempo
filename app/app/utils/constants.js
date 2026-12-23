export const GET_PLANS = {
	query: `
    query GetPlans{
        plans {
            id
            company
            role
            summary {
                focus
                timePerDay
                difficultyCurve
            }
            days{
                day
            }
            createdAt 
            updatedAt 
        }
    }
  `,
};

export const GET_PLAN = (id) => {
	return {
		query: `
      query GetPlan($id: ID!) {
        plan(id: $id) {
          id
          company
          role
          summary {
            focus
            timePerDay
            difficultyCurve
          }
          days {
            day
            theme
            items {
              id
              type
              title
              link
              difficulty
              est_time
              rationale
              completed
            }
          }
          createdAt
          updatedAt
        }
      }
    `,
		variables: { id },
	};
};

export const TOGGLE_ITEM_COMPLETED = (planId, itemId) => {
	return {
		query: `
      mutation ToggleItemCompleted($planId: ID!, $itemId: ID!) {
        toggleItemCompleted(planId: $planId, itemId: $itemId) {
          id
          company
          role
          summary {
            focus
            timePerDay
            difficultyCurve
          }
          days {
            day
            theme
            items {
              id
              type
              title
              link
              difficulty
              est_time
              rationale
              completed
            }
          }
          createdAt
          updatedAt
        }
      }
    `,
		variables: { planId, itemId },
	};
};

export const DELETE_PLAN = (planId) => {
	return {
		query: `
      mutation DeletePlan($id: ID!) {
        deletePlan(id: $id)
      }
    `,
		variables: { id: planId },
	};
};

export const ADD_PLAN = (data) => {
	return {
		query: `
      mutation AddPlan($data: JSON!) {
        addPlan(newPlan: $data) {
          id
        }
      }
    `,
		variables: { data },
	};
};
