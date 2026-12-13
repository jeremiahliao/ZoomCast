export enum InputType {
  SHORT,
  LONG, 
}

interface InputProps {
  label: string;
  type: InputType
  setInput: (text: string) => void;
}

export function TextInput(props: InputProps) {
  return (
    <label className="form-field">
      <span className="form-label">{props.label}</span>
      {props.type === InputType.LONG ? (
        <textarea
          className="form-control form-control-long"
          rows={3}
          required
          onChange={(event) => props.setInput(event.target.value)}
        />
      ) : (
        <input
          className="form-control"
          type="text"
          required
          onChange={(event) => props.setInput(event.target.value)}
        />
      )}
    </label>
  );
}
