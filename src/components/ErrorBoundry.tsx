const ErrorBoundry = () => {
  return (
    <div>ErrorBoundry</div>
  )
}

export default ErrorBoundry


// this component is used to catch errors in the component tree and display a fallback UI. It can be used to wrap components that may throw errors during rendering, lifecycle methods, or constructors. When an error is caught, it can display an error message or a fallback UI instead of crashing the entire application.