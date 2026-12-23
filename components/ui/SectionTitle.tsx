export function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="text-center text-3xl text-foreground xl:text-5xl">
      {children}
    </h2>
  )
}
