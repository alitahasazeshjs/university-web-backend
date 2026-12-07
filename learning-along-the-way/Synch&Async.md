## Synchronous 
- Do one task, finish it, then move to the next task.
<pre>
console.log("I am starting");
console.log("I am learning JavaScript");
console.log("I am finishing");

I am starting
I am learning JavaScript
I am finishing
</pre>
## Asynchronous 
- Start a task that may take time, allow other work to continue, and handle the result when it becomes available.
- It means JavaScript can arrange for operations to complete later without blocking the current execution.

## Event Loop (Basic Idea)
- The event loop helps JavaScript execute asynchronous callbacks when they are ready, without blocking synchronous code while waiting.
<pre>
console.log("A");
setTimeout(() => {
    console.log("B");
}, 0);
console.log("C");

A
C
B

How JavaScript executes this example
1. Print A
   JavaScript executes the first synchronous statement.
2. Schedule the timer
   setTimeout schedules its callback. The callback is not executed immediately.
3. Print C
   JavaScript continues executing the remaining synchronous code.
4. Execute the callback
   Once the call stack is clear and the timer callback is eligible to run, the event loop allows it to execute.
</pre>

## Promise
- We've finally reached one of the most important concepts.
- Imagine you order a pizza.
- You pay for it, and the restaurant gives you an order confirmation.
- But your pizza isn't ready yet.
- What do you have?
- You have a promise that the restaurant will give you a pizza.
- There are three possible states:
- The three states of a Promise
    <pre>
        1. Pending
            Waiting
            The pizza hasn't arrived yet. The restaurant hasn't confirmed success or failure.

        2. Fulfilled
            Success
            Your pizza is ready and delivered.

        3. Rejected
            Failure
            Something went wrong. The restaurant couldn't fulfill your order.
    </pre>
- A JavaScript Promise works similarly.
- **A Promise is an object that represents the eventual success or failure of an asynchronous operation.**
<pre>
const myPromise = fetch("https://example.com/api/students");
</pre>
- fetch() starts an HTTP request.
- It returns a Promise.
- The Promise is initially pending.
- Eventually, the request succeeds or fails.

- myPromise doesn't contain the actual response data immediately. 
- It contains a Promise representing the operation. (Important)

- ### How do we get result of a Promise?
    - **Approach A**: .then() and .catch()
    - **.then()** Runs a callback when the Promise fulfills.
        - It gives you the successful result.
    - **.catch():** Runs a callback when the Promise rejects (or an error is thrown in the preceding Promise chain).
        - It handles the failure.
    - .then() returns another Promise. That's why we can chain multiple .then() calls.
    <pre>
    fetch("https://example.com/api/students")
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    });
    </pre>
    - **Approach B:** async and await
    <pre>
    async function getStudents() {
        const response = await fetch("https://example.com/api/students");

        const data = await response.json();

        console.log(data);
    }

    getStudents();
    - The result is essentially the same, but the code looks more like ordinary step-by-step JavaScript.
    - This is why developers love async/await.
    </pre>
    - **async**: tells JavaScript that this function returns a Promise. or async makes a function return a Promise.
    <pre>
    - even if you enter an ordinary value:
    async function getNumber() {
        return 10;
    }
    - JavaScript wraps that value in a fulfilled Promise.

    function getNumber() {
        return Promise.resolve(10);
    }
    - These are equivalent in their returned value behavior.
    </pre>
    - **await:**: Pauses the execution of an async function until a Promise settles (finishes), then gives you its fulfilled result or throws its rejection as an error.
    - if the promise is successful, the rest of the async function code will run
    - if the promise is failur, await will return the rejection reason as error, and the catch block's code runs, the rest of the async function code is skipped
    <pre>
    async function getStudents() {
        console.log("A");
        const response = await fetch("https://example.com/api/students");
        console.log("B");
    }

    getStudents();
    console.log("C");

    - Output: A C B
    - Why?
    - Step 1: console.log("A"); Prints A.
    - Step 2: const response = await fetch("https://example.com/api/students");
        - JavaScript starts the HTTP request.
        - But the response isn't ready yet.
        - So await pauses the execution of the getStudents() function at this point.
        - Important: It does NOT freeze the entire JavaScript program.
        - JavaScript can continue executing other work.
    - Step 3: console.log("C");
        - The rest of the main synchronous code executes, so C is printed.
    - Step 4: The HTTP request eventually finishes.
        - The Promise fulfills, and JavaScript resumes the getStudents() function.
    </pre>