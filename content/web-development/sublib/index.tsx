import { Screenshot, type ProjectWriteupProps } from '../../../src/ProjectWriteup';

export default function SubliBWriteup(props: ProjectWriteupProps) {
  return (
    <>
      <h2>Project</h2>
      <p>
        Subli’B is a website for a personalized sublimation business in Guápiles, Pococí, Limón, Costa Rica. It supports the business with administration tools for inventory, finances, cost calculation, quotations, and related workflows.
      </p>

      <h2>Implementation</h2>
      <p>
        The project uses an Express backend written in JavaScript with a PostgreSQL database. The database structure and backend were built for the client project, with the interface adapted to the requested budget and visual direction.
      </p>

      <h2>Links</h2>
      <p>
        The live website and public source repository are linked above. The repository also contains the user manual, pricing calculator guide, and database schema documentation.
      </p>
      <p><Screenshot name="homepage.png" alt="Subli’B homepage" {...props} /></p>
    </>
  );
}
