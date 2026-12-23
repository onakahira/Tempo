import Anthropic from "@anthropic-ai/sdk";
import fs from "fs";
import path from "path";
import { addPlan } from "@/data/data_functions";
import { v4 as uuidv4 } from 'uuid';

export async function generatePlan(formData) {
    console.log("Generating plan...");

	const company = formData.company;
	const role = formData.role;
	const days = formData.days;
	const minutesPerDay = formData.minutesPerDay;
	const technical = formData.types.technical;
	const behavioral = formData.types.behavioral;
    const systemDesign = formData.types.systemDesign;

    const filePath = path.join(process.cwd(), "app/api/claude/prompt.md");
    let prompt = fs.readFileSync(filePath, "utf-8");

    // Interpolate variables into prompt
    prompt = prompt
        .replace(/\$\{company\}/g, company)
        .replace(/\$\{role\}/g, role)
        .replace(/\$\{days\}/g, days)
        .replace(/\$\{minutesPerDay\}/g, minutesPerDay)
        .replace(/\$\{technical\}/g, technical)
        .replace(/\$\{behavioral\}/g, behavioral)
        .replace(/\$\{systemDesign\}/g, systemDesign)
        .replace(/\$\{Math\.ceil\(days \* 0\.3\)\}/g, Math.ceil(days * 0.3))
        .replace(/\$\{Math\.floor\(days \* 0\.8\)\}/g, Math.floor(days * 0.8))
        .replace(/\$\{Math\.floor\(days \* 2\)\}/g, Math.floor(days * 2))
        .replace(/\$\{Math\.floor\(days \* 4\)\}/g, Math.floor(days * 4));

	const anthropic = new Anthropic({
        apiKey: process.env.ANTHROPIC_API_KEY,
    });

	let response;
	let retries = 0;
	const maxRetries = 3;

	while (retries < maxRetries) {
		try {
			response = await anthropic.messages.create({
				model: "claude-sonnet-4-5",
				max_tokens: 8192,
				tools: [
					{
						type: "web_search_20250305",
						name: "web_search",
						max_uses: 5,
					},
				],
				messages: [
					{
						role: "user",
						content: prompt,
					},
				],
			});
			break; // Success, exit loop
		} catch (error) {
			if (error.status === 429) {
				// Rate limit error
				retries++;
				if (retries >= maxRetries) {
					throw new Error(`Rate limit exceeded after ${maxRetries} retries. Please wait a minute and try again.`);
				}
				// Exponential backoff: wait 2^retries * 10 seconds
				const waitTime = Math.pow(2, retries) * 10000;
				console.log(`Rate limit hit. Waiting ${waitTime/1000} seconds before retry ${retries}/${maxRetries}...`);
				await new Promise(resolve => setTimeout(resolve, waitTime));
			} else {
				// Other error, rethrow
				throw error;
			}
		}
	}

    // Find the last text block in the response (after tool uses)
    const textBlocks = response.content.filter(block => block.type === 'text');
    const lastTextBlock = textBlocks[textBlocks.length - 1];

    if (!lastTextBlock) {
        throw new Error('No text response found from Claude');
    }

    // Extract JSON from markdown code block if present
    let jsonText = lastTextBlock.text;

    // Remove markdown code fences if present (```json ... ``` or ``` ... ```)
    const codeBlockMatch = jsonText.match(/```(?:json)?\s*\n([\s\S]*?)\n```/);
    if (codeBlockMatch) {
        jsonText = codeBlockMatch[1];
    }

    // Parse the JSON response
    const generatedPlan = JSON.parse(jsonText);

    // Generate a unique plan ID that will be used for item IDs
    const planId = uuidv4();

    // Generate IDs for each item in each day
    generatedPlan.days.forEach((day, dayIndex) => {
        day.items.forEach((item, itemIndex) => {
            // Generate ID in format: {planId}-d{day}-i{itemIndex}
            item.id = `${planId}-d${day.day}-i${itemIndex}`;
        });
    });

    // Add timestamps
    const now = new Date().toISOString();
    generatedPlan.createdAt = now;
    generatedPlan.updatedAt = now;

    // Save to data.json using addPlan with our generated planId
    const savedPlan = addPlan(generatedPlan, planId);

    return savedPlan;
}
