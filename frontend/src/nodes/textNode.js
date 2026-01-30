import { useState, useEffect, useRef } from 'react'
import BaseNode from './BaseNode'

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}')
  const textareaRef = useRef(null)

  // Auto-resize textarea as text grows
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + 'px'
    }
  }, [text])

  // Extract {{variables}} from text
  const regex = /{{\s*([a-zA-Z_$][\w$]*)\s*}}/g
  const matches = [...text.matchAll(regex)]
  const variables = [...new Set(matches.map(match => match[1]))]

  return (
    <BaseNode
      title="Text"
      inputs={variables}
      outputs={[`${id}-output`]}
      width={200}
    >
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type text with {{variables}}"
        style={{
          width : '100%',
          resize: 'none',
          border: '1px solid #ccc',
          borderRadius: 4,
          padding: 6,
          fontSize: 12,
          boxSizing: 'border-box'
        }}
      />
    </BaseNode>
  )
}
