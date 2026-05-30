import axios from 'axios'
import React, { useEffect, useState } from 'react'

const District = () => {
    const [district, setDistrict] = useState('')
    const [districts, setDistricts] = useState([])
    const [editId, setEditId] = useState(null)

    const addDistrict = async () => {
        try {
            if(editId){
                 const res = await axios.put(
                'http://localhost:5000/district/'+editId, { district }
            )
            alert('District Updated')
            setDistrict('')
            getDistricts()
            setEditId(null)

            }

            else{
            const res = await axios.post(
                'http://localhost:5000/district', { district }
            )
            alert('District Inserted')
            setDistrict('')
            getDistricts()
        }
        }
        catch (err) {
            console.log(err);

        }
    }



    const getDistricts = async () => {
        try {
            const res = await axios.get(
                'http://localhost:5000/districts'
            )
            setDistricts(res.data)
        }
        catch (err) {
            console.log(err);

        }
    }

    useEffect(() => {
        getDistricts()
    }, [])

    const deleteDistrict = async (id) => {
        try {
            const res = await axios.delete(
                `http://localhost:5000/district/${id}`
            )
            alert('Disrtrict Deleted')
            getDistricts()
        }
        catch (err) {
            console.log(err);

        }
    }

    const getDistrictOne = (id) => {
        try {
            axios.get(
                `http://localhost:5000/district/${id}`

            ).then(res => {
                setEditId(id)
                setDistrict(res.data.district)
            })


        }
        catch (err) {
            console.log(err);

        }
    }
    return (
        <div>
            <table border="2" align='center'>
                <tr>
                    <td>District Name</td>
                    <td><input type="text" value={district} onChange={(e) => setDistrict(e.target.value)} /></td>
                </tr>
                <tr>
                    <td colSpan="2" align='center'><button onClick={addDistrict}>Submit</button></td>
                </tr>
            </table>
            <br /><br /><br /><br /><br />
            <table border="2" align='center' >
                <tr>
                    <td>SlNo</td>
                    <td>District</td>
                    <td>Action</td>
                </tr>
                {districts.map((items, index) => (
                    <tr key={items._id}>
                        <td>{index + 1}</td>
                        <td>{items.district}</td>
                        <td>
                            <button onClick={() => getDistrictOne(items._id)}>Edit</button>
                            <button onClick={() => deleteDistrict(items._id)}>Delete</button>
                        </td>


                    </tr>
                ))}
            </table>
        </div>
    )
}

export default District