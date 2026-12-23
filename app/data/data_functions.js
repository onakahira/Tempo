import { v4 as uuidv4 } from 'uuid';
import path from 'path';

import fs from "fs";

// IMPORTANT: use process.cwd() so it works inside Next.js
const filePath = path.join(process.cwd(), "data/data.json");


function loadPlansFromFile() {
  const fileContent = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(fileContent);
}

export function savePlans(updatedPlansObject) {
  // Save the entire data object structure, not just plans
  const dataToSave = {plans: updatedPlansObject};
  fs.writeFileSync(
    filePath,
    JSON.stringify(dataToSave, null, 2),
    "utf-8"
  ); 
}

export function getPlans(){
    const plans = loadPlansFromFile().plans;
    return Object.entries(plans).map(([id, data])=>({id, ...data}));

}

export function deletePlan(planId) {
    const plans = loadPlansFromFile().plans;
    delete plans[planId];
    savePlans(plans);
    return true
}

export function addPlan(newPlan, providedId = null){
    //remember to generate unique id
    const plans = loadPlansFromFile().plans;
    const newId = providedId || uuidv4();
    plans[newId] = newPlan;
    savePlans(plans);

    return { id: newId, ...plans[newId] }; // Include the ID in the return
}

export function getPlanById(id){
    const plans = loadPlansFromFile().plans;
    return { id, ...plans[id] }
}

export function toggleItemCompleted(planId, itemId) {
    const plans = loadPlansFromFile().plans;
    const plan = plans[planId];

    if (!plan) {
        throw new Error(`Plan with id ${planId} not found`);
    }

    // Find the item across all days and toggle its completed status
    let itemFound = false;
    for (const day of plan.days) {
        const item = day.items.find(item => item.id === itemId);
        if (item) {
            item.completed = !item.completed;
            itemFound = true;
            break;
        }
    }

    if (!itemFound) {
        throw new Error(`Item with id ${itemId} not found in plan ${planId}`);
    }

    // Update the updatedAt timestamp
    plan.updatedAt = new Date().toISOString();

    // Save the updated plans
    savePlans(plans);

    return { id: planId, ...plan };
}




