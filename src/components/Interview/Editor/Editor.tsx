import { Editor as MonacoEditor } from '@monaco-editor/react'
import React from 'react'

const Editor = () => {
    return (
        <MonacoEditor height="90vh" language='python' defaultValue="// some comment" options={{ minimap: { enabled: false }}} />
    )
}

export default Editor