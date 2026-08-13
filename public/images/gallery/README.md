# Gallery images

Drop real warehouse, product, delivery, and team photos here. The `/gallery`
page reads its image list from `lib/gallery.ts` — every file you drop here
needs an entry there (or a placeholder if you want to leave the tile empty
until the real photo arrives).

## File naming
Use lowercase, hyphen-separated names so the URL stays clean:

```
warehouse-1.jpg
warehouse-2.jpg
product-split-1.5.jpg
delivery-1.jpg
team-1.jpg
```

## Image specs
- Format: `.jpg` (photos) or `.png` (screenshots with transparency)
- Recommended width: 1600px or larger for crisp grids
- Keep file size under ~300 KB — run through `sips -s format jpeg --resampleWidth 1600` on macOS or `imageoptim` before committing
- Try to shoot landscape (3:2 or 4:3) — the grid crops to 4:3

## Categories
Each image is tagged with one of four categories:
- `warehouse` — inventory, racks, packing bay
- `product` — clean shots of individual appliances
- `delivery` — vans, installations, on-site
- `team` — staff, technicians, leadership

See `lib/gallery.ts` for the source of truth.
