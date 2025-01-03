import React, { ErrorInfo } from "react";

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

const CustomErrorBoundary: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [errorBoundaryState, setErrorBoundaryState] =
    React.useState<ErrorBoundaryState>({
      hasError: false,
      errorMessage: "",
    });

  const handleError = (error: Error, errorInfo: ErrorInfo) => {
    setErrorBoundaryState({
      hasError: true,
      errorMessage: error.message,
    });
    // Log the error details for debugging
    console.error("Error in component:", error);
    console.error("Error info:", errorInfo);
  };

  React.useEffect(() => {
    const onErrorHandler = (event: ErrorEvent) => {
      handleError(event.error, { componentStack: event.error?.stack || "" });
    };

    window.addEventListener("error", onErrorHandler);

    return () => {
      window.removeEventListener("error", onErrorHandler);
    };
  }, []);

  if (errorBoundaryState.hasError) {
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f8d7da",
          color: "#721c24",
          borderRadius: "5px",
          boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2 style={{ margin: "0 0 10px" }}>Oops! Something went wrong.</h2>
        <p style={{ marginBottom: "10px" }}>
          An unexpected error occurred in the application. Please try again
          later.
        </p>
        <pre
          style={{
            backgroundColor: "#f1f1f1",
            padding: "10px",
            borderRadius: "5px",
            fontSize: "14px",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          <strong>Error:</strong> {errorBoundaryState.errorMessage}
        </pre>
      </div>
    );
  }

  return <>{children}</>;
};

export default CustomErrorBoundary;
