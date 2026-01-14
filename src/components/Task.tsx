import {memo, useRef, useState} from "react";

interface Props {
    text: string;
    id: number;
    remove: (id: number) => void;
    edit: (id: number, text: string) => void;
}

const Task = ({text, id, remove, edit}: Props) => {
    const [isEditing, setIsEditing] = useState(false);
    const textId = useRef<HTMLTextAreaElement>(null);

    console.log(`Task rendered: ${text}, id: ${id}`);

    const handlClickEdit = () => {
        setIsEditing(true);
    }

    const handlClickRemove = () => {
        remove(id);
    }

    const handleClickSave = () => {
        edit(id, textId.current!.value);
        setIsEditing(false);
    }

    if (isEditing) {
        return (
            <div className={'box'}>
                <textarea ref={textId} defaultValue={text}></textarea>
                <button onClick={handleClickSave} className={'btn success'}>Save</button>
            </div>
        )
    } else {
        return (
            <div className={'box'}>
                <div>{text}</div>
                <button onClick={handlClickEdit} className={'btn light'}>Edit</button>
                <button onClick={handlClickRemove} className={'btn red'}>Remove</button>
            </div>
        )
    }
}

export default memo(Task)