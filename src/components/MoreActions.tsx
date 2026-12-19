
import {
    Button,
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownItem,
} from "@heroui/react";

import {
    MoreHorizontal,
    Pencil,
    Trash2,
} from "lucide-react";

interface MoreActionsProps {
    onEdit?: () => void;
    onDelete?: () => void;
}

export default function MoreActions({
    onEdit,
    onDelete,
}: MoreActionsProps) {


    return (
        <Dropdown placement="bottom-end">
            <DropdownTrigger>
                <Button
                    isIconOnly
                    variant="light"
                    radius="full"
                    size="sm"
                    aria-label="More post options"
                >
                    <MoreHorizontal
                        size={21}
                        className="text-gray-500"
                    />
                </Button>
            </DropdownTrigger>

            <DropdownMenu
                aria-label="Post actions"
                onAction={(key) => {
                    if (key === "edit") onEdit?.();
                    if (key === "delete") onDelete?.();
                }}
            >
                <DropdownItem
                    key="edit"
                    startContent={<Pencil size={16} />}
                >
                    Edit
                </DropdownItem>

                <DropdownItem
                    key="delete"
                    color="danger"
                    className="text-danger"
                    startContent={<Trash2 size={16} />}
                >
                    Delete
                </DropdownItem>
            </DropdownMenu>
        </Dropdown>
    );
}
