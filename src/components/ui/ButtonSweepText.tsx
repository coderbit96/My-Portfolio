import { Children, cloneElement, isValidElement, type ReactNode } from "react";

function applySweep(node: ReactNode): ReactNode {
  if (typeof node === "string" && node.trim()) {
    return <span className="button-color-sweep">{node}</span>;
  }

  if (isValidElement<{ children?: ReactNode }>(node) && node.props.children != null) {
    return cloneElement(node, {
      ...node.props,
      children: Children.map(node.props.children, applySweep)
    });
  }

  return node;
}

/** Applies the label sweep to visible text while leaving icons and layout intact. */
export default function ButtonSweepText({ children }: { children: ReactNode }) {
  return <>{Children.map(children, applySweep)}</>;
}
