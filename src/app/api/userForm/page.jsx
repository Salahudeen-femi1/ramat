'use client'
import { handleClientScriptLoad } from 'next/script'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function UserForm() {
    const [number, setNumber] = useState('')
    const [name, setName] = useState('')
    const [countryCode, setCountryCode] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        try {
            const result = await fetch('/api/signup', {
                method: 'POST',
                headers:{
                    'content-type': 'application/json'
                },
                body: JSON.stringify({email, password, name, number, countryCode})
            })

            const data = await result.json()
            console.log(data)

            if(!result.ok) {
                setError(data.message || 'Login failed.')
                console.log('Login failed:', data.message)
                return;
            }

            router.push('/api/userlogin')
            
        } catch (err) {
            console.log(err)
            setError('Something went wrong. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="bg-white md:flex md:flex-col md:space-y-1 md:w-[400px] md:mx-auto md:mt-2 align-center">
            <div className='text-center p-3'>
                <h2 className='font-sembold text-[30px] '>Let's get started</h2>
                <p>We just need  a bit of information. <br /> Please enter your details</p>
            </div>
            {error && <p className='flex-1 text-center text-red-500 text-xs'>{error}</p>}

            <form onSubmit={handleSubmit} className='flex flex-col space-y-1 p-1'>
                <>
                    <div className="flex items-center rounded-md p-1">
                        {/* Country Selector */}
                        <div>
                            <label className='font-semibold'>Country</label>
                            <select
                                className="p-2 rounded-md bg-[#ebf5ff] focus:outline-none text-sm"
                                value={countryCode}
                                onChange={(e) => setCountryCode(e.target.value)}
                            >
                                <option value="+234">🇳🇬 +234</option>
                                <option value="+1">🇺🇸 +1</option>
                                <option value="+44">🇬🇧 +44</option>
                            </select>
                        </div>

                        {/* Phone Number */}
                        <div>
                            <label className='font-semibold'>Phone number</label>
                            <input
                                type="tel"
                                placeholder="08000000000"
                                value={number}
                                onChange={(e) => setNumber(e.target.value)}
                                className="flex-1 p-2 bg-[#ebf5ff]  rounded-md focus:outline-none text-sm"
                                required
                            />
                        </div>
                    </div>
                </>
                <>
                    {/*Name */}
                    <div className="flex flex-col space-y-2">
                        <label className='font-semibold'>Name</label>
                        <input
                            type="text"
                            placeholder="e.g John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="flex-1 p-2 bg-[#ebf5ff] rounded-md focus:outline-none text-sm"
                            required
                        />

                    </div>
                </>
                <>

                    {/*Email */}
                    <div className="flex flex-col space-y-2">
                        <label className='font-semibold'>Email</label>
                        <input
                            type="email"
                            placeholder="email@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="flex-1 p-2 bg-[#ebf5ff] rounded-md focus:outline-none text-sm"
                            required
                        />

                    </div>
                </>
                <>

                    {/*Password */}
                    <div className="flex flex-col space-y-2">
                        <label className='font-semibold'>Password</label>
                        <input
                            type="password"
                            placeholder="*********"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="flex-1 p-2 bg-[#ebf5ff] rounded-md focus:outline-none text-sm"
                            required
                        />

                    </div>
                </>                

                <button className="flex-1 justify-center self-center  items-center mt-4 
                    bg-[#0b8754] text-white p-1  rounded-md text-[16px] w-[250px] "
                >
                    {isLoading ? 'Creating Accout...' : 'Sign Up'}
                </button>
            </form>

        </div>
    )
}
