import { addToast, Button, closeAll, Input, Select, SelectItem } from "@heroui/react"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom"
import { zodResolver } from "@hookform/resolvers/zod"
import { signUpSchema } from "../schemas/signupSchema";
import axios from "axios";
import { useEffect, useState } from "react";
export default function Signup() {
    const navigate = useNavigate()
    useEffect(
        () => {
            return () => closeAll()
        }, []
    )

    const [isLoading, setIsLoading] = useState(false)

    const { handleSubmit, register, formState: { errors } } = useForm({
        defaultValues: {
            name: "Ammar",
            email: "ammar2026@gmail.com",
            dateOfBirth: "2000-01-01",
            gender: "male",
            password: "Ammar@123",
            rePassword: "Ammar@123",
        },
        resolver: zodResolver(signUpSchema)
    })
    type SignupFunction = Parameters<typeof handleSubmit>[0]
    const handelSighnUp: SignupFunction = (data) => {
        closeAll()
        setIsLoading(true)
        // console.log(data)
        axios.post("https://route-posts.routemisr.com/users/signup", data)
            .then((re) => {
                addToast({
                    title: "success",
                    description: re.data.message,
                    color: "success",
                })
                navigate("/auth/signin")
            })
            .catch((re) => {
                addToast({
                    title: "error",
                    description: re.response.data.message,
                    color: "danger",
                })
            })
            .finally(() => { setIsLoading(false) })
    }
    // console.log(errors)
    return (
        <>
            <div className="mb-8">
                <p className="mb-2 font-bold text-[32px]">Create Your Account</p>
                <p className="text-gray-600">Join us and start your journey today.</p>
            </div>

            <form onSubmit={handleSubmit(handelSighnUp)} className="flex w-full flex-wrap gap-6 mb-8">
                <Input {...register("name")}
                    isInvalid={!!errors.name?.message}
                    errorMessage={errors.name?.message}
                    label="Name" placeholder="Enter your name" type="text" isRequired validationBehavior="aria" variant="bordered" labelPlacement="outside-top" classNames={{ label: "font-semibold", inputWrapper: "rounded-[8px] px-4 py-3", input: "text-lg" }} />
                <Input {...register("email")}
                    isInvalid={!!errors.email?.message}
                    errorMessage={errors.email?.message}
                    label="Email" placeholder="Enter your email" type="email" isRequired validationBehavior="aria" variant="bordered" labelPlacement="outside-top" classNames={{ label: "font-semibold", inputWrapper: "rounded-[8px] px-4 py-3", input: "text-lg" }} />
                <Input {...register("dateOfBirth")}
                    isInvalid={!!errors.dateOfBirth?.message}
                    errorMessage={errors.dateOfBirth?.message}
                    label="Date of birth" type="date" isRequired validationBehavior="aria" variant="bordered" labelPlacement="outside-top" classNames={{ label: "font-semibold", inputWrapper: "rounded-[8px] px-4 py-3", input: "text-lg" }} />
                <Select {...register("gender")}
                    isInvalid={!!errors.gender?.message}
                    errorMessage={errors.gender?.message}
                    label="Gender" placeholder="Select your gender" isRequired validationBehavior="aria" variant="bordered" labelPlacement="outside-top" classNames={{ label: "font-semibold", trigger: "rounded-[8px] px-4 py-3", value: "text-lg" }}>
                    <SelectItem key="male">male</SelectItem>
                    <SelectItem key="female">female</SelectItem>
                </Select>
                <Input {...register("password")}
                    isInvalid={!!errors.password?.message}
                    errorMessage={errors.password?.message}
                    label="Password" type="Password" placeholder="************" isRequired validationBehavior="aria" variant="bordered" labelPlacement="outside-top" classNames={{ label: "font-semibold", inputWrapper: "rounded-[8px] px-4 py-3", input: "text-lg" }} />
                <Input className="mb-2" {...register("rePassword")}
                    isInvalid={!!errors.rePassword?.message}
                    errorMessage={errors.rePassword?.message}
                    label="Confirm Password" type="Password" placeholder="************" isRequired validationBehavior="aria" variant="bordered" labelPlacement="outside-top" classNames={{ label: "font-semibold", inputWrapper: "rounded-[8px] px-4 py-3", input: "text-lg" }} />
                <Button isLoading={isLoading} type="submit" className="bg-primary w-full text-white text-xl py-3.5 rounded-lg">
                    signup
                </Button>
            </form>
            <div>
                <p className="text-gray-600">Already have an account? 👉 <Link to={'/auth/signin'} className="font-semibold text-primary underline">Sign In</Link></p>
            </div>

        </>
    )
}
