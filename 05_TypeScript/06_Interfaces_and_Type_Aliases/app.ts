// ============================================================================
// 06 — Interfaces, Extending, Declaration Merging, Type Aliases & Intersection
// ============================================================================

// 1. Interface: Defines the exact shape of an object
interface User {
  name: string;
  email: string;
  gender?: string; // Optional property (?)
}

function printUser(user: User): void {
  console.log(`User: ${user.name} (${user.email}) | Gender: ${user.gender ?? "Not specified"}`);
}

printUser({ name: "Aarav", email: "aarav@example.com" });

// 2. Extending Interfaces
interface Admin extends User {
  isAdmin: boolean;
}

const adminUser: Admin = {
  name: "Priya",
  email: "priya@example.com",
  isAdmin: true
};
console.log("Admin:", adminUser);

// 3. Interface Declaration Merging
// Two interfaces with the same name automatically merge into one.
interface Account {
  username: string;
}
interface Account {
  role: string;
}
const acc: Account = { username: "dev_alex", role: "editor" };
console.log("Merged interface:", acc);

// 4. Type Aliases, Union (`|`) & Intersection (`&`)
type ID = string | number | null;
let userId: ID = 101;
userId = "usr_101";
console.log("Type alias ID:", userId);

type BasicMember = {
  name: string;
  email: string;
};

type SuperMember = BasicMember & {
  getDetails: (label: string) => void;
};

const member: SuperMember = {
  name: "Rohan",
  email: "rohan@example.com",
  getDetails(label) {
    console.log(`${label}: ${this.name}`);
  }
};
member.getDetails("SuperMember");

// Key Difference:
// - `interface` defines object shapes and supports declaration merging & `extends`.
// - `type` can alias primitives, unions, tuples, and intersections (`&`), and CANNOT be redeclared.
