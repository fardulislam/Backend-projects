import React, { useContext, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router";

import { Authcontext } from "../../Context/Authcontext";
import Swal from "sweetalert2";

const Viewdetails = () => {
  const { id, title, price_min, price_max, image } = useLoaderData();
  const [bids, setbids] = useState([]);

  const bidsmodalref = useRef(null);
  const { user } = useContext(Authcontext);

  useEffect(() => {
    if (!id) return;
    fetch(`http://localhost:3000/products/bids/${id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("after bids", data);

        setbids(data);
      });
  }, [id]);

  const hendlebidsmodal = () => {
    bidsmodalref.current.showModal();
  };

  const hendlebidsubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = e.target.bid.value;

    console.log(id, name, email, bid);

    const newbid = {
      product: id,
      buyer_name: name,
      buyer_email: email,
      buyer_image: user?.photoURL,
      bid_price: bid,
      status: "panding",
    };

    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newbid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          bidsmodalref.current.close();
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your bid has been plant",
            showConfirmButton: false,
            timer: 1500,
          });
          newbid._id = data.id;
          const newbids = [...bids,newbid]
          newbids.sort((a,b)=> b.bid_price - a.bid_price )
          setbids(newbids)
        }
      });
  };

  return (
    <div>
      <div>
        <h2>{title}</h2>
        <img src={image} alt={title} />
        <p>
          {price_min} - {price_max}
        </p>
      </div>
      <div>
        <button onClick={hendlebidsmodal} className="btn btn-primary">
          I want to buy this products
        </button>
        {/* Open the modal using document.getElementById('ID').showModal() method */}
        <button
          className="btn"
          onClick={() => document.getElementById("my_modal_5").showModal()}
        >
          open modal
        </button>
        <dialog
          ref={bidsmodalref}
          className="modal modal-bottom sm:modal-middle"
        >
          <div className="modal-box">
            <h3 className="font-bold text-lg">
              Give seller your offered price!
            </h3>
            <p className="py-4">offer something seller cannot resist</p>
            <form onSubmit={hendlebidsubmit} action="">
              <fieldset className="fieldset">
                <label className="label">name</label>
                <input
                  type="text"
                  name="name"
                  className="input w-full"
                  readOnly
                  defaultValue={user?.displayName || ""}
                />
                <label className="label">email</label>
                <input
                  type="email"
                  name="email"
                  className="input w-full"
                  readOnly
                  defaultValue={user?.email || ""}
                />
                <label className="label">bid</label>
                <input
                  type="text"
                  name="bid"
                  className="input w-full"
                  placeholder="Your bid"
                />

                <button className="btn btn-neutral mt-4">bid submit</button>
              </fieldset>
            </form>

            <div className="modal-action">
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <button className="btn">Close</button>
              </form>
            </div>
          </div>
        </dialog>
      </div>
      {/* bids for this products */}
      <div>
        <h3 className="text-3xl">
          Bids for this products:{" "}
          <span className="text-primary">{bids.length}</span>
        </h3>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL NO:</th>
                <th>Buyer Name</th>
                <th>Buyer Email</th>
                <th>Bid Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {bids.map((bid, index) => (
                <tr>
                  <th>{index + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            //  src={bid.buyer_image}
                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid.buyer_name}</div>
                      </div>
                    </div>
                  </td>
                  <td>{bid.buyer_email}</td>
                  <td>{bid.bid_price}</td>
                  <th>
                    <button className="btn btn-ghost btn-xs">details</button>
                  </th>
                </tr>
              ))}
              {/* row 2 */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Viewdetails;
