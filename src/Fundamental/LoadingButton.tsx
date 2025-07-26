import "./loadingButton.css";

type Props = {
  label: string;
  isLoading: boolean;
  onClick: () => void;
};

export const LoadingButton = ({ label, isLoading, onClick }: Props) => {
  return (
    <button onClick={onClick}>
      {isLoading ? <div className="loader"></div> : label}
    </button>
  );
};
