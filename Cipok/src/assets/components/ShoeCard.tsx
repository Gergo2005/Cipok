import "./ShoeCard.css";

interface ShoeCardProps {
    model: string;
    brand: string;
    isLimitedEdition: boolean;
    releaseYear: number;
    sports: string[];

}

export function ShoeCardA(props: ShoeCardProps) {
    return <>
    <h1 style={{textAlign: "center"}}>{props.model} | {props.brand} | {props.releaseYear} | {props.sports.join(", ")}</h1>
    </>
}

export function ShoeCard(props: ShoeCardProps) {
    const style = {
        background: props.isLimitedEdition ? "#FFD700" : "#f2f2f2",
        color: props.isLimitedEdition ? "#000" : "#333",
        textAlign: "center" as const
    };

    return (
        <><h1 style={style}>
            {props.model} | {props.brand} | {props.isLimitedEdition} | {props.releaseYear} | {props.sports.join(", ")}
        </h1><p className="cipo-szoveg">
                {props.isLimitedEdition
                    ? "Ez egy limitált kiadású modell."
                    : "Ez egy általánosan elérhető modell."}
            </p></>

        
        );
    }



