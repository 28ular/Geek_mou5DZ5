import { useCallback, useMemo, useState } from "react";

export const FilteredList = () => {
    const [users, setUsers] = useState([
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
        { id: 3, name: "Charlie" },
    ]);

    const [filter, setFilter] = useState("");

    const findUsers = useMemo(() => {
        console.log("render findUsers");
        return users.filter((user) =>
            user.name.toLowerCase().includes(filter.toLowerCase())
        );
    }, [users, filter]);

    const addUsers = useCallback(() => {
        console.log("addUsers");
        setUsers((prevState) => [
            ...prevState,
            { id: prevState.length + 1, name: `User${prevState.length + 1}` },
        ]);
    }, []);

    return (
        <>
            <input
                type="text"
                placeholder="filter name"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
            />

            <button onClick={addUsers}>Add User</button>

            <ul>
                {findUsers.map((user) => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </>
    );
};
