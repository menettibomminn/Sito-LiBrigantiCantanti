<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep concert facts in `src/data/concerts.ts` and render optional details and admission in both the home feature and calendar, so a concert has consistent information across views.
- Use the concert's `poster` flag to display its image at its natural aspect ratio, so full event posters remain legible without cropping.
