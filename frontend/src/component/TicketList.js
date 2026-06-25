import React,{useEffect,useState} from "react";
import axios from 'axios';

function TicketList()
{
    const[tickets,setTickets]=useState([]);
    const fetchTickets=async()=>{
        try{
            const res=await axios.get('http://localhost:5000/api/ticket');
            setTickets(res.data);
        }catch(error)
        {
            alert('error fetching tickets');
        }
    };

    const deleteTicket=async(id) =>{
        try{
            await axios.delete( `http://localhost:5000/api/ticket/${id}`)
            setTickets(prevTickets=>prevTickets.filter(ticket=>ticket._id!==id));
        }catch(error){
            alert("error deleting ticket")
        }

        
    };
     useEffect(()=>{
        fetchTickets();
        window.addEventListener('ticketcreated',fetchTickets);
        return()=>window.removeEventListener('ticketcreated',fetchTickets)
     },[]);

     const updateTicket = async (id, newStatus) => {
        try {
            await axios.patch(
              `http://localhost:5000/api/ticket/${id}`,
              { status: newStatus }
            );

            setTickets(prevTickets => prevTickets.map(ticket =>
                ticket._id === id
                  ? { ...ticket, status: newStatus }
                  : ticket));
        } catch (error) {}
     };

     return(
        <div className="ticket-list">
            <h2>Ticket List</h2>
            {tickets.length===0 && <p>No Tickets Found in the database</p>}
            <div className="tickets-grid">
                {tickets.map((ticket)=>
                (<div key={ticket._id} className="ticket-card">
                    <h3>{ticket.title}</h3>
                    <b>Priority :</b> {ticket.priority}<br></br>
                    <b>createdBy 9 :</b> {ticket.createdBy}<br></br>
                    <b>Status :</b> {ticket.status}<br></br>

                    <div className="ticket-buttons">
                      <button onClick={() => updateTicket(ticket._id, "progress")}>
                        Progress
                      </button>
                      <button onClick={() => updateTicket(ticket._id, "resolved")}>
                        Resolved
                      </button>
                      <button className="delete-btn" onClick={()=>deleteTicket(ticket._id)}>Deleted</button>
                    </div>
                </div>))}
            </div>
        </div>
     );
}

export default TicketList;
