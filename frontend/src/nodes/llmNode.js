import BaseNode from './BaseNode'

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      title="LLM"
      inputs={[`${id}-system`, `${id}-prompt`]}
      outputs={[`${id}-response`]}
      width={200}
      height={80}
    >
      <div>This is a LLM.</div>
    </BaseNode>
  )
}
