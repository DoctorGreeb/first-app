export default function Employee(props) {
    return (
        <div>
            <h1>{props.name}</h1>
            <p>{props.surname}</p>
            <p>{props.position}</p>
            <p>{props.salary}</p>
            <img src={props.img} alt="employee"/>
            
        </div>
    );
}