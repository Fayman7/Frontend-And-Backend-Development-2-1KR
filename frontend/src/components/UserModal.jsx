import React, { useEffect, useState } from "react";
export default function UserModal({ open, mode, initialUser, onClose, onSubmit
}) {
    const [name, setName] = useState("");
    const [tag, setTag] = useState("");
    const [cost, setCost] = useState("");
    const [count, setCount] = useState("");
    const [description, setDescription] = useState("");
    useEffect(() => {
        if (!open) return;
        setName(initialUser?.name ?? "");
        setTag(initialUser?.tag != null ? String(initialUser.tag) : "");
        setCost(initialUser?.cost != null ? String(initialUser.cost) : "");
        setCount(initialUser?.count != null ? String(initialUser.count) : "");
        setDescription(initialUser?.description != null ? String(initialUser.description) : "");
    }, [open, initialUser]);
    if (!open) return null;
    const title = mode === "edit" ? "Редактирование продукта" : "Создание продукта";
    const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedTag = tag.trim();
    const parsedCost = Number(cost);
    const parsedCount = Number(count);
    const trimmedDescription = description.trim();
    
    if (!trimmedName) {
    alert("Введите название");
    return;
    }
    if (!trimmedTag) {
    alert("Введите тэг");
    return;
    }
    if (!Number.isFinite(parsedCost) || parsedCost < 0) {
    alert("Введите корректную цену (>0)");
    return;
    }
    if (!Number.isFinite(parsedCount) || parsedCount < 0) {
    alert("Введите корректное количество (>0)");
    return;
    }
    if (!trimmedDescription) {
    alert("Введите описание");
    return;
    }
    onSubmit({
    id: initialUser?.id,
    name: trimmedName,
    tag: trimmedTag,
    cost: parsedCost,
    count: parsedCount,
    description: trimmedDescription
    });
    };
    return (
    <div className="backdrop" onMouseDown={onClose}>
    <div className="modal" onMouseDown={(e) => e.stopPropagation()}
    role="dialog" aria-modal="true">
    <div className="modal__header">
    <div className="modal__title">{title}</div>
    <button className="iconBtn" onClick={onClose} arialabel="Закрыть">
    ✕
    </button>
    </div>
    <form className="form" onSubmit={handleSubmit}>
    <label className="label">
    Название
    <input
    className="input"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Например, Иван дакимакура"
    autoFocus
    />
    </label>
    <label className="label">
    Тэг
    <input
    className="input"
    value={tag}
    onChange={(e) => setTag(e.target.value)}
    placeholder="Например, forAll"
    />
    </label>
    <label className="label">
    Цена
    <input
    className="input"
    value={cost}
    onChange={(e) => setCost(e.target.value)}
    placeholder="Например, 199"
    inputMode="numeric"
    />
    </label>
    <label className="label">
    Количество на складе
    <input
    className="input"
    value={count}
    onChange={(e) => setCount(e.target.value)}
    placeholder="Например, 42"
    inputMode="numeric"
    />
    </label>
    <label className="label">
    Описание
    <input
    className="input"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    placeholder="Например, я поел, а ты?"
    />
    </label>
    <div className="modal__footer">
    <button type="button" className="btn" onClick=
    {onClose}>
    Отмена
    </button>
    <button type="submit" className="btn btn--primary">
        {mode === "edit" ? "Сохранить" : "Создать"}
    </button>
    </div>
    </form>
    </div>
    </div>
    );
}
