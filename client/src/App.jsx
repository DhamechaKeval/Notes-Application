import axios from "axios";
import React, { useEffect, useState } from "react";
const App = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
  });
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);

  // Featch all Notes
  const noteFetch = () => {
    axios.get("http://localhost:3000/api/notes").then((res) => {
      setNotes(res.data.notes);
    });
  };

  useEffect(() => {
    noteFetch();
  }, []);

  const onchangeHandler = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Add Note & Update Note
  const onsubmitHandler = (e) => {
    e.preventDefault();
    const { title, description } = e.target.elements;

    if (editId) {
      axios
        .patch(`http://localhost:3000/api/note/${editId}`, {
          description: description.value,
        })
        .then(() => {
          noteFetch();
          setEditId(null);
        });
    } else {
      axios
        .post("http://localhost:3000/api/note", {
          title: title.value,
          description: description.value,
        })
        .then(() => {
          noteFetch();
        });
    }

    setForm({
      title: "",
      description: "",
    });
  };

  //Delete Note
  const deleteHandler = (id) => {
    axios.delete(`http://localhost:3000/api/note/${id}`).then(() => {
      noteFetch();
    });
  };

  return (
    <div className="h-screen w-full bg-gray-950 flex flex-col select-none">
      {/* Note Form */}
      <div className="h-[15%] w-full">
        <form
          onSubmit={onsubmitHandler}
          className="h-full flex items-center justify-evenly p-2"
        >
          <input
            type="text"
            placeholder="Enter Title"
            value={form.title}
            name="title"
            onChange={onchangeHandler}
            required
            className="border-2 border-amber-50 p-2 rounded-2xl text-white text-center "
          />
          <input
            type="text"
            placeholder="Enter Description"
            value={form.description}
            name="description"
            onChange={onchangeHandler}
            required
            className="border-2 border-amber-50 p-2 rounded-2xl text-white text-center w-96"
          />
          <button className="bg-white text-black py-2 px-6 rounded-2xl active:scale-95 cursor-pointer">
            {editId ? "Update Note" : "Create Note"}
          </button>
        </form>
      </div>
      {/* Note Data Show */}
      <div className="notes flex-1 w-full px-6 py-6 overflow-auto">
        <div className=" w-full grid grid-cols-4 gap-9">
          {notes.map((e, idx) => {
            return (
              <div
                key={idx}
                className="h-fit bg-gray-700 flex flex-col items-center gap-2 p-3 rounded-2xl"
              >
                <h1 className="text-2xl font-semibold">{e.title}</h1>
                <h4 className="w-[80%] text-center">{e.description}</h4>
                <div className="h-full w-full flex justify-evenly">
                  <button
                    className="bg-red-500 rounded-2xl py-1 px-4 active:scale-95 cursor-pointer font-semibold"
                    onClick={() => {
                      deleteHandler(e._id);
                    }}
                  >
                    Delete
                  </button>
                  <button
                    className="bg-green-500 rounded-2xl py-1 px-4 active:scale-95 cursor-pointer font-semibold"
                    onClick={() => {
                      setEditId(e._id);
                      setForm({
                        title: e.title,
                        description: e.description,
                      });
                    }}
                  >
                    Update Description
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
