import { Link } from 'react-router-dom';
import { useState } from 'react';
import moveNames from '../data/moveNames';


function ConfigurationPage({ configuration, setConfiguration }) {
    const [draggedId, setDraggedId] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [renameError, setRenameError] = useState("");
    const [newName, setNewName] = useState("");
    const moves = configuration?.moves ?? [];

    function handleDrop(targetId) {
        if (!draggedId || draggedId === targetId) return;

        setConfiguration(prev => {
            const moves = [...prev.moves];
            const fromIndex = moves.findIndex(move => move.id === draggedId);            
            const toIndex = moves.findIndex(move => move.id === targetId);
            if (fromIndex === -1 || toIndex === -1) return prev;
            const [movedItem] = moves.splice(fromIndex, 1);
            moves.splice(toIndex, 0, movedItem);
            return {...prev,moves};
        });

        setDraggedId(null);
    }

    function gererateMoveName(moves)
    {
        const usedNames = moves.map(move => move.name.toLowerCase());
        const availableNames = moveNames.filter(name => !usedNames.includes(name.toLowerCase()));
        if(availableNames.length === 0) return null;
        const randomIndex = Math.floor(Math.random() * availableNames.length);
        return availableNames[randomIndex];
    }

    function handleAddMove() {
        const newMoveName = gererateMoveName(moves);
        if (!newMoveName) return;
        const newMove = {
        id: crypto.randomUUID(),
        name: newMoveName};
        setConfiguration(prev => ({
            ...prev,
            moves: [...prev.moves, newMove]
        }));
    } 

    function handleRename(move) {
        setEditingId(move.id);
        setNewName(move.name);
    }

    function handleSaveRename() {
        const trimmedName = newName.trim();

        if (!trimmedName) return;

        const alreadyExists = moves.some(move =>
            move.id !== editingId &&
            move.name.trim().toLowerCase() === trimmedName.toLowerCase()
        );

        if (alreadyExists) {
            setRenameError("A move with this name already exists");
            return;
        }

        setConfiguration(prev => ({
            ...prev,
            moves: prev.moves.map(move =>
            move.id === editingId
                ? { ...move, name: trimmedName }
                : move
            )
        }));

        setEditingId(null);
        setNewName("");
        setRenameError("");
    }

    function handleCancelRename() {
        setEditingId(null);
        setNewName("");
    }

    function handleRemoveMove(id) {
    if (moves.length <= 3) return;

    setConfiguration(prev => ({
        ...prev,
        moves: prev.moves.filter(move => move.id !== id)
    }));
}

    return ( 
    <main>
      <section className="configuration">
        <h2>Configuration settings</h2>
        <Link to="/">
            Game page
        </Link>
        {renameError && <p className="error">{renameError}</p>}
        {moves.map((move) => (
        <div 
        className="move-item" 
        key={move.id}
        draggable
        onDragStart={() => setDraggedId(move.id)}
        onDragOver={(event) => event.preventDefault()}
        onDrop={() => handleDrop(move.id)}
        onDragEnd={() => setDraggedId(null)}
        >
        {editingId === move.id ? (
            <>
                <input
                    value={newName}
                    onChange={event => setNewName(event.target.value)}
                />
                <button type="button" onClick={handleSaveRename}>
                    Save
                </button>
                <button type="button" onClick={handleCancelRename}>
                    Cancel
                </button>
            </>
        ) : (
            <>
                <span>{move.name}</span>
                <button type="button" onClick={() => handleRename(move)}>
                    Rename
                </button>
                <button
                    type="button"
                    onClick={() => handleRemoveMove(move.id)}
                    disabled={moves.length <= 3}
                >
                    Remove
                </button>
            </>
        )}
            </div>
        ))}
        <button
            type="button"
            onClick={handleAddMove}
            disabled={!moveNames.some(
                name => !moves.some(
                move => move.name.toLowerCase() === name.toLowerCase()
                )
            )}
            >
            Add move
        </button>
      </section>
      <hr></hr>
        <p>each chosen move defeats (n - 1)/2 of the subsequent moves</p>
    </main>
    )
}

export default ConfigurationPage;