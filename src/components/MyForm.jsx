import { useState } from 'react';
import "./MyForm.css";

const MyForm = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [bio, setBio] = useState("");
    const [role, setRole] = useState("user");

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log("Enviando formulário...");
        console.log({ name, email, bio, role });

        setName("");
        setEmail("");
        setBio("");
        setRole("user");
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>

                <div>
                    <label htmlFor="name">Nome:</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Digite o seu nome"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="email">E-mail:</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Digite o seu e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="bio">Bio:</label>
                    <textarea
                        id="bio"
                        placeholder="Descrição do usuário"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                    ></textarea>
                </div>

                <div>
                    <label htmlFor="role">Função no sistema:</label>
                    <select
                        id="role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="user">Usuário</option>
                        <option value="editor">Editor</option>
                        <option value="admin">Administrador</option>
                    </select>
                </div>

                <input type="submit" value="Enviar" />
            </form>
        </div>
    );
};

export default MyForm;
