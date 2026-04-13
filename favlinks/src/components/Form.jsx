import { useState } from 'react'

function Form({ onAddLink }) {
    const [linkName, setLinkName] = useState('')
    const [linkUrl, setLinkUrl] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        const name = linkName.trim()
        let url = linkUrl.trim()
        if (!name || !url) return
        if (!/^https?:\/\//i.test(url)) {
            url = `https://${url}`
        }
        onAddLink({ name, url })
        setLinkName('')
        setLinkUrl('')
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="linkName">Link name:</label>
            <br />
            <input
                type="text"
                id="linkName"
                name="linkName"
                value={linkName}
                onChange={(e) => setLinkName(e.target.value)}
            />
            <br />
            <label htmlFor="linkUrl">Link URL:</label>
            <br />
            <input
                type="text"
                id="linkUrl"
                name="linkUrl"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
            />
            <br />
            <input type="submit" value="Submit" />
        </form>
    )
}

export default Form
