import { CircleUser, IndianRupee, Search, Wallet } from 'lucide-react'
import React, { useState } from 'react'
import Sidebar from '../features/admin/components/Sidebar'
import Card from '../features/admin/components/Card'
import { cardData } from '../Data'
import AdminTable from '../features/admin/components/AdminTable'
import AdminNav from '../features/admin/components/AdminNav'
import UserTable from '../features/admin/components/UserTable'
import { Navigate, useNavigate } from 'react-router-dom'

const AdminLayout = () => {
    const navigate=useNavigate()
    const[showDash,setShowDash]=useState(true)
    const email = localStorage.getItem("username")
    console.log(email)
     const password = localStorage.getItem("password")
    console.log(password)
   const role = localStorage.getItem("role")
   console.log(role)
   const name = localStorage.getItem("name")
   console.log(name)
   if(role!="admin")navigate("/login")
    return (
        <div className='flex h-full w-full bg-white'>

            <Sidebar setShowDash={setShowDash}/>
            
            <div className='bg-white w-[80%]'>
                <AdminNav/>
                {
                    showDash ?<div className=' flex h-60 justify-around '>
                    
                    {
                        cardData?.map((data,index)=>{
                            return(
                            <Card {...data} key={index}/>
                            )
                        })

                    }
                </div>:""
                }
                <AdminTable/>
                
            </div>
        </div>
    )
}

export default AdminLayout