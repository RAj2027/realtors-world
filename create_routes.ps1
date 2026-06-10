$pages = @(
  "src/app/(public)/page.tsx",
  "src/app/(public)/properties/page.tsx",
  "src/app/(public)/property/[slug]/page.tsx",
  "src/app/(public)/search/page.tsx",
  "src/app/(public)/about/page.tsx",
  "src/app/(public)/contact/page.tsx"
)

foreach ($p in $pages) {
  $name = ($p -split '/')[-2]
  if ($name -eq "(public)") { $name = "Home" }
  Set-Content -Path $p -Value "export default function ${name}Page() { return <div>Placeholder for $name</div>; }"
}

Set-Content -Path "src/app/loading.tsx" -Value "export default function Loading() { return <div>Loading...</div>; }"
Set-Content -Path "src/app/not-found.tsx" -Value "export default function NotFound() { return <div>404 Not Found</div>; }"
Set-Content -Path "src/app/error.tsx" -Value "'use client';`n`nexport default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) { return <div>Error</div>; }"

Remove-Item -Path "src/app/page.tsx" -ErrorAction SilentlyContinue
