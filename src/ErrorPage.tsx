import { useRouteError, isRouteErrorResponse } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  console.error(error);

  const getErrorMessage = (): string => {
    if (isRouteErrorResponse(error)) return error.statusText;

    if (error instanceof Error) return error.message;

    return "Unknown error";
  };

  return (
    <div id="error-page">
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        <i>{getErrorMessage()}</i>
      </p>
    </div>
  );
};

export default ErrorPage;
