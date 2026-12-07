# What is NodeJS?
- **Node.js is a JavaScript runtime environment that allows us to execute JavaScript outside the browser.**
- Let's understand that definition.
    - Normally, where does JavaScript run?
    - Traditionally, JavaScript runs inside web browsers.
For example, when you write:
<pre>
    const name = "Ali";
    console.log(name);
</pre>

Your browser's JavaScript engine can execute this code.

But imagine you want to use JavaScript to:
- Create a backend server.
- Connect to a database.
- Read and write files.
- Handle requests from different users.
- Build APIs.

- But
    - You need a way to execute JavaScript outside the browser.
    - You need a way to execute JavaScript outside the browser.
    - That's where Node.js comes in.
    - Node.js provides an environment where JavaScript can run on your computer or a server without needing a browser.
<pre>
Without Node.js
JavaScript code ----> Browser's JavaScript engine

With Node.js
JavaScript code  -----> Node.js runtime
</pre>

- ## But how does Node.js execute JavaScript?
    - Node.js uses the V8 JavaScript engine, the same engine used by Google Chrome.
    - V8 is responsible for executing JavaScript code.
    Node.js adds additional capabilities around the engine, such as:
        - File system access.
        - Networking.
        - Creating HTTP servers.
        - Operating system interaction.
        - Working with processes.

- This allows JavaScript to interact with files on your computer.
- A browser's JavaScript environment doesn't provide this same unrestricted filesystem access.
- **Important**: Node.js is not a programming language. JavaScript is the language; Node.js is the runtime that executes it.

# What is Express?
- **A framework is a pre-built structure that helps developers build applications without having to create everything from scratch.**
- **Express provides convenient tools for building web servers and handling HTTP requests and responses using Node.js.**

- Let's use a real-life example.
- Imagine you want to build a house.
- You need:
    - A foundation.
    - Walls.
    - Doors and windows.
    - Electricity and plumbing.
    - A structure that connects everything.
- You could build everything yourself, starting from nothing. But that would take a lot of time.
- Instead, imagine someone gives you a prepared structure, some essential components, and rules for how everything should be organized.
- You can focus on building your actual house rather than reinventing everything.
- That's the basic idea behind a framework in programming.
- **A framework provides you with:**
    - A predefined structure.
    - Built-in functionality.
    - Rules and conventions.
    - Tools that help you build applications faster.