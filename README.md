# Would Live Here Again

[![make.fun competition](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Wanxt27/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde-entry/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Wanxt27/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde-entry/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

An entry for the make.fun bounty
[Your Dog's One-Line Yelp Review of Living With You](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde):
one line, at most 199 characters, a dog reviewing its owner the way a
diner reviews a restaurant — the rating, the complaint, and the thing
it keeps coming back for.

`main.ts` (Node 22, standard library only) writes the review to
`/output/entry.txt`, then reads it back and checks it is a single line
within the character limit. The output is deterministic: every run
writes the same bytes.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
