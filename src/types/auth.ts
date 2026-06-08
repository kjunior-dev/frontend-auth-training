export type AuthMode = "login" | "register";

export type AuthFieldName = "name" | "email" | "password";

export type AuthField = {
  label: string;
  name: AuthFieldName;
  type: "text" | "email" | "password";
  placeholder: string;
};

export type User = {
  user:{
    id: string;
    name: string;
    email: string;
  }
};
