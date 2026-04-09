import React from "react";
import UserItem from "./UserItem";
export default function UsersList({ products, onEdit, onDelete }) {
if (!products.length) {
return <div className="empty">Пользователей пока нет</div>;
}
return (
<div className="list">
{products.map((u) => (
<UserItem key={u.id} product={u} onEdit={onEdit} onDelete=
{onDelete} />
))}
</div>
);
}