import { useForm } from "react-hook-form"
import { signInSchema } from "../schemas/signinSchema"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"
import { addToast, Button, closeAll, Input } from "@heroui/react"
import { Link} from "react-router-dom"
import { useContext, useEffect, useState } from "react"
import * as zod from "zod"
import { tokenContext } from "../contexts/tokenContext"


export default function Signin() {
  useEffect(
    () => {
      return () => closeAll()
    }, []
  )


  const [isLoading, setIsLoading] = useState(false)

  const { handleSubmit, register, formState: { errors } } = useForm({
    resolver: zodResolver(signInSchema)
  })
  const { setTokenContext } = useContext(tokenContext)

  // type SignInData = Parameters<Parameters<typeof handleSubmit>[0]>[0]
  type SignInData = zod.infer<typeof signInSchema>;

  function handelSighnIn(data: SignInData) {
    setIsLoading(true)
    axios.post("https://route-posts.routemisr.com/users/signin", data)
      .then((re) => {
        addToast({
          title: "success",
          description: re.data.message,
          color: "success",
        })
        localStorage.setItem('token', re.data.data.token)
        setTokenContext(true)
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

  return (
    <>
      <div className="mb-8">
        <p className="mb-2 font-bold text-[32px]">Log in to Your Account</p>
        <p className="text-gray-600">Welcome back!</p>
      </div>

      <form onSubmit={handleSubmit(handelSighnIn)} className="flex w-full flex-wrap gap-6 mb-8">
        <Input {...register("email")}
          isInvalid={!!errors.email?.message}
          errorMessage={errors.email?.message}
          label="Email" placeholder="Enter your email" type="email" isRequired validationBehavior="aria" variant="bordered" labelPlacement="outside-top" classNames={{ label: "font-semibold", inputWrapper: "rounded-[8px] px-4 py-3", input: "text-lg" }} />
        <Input {...register("password")}
          isInvalid={!!errors.password?.message}
          errorMessage={errors.password?.message}
          label="Password" type="Password" placeholder="************" isRequired validationBehavior="aria" variant="bordered" labelPlacement="outside-top" classNames={{ label: "font-semibold", inputWrapper: "rounded-[8px] px-4 py-3", input: "text-lg" }} />
        <Button isLoading={isLoading} type="submit" className="bg-primary w-full text-white text-xl py-3.5 rounded-lg">
          signin
        </Button>
      </form>
      <div>
        <p className="text-gray-600">New here? Create an account 👉 <Link to={'/auth/signup'} className="font-semibold text-primary underline">Sign Up</Link></p>
      </div>

    </>
  )
}
