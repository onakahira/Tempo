import { createSchema } from "graphql-yoga";
import GraphQLJSON from "graphql-type-json";

import {
	getPlans,
	getPlanById,
	toggleItemCompleted,
	deletePlan,
} from "@/data/data_functions";
import { generatePlan } from "../claude/generatePlan";

export const schema = createSchema({
	typeDefs: `
        type Query{
            plans: [Plan]!
            plan(id: ID): Plan
        }
        
        scalar JSON
        type Mutation{
            addPlan(newPlan: JSON!): Plan!
            toggleItemCompleted(planId: ID!, itemId: ID!): Plan!
            deletePlan(id: ID!): Boolean!
        }

        type Plan{
            id: ID
            company: String
            role: String 
            summary: Summary
            days: [DayPlan]
            createdAt: String
            updatedAt: String
        }


        type Summary{
            focus: [String]
            timePerDay: Int
            difficultyCurve: String
        
        }

        type DayPlan{
            day: Int 
            theme: String 
            items: [Item]
        }

        type Item{
            id: ID
            type: String
            title: String
            link: String
            difficulty: String
            est_time: Int
            rationale: String
            completed: Boolean
        }
    
    `,
	resolvers: {
		JSON: GraphQLJSON,

		Query: {
			plans: () => getPlans(),
			plan: (_, { id }) => getPlanById(id),
		},
		Mutation: {
			addPlan: (_, { newPlan }) => generatePlan(newPlan),
			toggleItemCompleted: (_, { planId, itemId }) =>
				toggleItemCompleted(planId, itemId),
			deletePlan: (_, { id }) => deletePlan(id),
		},
	},
});
