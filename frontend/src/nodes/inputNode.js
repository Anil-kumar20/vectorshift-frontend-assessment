import { useState } from 'react'
import BaseNode from './BaseNode'

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  )
  const [inputType, setInputType] = useState(
    data?.inputType || 'Text'
  )

  return (
    <BaseNode
      title="Input"
      outputs={[`${id}-value`]}
      width={200}
      height={80}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <label>
          Name:
          <input
            type="text"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
            style={{ width : '100%' }}
          />
        </label>

        <label>
          Type:
          <select
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
            style={{ width : '100%' }}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  )
}
