# Prompt Journal

### Create CLAUDE.md with Claude Code

1. Revise CLAUDE.md to also include requirements for semantic HTML, accessiblility, intrinsic web design, and usability, so that proper accessibility web development requirements are followed.
    - Claude Code created a CLAUDE.md by reading through the existing skeleton and our design plan as the base instructions for Claude Code to work with. We asked Claude Code to revise these instructions to include requirements for semantic HTML, accessibility, and intrinsic web design. 

### Create a New Plan Form Component

1. Create the form component that should be displayed on the home page, where the user can create a new plan by entering the following information: "Company, Role, Days from Interview, and which interview question types they are expecting (this should be check boxes of options Technical, Behavioral, and System Design).
2. Create an atom with a label + input combo from the input fields in PlanForm, then use that atom in PlanForm.
3. Create an atom for the checkboxes items as well. 

### Create a Plan List Component

1. Create the plans component, which should be displayed below the plan form on the home page. It will display all the plans the user has created in a list, and each one will show up as Company - Role. Create some mock data that can be displayed in a JSON file. 
2. The data should follow the format stated in design-plan.md.
3. Use Next.js Link component instead of anchor tags.
    - At this point it generated a complete PlansList component, and I extracted each PlansListItem into its own component as a molecule. PlansList now uses this PlansListItem component.

### Create a Loading Screen Component

1. Create a loading screen component that will display when user is waiting for their plan to generate. This is documented in design-plan.md. This is not being used yet since we haven't made our API.

### Create a Plan Details Component

1. Create a plan details component that will display the details for each plan. This is documented in design-plan.md. It should use the detailed data for a single plan. Keep the styles consistent with the rest of the app. User can navigate to this screen by clicking on a PlansListItem on the home page. Use Next.js's dynamic routing to achieve this. Create the necessary sub-components as needed, like Progress Bar and Day Card.
    - This was a pretty big task that involved creating multiple components, but Claude did really well. It created all the components that we wanted while following all the requirements we previously listed. We didn't need to change much besides some file structures.
2. Plan Details's page.js should be a server component that should be used to fetch data. The client logic of handling states should be handled by a separate client component. 
    - We wanted to set up the Plan details page as a server component so we can easily convert it to fetching real data from an API later. This created a separate client component that tracks state and display the data it gets.
    - The only error Claude missed is that getting the params from a URL in the server component is an async function, and we need to await it to actually get the data.

### Debugging why server side query doesn't work and also passing variables into query 

1. This is my current query for GET_PLAN how can you get the query when there is a variable that is being passed inside of it
you cant use useState in a server component what should i do in this case? 
    - We were setting up GraphQL by hand, and we ran into a bug that took as a while to debug. Formatting the query on the client side with a variable required some research and prompting.

### Adding an ID to our data schema for items

1. Look at my data.json, we need an ID for each of item in items for each day to support the checking off function on each item. Modify the data.json file to do this.

### Create a GraphQL mutation to handle marking items in a day as completed

1. Create a GraphQL mutation to handle marking items in a day as completed. This should be called when user clicks the checkbox of an item, and it will update our data and on the interface. The progress bar should also update.
    - Claude Code did this in one shot, awesome!

### Setup up Claude API connection and initial prompt writeup

1. Generate a prompt for Claude that will creates a detailed study plan for job interviews. The model will receive multiple variables as its input: ${schema}
The schema of our data is given by schema.js. For a given company (e.g. Google, Meta, Microsoft) if technical is true, you should use web search to find the most common Leetcode questions asked by the company. If behavioral is true, search for or generate behavioral that fits the company given by the input. If systemDesign is true, search or generate system design questions that holds strong rationale and reasoning.
2. We want to have the Claude output message to be a Structured Output. Can you look through our data.json to get the template for our study plan and modify our Claude model call parameters to ensure the message returned is structured in the same fashion.
3. Look at how I set up our claude api call in generatePlan.js and the structured output we want to do. Is it correct?
    - Claude Code identified 6 major issues:
      - Token limit too low (1024 → should be 8192)
      - ID field in schema shouldn't be Claude-generated (should be server-side)
      - Prompt variables not interpolated properly
      - No response parsing or data persistence
      - Type enum mismatch (leetcode vs ds_algo)
      - Missing $schema in JSON schema
    - Fixed all 6 issues including proper prompt interpolation, ID generation server-side, response parsing, and saving to data.json
5. Getting error: "betas: Extra inputs are not permitted"
    - Removed both `betas` and `output_schema` parameters. Structured outputs may not be available yet, so relying on prompt instructions for JSON format instead.
6. The API returns, but it contains output that is not exactly the structured json that I asked for. I got the value the response returned here, this is in response.content: [array with tool uses and multiple text blocks]
    - When using web search tools, Claude returns multiple content blocks. JSON is in the LAST text block, not first, and it is wrapped in markdown code fences. This is fixed by filtering for text blocks, taking the last one, and stripping markdown code fences with regex.
7. What does this error mean: ERR GraphQLError: 429 rate_limit_error
    - Rate limit error: Organization has 10,000 input tokens/minute limit
    - Added retry logic with exponential backoff (10s, 20s, 40s waits)

### Add minutes per day input to form

1. Add a minutes per day input field to the form on the front-end. Currently this is being generated by the Claude API call, but we want to give user the option to set how many minutes per day they want to spend preparing.
    - Don't want to let AI control this. We tested this and AI planned for 4 hours per day, which is pretty heavy.

### Display loading screen when we are waiting for API response

1. I want to use my LoadingScreen component when the user is waiting for their plan to generate and then get navigated to the new page when it is done. I have dynamic routing set up with Next.js, and the API call works.
2. Make the loading screen show up as a modal, because this planform component is actually just one component on the home page, so the loading screen isnt replacing the other sections right now.
3. Display the error message when something fails.

### Creating a delete plan option

1. Where should I place the delete button in the html code so that it appears in the top right of the article element?
    - I needed to add a button element outside of the Link element.
    - Also use the trash icon SVG to better represent the functionality.
    - Use `absolute top-2 right-2 (or top-4 right-4)` to position the button in the top right.
    - Also add hover styling so it's clear to users that the button is clickable.
2. There's issues with deleting a plan. No changes can be seen when deletePlan is executed. Even though no error is being reported when I use the delete button, the plan is not being deleted. What could be the issue here?
    - Several issues were found:
        - Parameter name mismatch between the schema and resolver
        - Variable name mismatch in GraphQL query
        - No UI refresh post-deletion
3. 'Export mutate doesn't exist in target module'. I have encountered this error when attempting to start the website.
    - Copliot identified that `mutate` from SWR isn't available in server components. 
    - Instead, Copliot suggested that I should pass mutate from the parent component, PlansList, that uses useSWR instead.
    - Also added an onDelete callback prop so the list page can be refreshed after successful deletion.

### Improving semantics of code base (atoms)

1. for the following pieces of code, please help us make it maintain semantic standards as well as preventing div soup. Do not change the original intention of the code or the functionality of the code, the only thing that should change is the semantics like the inclusion of aria labels
    - Please make sure to replace the div sections with semantic sections unless you believe that they are absolutely necessary to the code

### Improving semantics and accesibility (molecules)

1. For the following code, can you identify any areas where semantic HTML elements can be used to reduce 'div soup' issues?

### Write README for how to run the project locally

1. Write a short introduction for this tool and instructions to running it locally in README.md, include getting and setting a ANTHROPIC API KEY.