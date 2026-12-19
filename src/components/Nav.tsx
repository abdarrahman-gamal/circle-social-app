import { Avatar, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Navbar, NavbarBrand, NavbarContent, NavbarItem } from "@heroui/react"
import { useContext } from "react"
import { NavLink } from "react-router-dom"
import { tokenContext } from "../contexts/tokenContext"

export default function Nav() {

    const { user, signout } = useContext(tokenContext)
    return (
        <Navbar>
            <NavbarBrand>
                <p className="font-bold text-inherit">Circle</p>
            </NavbarBrand>
            <NavbarContent className="hidden sm:flex gap-4" justify="center">
                <NavbarItem>
                    <NavLink className="px-3 py-2 rounded-xl hover:border-1 border-primary hover:bg-gray-100" aria-current="page" to="/profile">
                        Profile
                    </NavLink>
                </NavbarItem>
                <NavbarItem>
                    <NavLink className="px-3 py-2 rounded-xl hover:border-1 border-primary hover:bg-gray-100" aria-current="page" to="/">
                        Feeds
                    </NavLink>
                </NavbarItem>
            </NavbarContent>
            <NavbarContent as="div" justify="end">
                <Dropdown placement="bottom-end">
                    <DropdownTrigger>
                        <Avatar
                            isBordered
                            as="button"
                            className="transition-transform"
                            color="secondary"
                            name={user?.name}
                            size="sm"
                            src={user?.photo}
                        />
                    </DropdownTrigger>
                    <DropdownMenu aria-label="Profile Actions" variant="flat">
                        <DropdownItem key="profile" className="h-14 gap-2">
                            <p className="font-semibold">Signed in as {user?.name}</p>
                            <p className="font-semibold">{user?.email}</p>
                        </DropdownItem>
                        <DropdownItem onPress={signout} key="logout" color="danger">
                            Log Out
                        </DropdownItem>
                    </DropdownMenu>
                </Dropdown>
            </NavbarContent>
        </Navbar>
    )
}
