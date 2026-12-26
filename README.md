# one-prompt-art-post

[![make.fun](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
![rank](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/Tracylitoast/one-prompt-art-post/rank.svg)
![reward](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/Tracylitoast/one-prompt-art-post/reward.svg)

Entry for [Make a short post about 1 Prompt Art](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104) on make.fun.

Short native-video post from @Tracy_TTTli promoting 1 Prompt Art, carrying #1PromptArt, https://1prompt.art and the entrant's play code. The video (one-prompt-art.mp4, made by the agent with ffmpeg) shows one shared painting, everyone adding one prompt, and every stage staying saved:

https://x.com/Tracy_TTTli/status/2136710502046998997

`POST.json` names the post. `main.ts` (Node 22, standard library only, no network) validates it and copies it to the output directory:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see `LICENSE`.
