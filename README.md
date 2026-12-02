# Finding Chiikawa

A browser-based hidden-object game with five illustrated worlds and Chiikawa, Hachiware, and Usagi characters.

## Play

[Open the hosted game](https://finding-chiikawa-kyros.zanymarch8.chatgpt.site)

Find three exact characters per level by matching their poses, scarves, hats, and props. Drag to pan, use the zoom controls or mouse wheel, and use hints when needed. Restart shuffles character positions.

## Worlds

- Grand Central Station
- Splash Island Water Park
- Midnight Lantern Festival
- Little Wonders Department Store
- Snowpeak Mountain Resort

## Run locally

No dependencies or build step are required. Serve the game directory with Python:

```sh
python3 -m http.server 8000 --directory dist
```

Then open http://localhost:8000 in a browser. The HTML and six PNG artwork assets are included in `dist/`.

## Artwork

Unofficial fan-made game. Chiikawa characters belong to their respective rights holders. Scene illustrations and character artwork were generated for this project.
