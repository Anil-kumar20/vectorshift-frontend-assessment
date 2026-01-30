import { Handle, Position } from 'reactflow'

export default function BaseNode({
  title,
  inputs = [],
  outputs = [],
  children,
  width = 200,
  height = 'auto'
}) {
  return (
    <div
      style={{
        width,
        minHeight : height,
        border: '1px solid black',
        borderRadius: 6,
        padding: 8,
        background: '#fff',
      }}
    >
      <div style={{ fontWeight: 600, marginBottom : 6 }}>
        {title}
      </div>

      {/* Input handles */}
      {inputs.map((input, index) => (
        <Handle
          key={input}
          id={input}
          type="target"
          position={Position.Left}
          style={{ top : 40 + index * 20 }}
        />
      ))}

      <div>{children}</div>

      {/* Output handles */}
      {outputs.map((output, index) => (
        <Handle
          key={output}
          id={output}
          type="source"
          position={Position.Right}
          style={{ top : 40 + index * 20 }}
        />
      ))}
    </div>
  )
}
