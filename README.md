Create a README file to answer the following question-

## 1. What is JSX, and why is it used?  
 JSX means JavaScript XML.It lets us write HTML inside JavaScript. JSX makes the code easier to read and helps build UI faster.  

## 2. What is the difference between State and Props?  
State: 1.Managed inside a component. 2. Can change over time.  
Example: a counter value.  

Props: 1. Data passed from parent to child component. 2. Read-only (cannot be changed by the child).  
 Example: sending a title to a Card component.  

## 3. What is the useState hook, and how does it work?  
useState() is a React Hook to create state in a function component. When state changes, React re-renders the component to show the new value.  

## 4. How can you share state between components in React?  
Put the state in a common parent component. Pass the state and the set function to child components using props. This way, multiple components can use and update the same state.  

## 5. How is event handling done in React?  
Events in React use camelCase names. pass a function to handle the event.  
