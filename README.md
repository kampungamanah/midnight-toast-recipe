# Midnight Bananas Foster Toast

[![make.fun](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/kampungamanah/midnight-toast-recipe/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/kampungamanah/midnight-toast-recipe/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

An entry for [The Midnight Toast Recipe Contest](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) on make.fun: the most delicious, inventive, beginner-friendly toast recipe on one slice of bread and at most four pantry ingredients.

## The recipe

**Midnight Bananas Foster Toast**

- **Bread:** one thick slice of white bread, toasted golden.
- **Pantry ingredients (4):** half a banana, a knob of butter, a spoonful of brown sugar, a pinch of cinnamon.
- **Time:** about five minutes, one small pan, no skill required.

Banana coins fry in butter until golden at the edges, brown sugar melts over them into bubbling caramel, cinnamon goes over the top — and the whole sticky pile lands on the toast with every drop of caramel spooned after it. Best eaten warm, standing in the kitchen, at midnight.

## The program

`main.ts` writes the recipe to `/output/entry.txt`. It is plain Node 22 with the standard library only, and it guards the contest gate itself: the text must be 1 to 600 characters, and the program refuses to write anything outside that range. There is no network, no clock and no randomness, so every run produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
