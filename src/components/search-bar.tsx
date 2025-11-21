import { SearchCheck } from "lucide-react";

export function SearchBar() {
  return (
    <div>
      <SearchCheck />
      <input type="text" className="input-field" placeholder="Username" />
    </div>
  )
}