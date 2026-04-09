import React from "react";
export default function UserItem({ product, onEdit, onDelete }) {
return (
<div className="userRow">
    <div className="userMain">
        <div className="userINA">
            <div className="userId">#{product.id}</div>
            <div className="userName">{product.name}</div>
            <div className="userTag">#{product.tag}</div>
        </div>
        <div className="userAge">{product.cost}₽</div>
        <div className="userAge">{product.count}шт.</div>
        <div className="userAge">{product.description}</div>
    </div>
    <div className="userActions">
        <button className="btn" onClick={() => onEdit(product)}>
            Редактировать
        </button>
        <button className="btn btn--danger" onClick={() =>
            onDelete(product.id)}>
            Удалить
        </button>
    </div>
</div>
);
}
