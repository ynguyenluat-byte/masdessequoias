# masdessequoias

This project is a web application for managing seasonal rentals with online booking, hosted on Azure. The application allows users to browse accommodations, make bookings, and manage their reservations.

## Project Structure

- **frontend/**: Contains the frontend application built with React.
  - **src/**: Source files for the frontend application.
    - **pages/**: Contains the main entry point and dynamic routes.
    - **components/**: Reusable components for the frontend.
    - **services/**: API service functions for backend communication.
    - **styles/**: Global CSS styles.
  - **public/**: Static files, including custom domain configuration.
  - **package.json**: Frontend dependencies and scripts.
  - **tsconfig.json**: TypeScript configuration for the frontend.

- **api/**: Contains the backend API built with Azure Functions.
  - **src/**: Source files for the API.
    - **functions/**: Azure Functions for handling requests.
    - **models/**: Data models for the application.
    - **services/**: Database interaction functions.
  - **host.json**: Configuration for Azure Functions host.
  - **local.settings.json**: Local development settings.
  - **package.json**: API dependencies and scripts.
  - **tsconfig.json**: TypeScript configuration for the API.

- **shared/**: Contains shared types and interfaces used across both frontend and API.

- **infra/**: Infrastructure as code files for deploying Azure resources using Bicep.

- **.gitignore**: Specifies files and directories to be ignored by Git.

- **azure-pipelines.yml**: Configuration for Azure DevOps pipelines.

- **LICENSE**: Licensing information for the project.

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone https://github.com/ynguyenluat-byte/masdessequoias.git
   ```

2. Navigate to the frontend directory and install dependencies:
   ```
   cd masdessequoias/frontend
   npm install
   ```

3. Navigate to the API directory and install dependencies:
   ```
   cd ../api
   npm install
   ```

4. Run the frontend application:
   ```
   cd ../frontend
   npm start
   ```

5. Run the API locally (if applicable):
   ```
   cd ../api
   func start
   ```

## Deployment

The application is designed to be deployed on Azure. Use the provided Bicep templates in the `infra/` directory to provision the necessary Azure resources.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.