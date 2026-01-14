import {useRef, useState} from "react";

interface Props {
    children: string;
    index: number;
    remove: (index: number) => void;
    edit: (index: number, text: string) => void;
}

const Task = ({children, index, remove, edit}: Props) => {
    const [isEditing, setIsEditing] = useState(false);
    const textId = useRef<HTMLTextAreaElement>(null);

    const handlClickEdit = () => {
        setIsEditing(true);
    }

    const handlClickRemove = () => {
        remove(index);
    }

    const handleClickSave = () => {
        edit(index, textId.current!.value); // '!' kogda mi uverenni 4to zde budet ne null
        setIsEditing(false);
    }

    if (isEditing) {
        return (
            <div className={'box'}>
                <textarea ref={textId} defaultValue={children}></textarea>
                <button onClick={handleClickSave} className={'btn success'}>Save</button>
            </div>
        )
    } else {
        return (
            <div className={'box'}>
                <div>{children}</div>
                <button onClick={handlClickEdit} className={'btn light'}>Edit</button>
                <button onClick={handlClickRemove} className={'btn red'}>Remove</button>
            </div>
        )
    }
}

export default Task