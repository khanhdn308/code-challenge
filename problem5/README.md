# tech-challenge/problem5/README.md

# problem5

This is a TypeScript-based Express application that demonstrates a simple CRUD API for managing resource.

## Project Structure

```
problem5
├── src
│   ├── app.ts                # Main application file
│   ├── server.ts             # Server entry point
│   ├── controllers           # Contains controller files
│   │   └── index.ts          # Exports all controllers
│   ├── routes                # Contains route files
│   │   └── index.ts          # Exports all routes
│   └── types                 # Contains TypeScript type definitions
│       └── index.ts          # Exports all types
├── package.json              # NPM package configuration
├── tsconfig.json             # TypeScript configuration
└── .env                      # Environment variables
```

## Installation

1. Clone the repository:
   ```

2. Navigate to the project directory:
   ```
   cd problem5
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Make sure to run your mongodb local server and have a database name `local` for the app to connect to 

2. Start the application:
   ```
   npm run dev
   ```

## API Endpoints

- `POST /resources` - Create a new resource
- `GET /resources` - Retrieve all resources or search by name (use `?name=pattern`)
- `GET /resources/:id` - Retrieve a resource by ID
- `PUT /resources/:id` - Update a resource by ID
- `DELETE /resources/:id` - Delete a resource by ID

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.
