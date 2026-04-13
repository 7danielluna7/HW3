import Table from './Table.jsx'
import Form from './Form.jsx'
import { useState } from 'react'

function LinkContainer() {
    const [linkData, setLinkData] = useState([])

    const handleAddLink = (link) => {
        setLinkData((prev) => [...prev, link])
    }

    const handleRemoveLink = (index) => {
        setLinkData((prev) => prev.filter((_, i) => i !== index))
    }

    return (
        <main className="link-container">
            <h1>My Fav Links</h1>
            <p>Add a new link with a name and URL.</p>
            <Form onAddLink={handleAddLink} />
            <Table linkData={linkData} onRemoveLink={handleRemoveLink} />
        </main>
    )
}

export default LinkContainer
