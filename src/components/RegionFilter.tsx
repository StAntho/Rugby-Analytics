interface RegionFilterProps {
    regions: string[]; 
    selectedRegion: string; 
    onRegionChange: (region: string) => void;
}

function RegionFilter(props: RegionFilterProps){
    return (
        <div>
            <label htmlFor="region">Filtrer par région :</label>
            <select
                id="region"
                value={props.selectedRegion}
                onChange={(event) => props.onRegionChange(event.target.value)}
            >
            <option value="all">Toutes les régions</option>

            {props.regions.map((regionName) => (
                <option key={regionName} value={regionName}>
                {regionName}
                </option>
            ))}
            </select>
        </div>
    )
}

export default RegionFilter;