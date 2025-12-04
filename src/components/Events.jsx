import "./Events.css";

const Events = () => {
    return (
        <div>
            <div>
                <button className="meu-botao" onClick={() => console.log("testando um evento")}>
                    Clique aqui
                </button>
            </div>
        </div>
    );
};

export default Events;