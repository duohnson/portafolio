import ProjectWriteup, { type ProjectWriteupProps } from '../../src/ProjectWriteup';

export const project = {
  "platform": "Client project",
  "title": "Subli'B",
  "description": "A custom business management website for a local personalized sublimation shop.",
  "tags": [
    "Express",
    "JavaScript",
    "PostgreSQL",
    "Inventory"
  ],
  "website": "https://subli-b.com/",
  "repository": "https://github.com/duohnson/subli-b"
};

const writeup = `## Project

Subli’B is a website for a personalized sublimation business in Guápiles, Pococí, Limón, Costa Rica. It supports the business with administration tools for inventory, finances, cost calculation, quotations, and related workflows.

## Implementation

The project uses an Express backend written in JavaScript with a PostgreSQL database. The database structure and backend were built for the client project, with the interface adapted to the requested budget and visual direction.

## Links

The live website and public source repository are linked below. The repository also contains the user manual, pricing calculator guide, and database schema documentation.

![Subli’B homepage](homepage.png)`;

export default function sublibWriteup(props: ProjectWriteupProps) {
  return <ProjectWriteup {...props} content={writeup} />;
}
