function TableHeader() {
    return (
        <thead>
            <tr>
                <th>Name</th>
                <th>URL</th>
                <th>Remove</th>
            </tr>
        </thead>
    )
}

function TableBody({ linkData, onRemoveLink }) {
    if (linkData.length === 0) {
        return (
            <tbody>
                <tr>
                    <td colSpan={3}>No links yet. Add one using the form above.</td>
                </tr>
            </tbody>
        )
    }

    const rows = linkData.map((row, index) => (
        <tr key={index}>
            <td>{row.name}</td>
            <td>
                <a href={row.url} target="_blank" rel="noopener noreferrer">
                    {row.url}
                </a>
            </td>
            <td>
                <button type="button" onClick={() => onRemoveLink(index)}>
                    Remove
                </button>
            </td>
        </tr>
    ))

    return <tbody>{rows}</tbody>
}

function Table({ linkData, onRemoveLink }) {
    return (
        <div>
            <table>
                <TableHeader />
                <TableBody linkData={linkData} onRemoveLink={onRemoveLink} />
            </table>
        </div>
    )
}

export default Table
