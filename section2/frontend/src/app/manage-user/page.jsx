'use client';
import axios from 'axios'
import React, { useEffect, useState } from 'react'

const ManageUser = () => {

    const  [userdata, setUserData] = useState([]);
    const fetchUser= async()=>{
      const res=await  axios.get('http://localhost:5000/user/getall')
    const data = res.data;
    console.log(data);
    setUserData(data);
    }

useEffect(()=>{
    fetchUser();
},[])

  return (
    <div className='min-h-screen bg-gray-100 py-8'>
        <div className='container mx-auto'>
        <h2 className='text-3xl font-bold text-center'>
            Manage Users
        </h2>
        <table className='w-full mt-10'>
            <thead className='bg-gray-200'>
                <tr>
            <th className='p-4'>Name</th>
                <th className='p-4'>Email</th>
                <th className='p-4'>City</th>
                <th className='p-4'>Created At</th>
                <th className='p-4'>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    userdata.map((user)=>{
                        return(
                            <tr>
                                <td className='p-4 border'>{user.name}</td>
                                <td className='p-4 border'> {user.email}</td>
                                <td className='p-4 border'>{user.city}</td>
                                <td className='p-4 border'>{user.createdAt}</td>
                                <td className='p-4 border'></td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
        </div>
    </div>
  )
}

export default ManageUser