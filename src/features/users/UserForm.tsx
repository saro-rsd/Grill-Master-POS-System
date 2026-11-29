import { useState } from "react";
import type { FormEvent } from "react";
import type { Role, User } from "../../types/User";

export type UserData = Pick<User, "name" | "username" | "role">;
