const ErrorBoundry = () => {
  return (
    <div>ErrorBoundry</div>
  )
}

export default ErrorBoundry


// this component is used to catch JavaScript errors anywhere in the child component tree, log those errors, and display a fallback UI instead of the component tree that crashed. It helps to prevent the entire application from crashing due to an error in a single component.