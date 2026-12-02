/* Shared by the homepage and the gallery page.
   PHONE: WhatsApp number with country code, no + or spaces.

   TO ADD A CAKE:
   1. Put the photo in the images/cakes/ folder (e.g. images/cakes/aarav-football.jpg)
   2. Add one line to CAKES below, like the examples.
      cat  = the filter heading (Birthday, Kids, Occasions, Anniversary, Classic...)
      tags = optional theme names (must match a theme such as "Football", "Unicorn", "Floral") so the cake also shows under that theme.
   Cakes whose photo file is missing are simply not shown. */

const PHONE = "918451946417";

const CAKES = [
  {img:"images/cakes/cake-02.jpg", title:"Golden 50th Milestone", cat:"Birthday", desc:"A photo-topper celebration cake with gold and chocolate details.", tags:[]},
  {img:"images/cakes/cake-29.jpg", title:"Unicorn Rainbow", cat:"Kids", desc:"Rainbow piping and a unicorn topper on a happy white cake.", tags:["Unicorn"]},
  {img:"images/cakes/cake-12.jpg", title:"Pastel Two-Tier", cat:"Kids", desc:"Soft rainbow tiers with an ice-cream cone topper and pastel pearls.", tags:[]},
  {img:"images/cakes/cake-05.jpg", title:"Girl Power Skater", cat:"Kids", desc:"A 10th birthday cake with skates, medals and a finish-line theme.", tags:[]},
  {img:"images/cakes/cake-09.jpg", title:"Little Krishna Lotus", cat:"Birthday", desc:"Hand-finished lotuses and a peacock feather around a little Krishna topper.", tags:[]},
  {img:"images/cakes/cake-07.jpg", title:"Hubby & Wifey Red Velvet", cat:"Anniversary", desc:"Red velvet with a piped cream heart and roses.", tags:["Rose"]},
  {img:"images/cakes/cake-10.jpg", title:"Yellow Blossom", cat:"Birthday", desc:"A sunny yellow cake ringed with hand-piped white flowers.", tags:["Floral"]},
  {img:"images/cakes/cake-11.jpg", title:"Father's Day Roses", cat:"Occasions", desc:"A chocolate lattice cake with pastel roses and a heart plaque.", tags:["Rose", "Floral"]},
  {img:"images/cakes/cake-16.jpg", title:"Valentine's Heart", cat:"Occasions", desc:"A heart-shaped cake with piped roses and a Valentine's topper.", tags:["Rose"]},
  {img:"images/cakes/cake-23.jpg", title:"Women's Day Rosettes", cat:"Occasions", desc:"Pink and purple rosettes piped in a heart garland.", tags:["Floral"]},
  {img:"images/cakes/cake-01.jpg", title:"Blue Marble Birthday", cat:"Birthday", desc:"A calm blue marbled edge with gold detailing.", tags:[]},
  {img:"images/cakes/cake-03.jpg", title:"Golden Drip", cat:"Birthday", desc:"A golden glaze drip topped with a creamy crown and chocolate name.", tags:[]},
  {img:"images/cakes/cake-04.jpg", title:"Rainbow Ombre", cat:"Kids", desc:"A pastel rainbow cake with a rainbow topper and meringue kisses.", tags:[]},
  {img:"images/cakes/cake-06.jpg", title:"Gold & Black Balloons", cat:"Birthday", desc:"Cream with gold stars, sprinkles and glossy sphere accents.", tags:[]},
  {img:"images/cakes/cake-08.jpg", title:"Tricolour Bloom", cat:"Birthday", desc:"Green ruffles, white texture and sugar flowers.", tags:["Floral"]},
  {img:"images/cakes/cake-13.jpg", title:"Chocolate Drip Shell", cat:"Birthday", desc:"A glossy chocolate drip with a golden shell and blue spheres.", tags:[]},
  {img:"images/cakes/cake-14.jpg", title:"Purple Shimmer Tiers", cat:"Kids", desc:"Two tiers with a shimmer finish, bow and a crown topper.", tags:[]},
  {img:"images/cakes/cake-17.jpg", title:"Pink Shard Cake", cat:"Birthday", desc:"Pastel ombre with edible glass-style shards.", tags:[]},
  {img:"images/cakes/cake-19.jpg", title:"Butterfly Blue Ombre", cat:"Birthday", desc:"White waves fading to blue, with butterflies in flight.", tags:[]},
  {img:"images/cakes/cake-20.jpg", title:"Lavender Butterflies", cat:"Birthday", desc:"Two lavender tiers with feathers and butterflies.", tags:[]},
  {img:"images/cakes/cake-21.jpg", title:"Ocean Drip", cat:"Birthday", desc:"White and ocean blue with an orange drip and gold shell topper.", tags:[]},
  {img:"images/cakes/cake-22.jpg", title:"Social Media Fun", cat:"Birthday", desc:"A pink cake topped with app icons and a gold Happy Birthday.", tags:[]},
  {img:"images/cakes/cake-24.jpg", title:"Trekker's Adventure", cat:"Birthday", desc:"A mountain trail scene with a backpack and campfire.", tags:[]},
  {img:"images/cakes/cake-27.jpg", title:"Makeup Lover's 18th", cat:"Birthday", desc:"A pink pearl cake with makeup toppers for an 18th birthday.", tags:[]},
  {img:"images/cakes/cake-32.jpg", title:"BMW Car Cake", cat:"Birthday", desc:"A logo-inspired cake for a car enthusiast.", tags:[]},
  {img:"images/cakes/cake-31.jpg", title:"Garden Green", cat:"Birthday", desc:"Pistachio green glaze with buttercream blooms and leaves.", tags:["Floral"]},
  {img:"images/cakes/cake-18.jpg", title:"Butterscotch Crown", cat:"Classic", desc:"Piped cream edge with a crunchy butterscotch centre.", tags:[]},
  {img:"images/cakes/cake-26.jpg", title:"Red Velvet Rose", cat:"Classic", desc:"Red velvet panels with a swirl of cream roses.", tags:["Rose"]},
  {img:"images/cakes/cake-30.jpg", title:"Red Velvet Citrus", cat:"Classic", desc:"Red velvet crumb with orange slices and a cream finish.", tags:[]},
  {img:"images/cakes/cake-15.jpg", title:"Chocolate Crumble", cat:"Classic", desc:"Rich chocolate crumble with cream rosettes.", tags:[]},
  {img:"images/cakes/cake-25.jpg", title:"Fresh Fruit Cake", cat:"Classic", desc:"A cream cake finished with a ring of fresh fruit.", tags:[]},
  {img:"images/cakes/cake-28.jpg", title:"Dry Fruit Plum Cake", cat:"Classic", desc:"A rich, nutty cake topped with cashews and almonds.", tags:[]},
];
