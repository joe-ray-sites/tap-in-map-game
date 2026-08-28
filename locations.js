// Tap-In USA — location pool.
// 5 tiers of difficulty. Each day picks one hole per tier (tier 1 = Hole 1 ... tier 5 = Hole 5).
// lat/lon in degrees. "story" is the post-hole history lesson.

const LOCATION_TIERS = [
  // ───────── TIER 1 — The Gimmes (front-of-the-tee-box famous) ─────────
  [
    {
      name: "Statue of Liberty", label: "the Statue of Liberty, New York",
      lat: 40.6892, lon: -74.0445,
      story: "Dedicated October 28, 1886, Lady Liberty was a gift from France, with an internal iron frame engineered by Gustave Eiffel. Her copper skin is only about as thick as two pennies — she's held her pose through 140 years of Atlantic weather anyway."
    },
    {
      name: "Golden Gate Bridge", label: "the Golden Gate Bridge, San Francisco",
      lat: 37.8199, lon: -122.4783,
      story: "Opened in 1937, the Golden Gate was the longest suspension span on Earth for 27 years. The Navy wanted it painted in black and yellow stripes for visibility — the architect fought for 'International Orange' instead, and won one for style."
    },
    {
      name: "Las Vegas Strip", label: "the Las Vegas Strip, Nevada",
      lat: 36.1147, lon: -115.1728,
      story: "Here's a fun bar bet: most of the Las Vegas Strip isn't in Las Vegas. The famous stretch of casinos mostly sits in an unincorporated town called Paradise, Nevada — a setup dating to the 1950s, when casino owners preferred to stay outside city taxes."
    },
    {
      name: "Miami Beach", label: "Miami Beach, Florida",
      lat: 25.7907, lon: -80.1300,
      story: "A century ago this was a mangrove swamp and a failed coconut plantation. The 1920s land boom turned it into a resort city, and the 1930s left it with the largest collection of Art Deco architecture in the world — over 800 pastel-colored buildings."
    },
    {
      name: "Space Needle", label: "the Space Needle, Seattle",
      lat: 47.6205, lon: -122.3493,
      story: "Built for the 1962 World's Fair in roughly 400 days, the Space Needle was sketched on a placemat by hotel executive Edward Carlson, who doodled a 'flying saucer on a stick.' It was the tallest structure west of the Mississippi when it opened."
    },
    {
      name: "Gateway Arch", label: "the Gateway Arch, St. Louis",
      lat: 38.6247, lon: -90.1848,
      story: "Eero Saarinen's stainless steel arch, finished in 1965, is exactly as wide as it is tall: 630 feet. It commemorates St. Louis's role as the 'Gateway to the West' — the jumping-off point for Lewis and Clark and generations of westbound settlers."
    },
    {
      name: "The Alamo", label: "The Alamo, San Antonio",
      lat: 29.4260, lon: -98.4861,
      story: "In 1836, roughly 200 Texian defenders held this former Spanish mission against a far larger Mexican army for 13 days before falling. Six weeks later, 'Remember the Alamo!' was the battle cry at San Jacinto, where Texas won its independence."
    },
    {
      name: "Independence Hall", label: "Independence Hall, Philadelphia",
      lat: 39.9489, lon: -75.1500,
      story: "One modest brick building, two founding documents: the Declaration of Independence was adopted here in 1776, and eleven years later the Constitution was debated and signed in the very same room. The chairs are original; the air conditioning is not."
    },
    {
      name: "Hollywood Sign", label: "the Hollywood Sign, Los Angeles",
      lat: 34.1341, lon: -118.3215,
      story: "It went up in 1923 reading 'HOLLYWOODLAND' — a real estate billboard meant to last about 18 months. The ad outlived the housing development, lost its last four letters in 1949, and became the most famous sign on Earth entirely by accident."
    },
    {
      name: "Times Square", label: "Times Square, New York City",
      lat: 40.7580, lon: -73.9855,
      story: "Longacre Square got its new name in 1904 when The New York Times moved in — and the paper threw a New Year's Eve fireworks party to celebrate. The ball drop began three years later, and roughly a million people have shown up every December 31 since."
    },
    {
      name: "The White House", label: "the White House, Washington, D.C.",
      lat: 38.8977, lon: -77.0365,
      story: "British troops burned it in 1814 — legend says Dolley Madison saved George Washington's portrait on the way out. By 1948 the interior was so structurally shot that Truman had the whole inside gutted and rebuilt while the famous outer walls stood hollow."
    },
    {
      name: "Walt Disney World", label: "Walt Disney World, Orlando",
      lat: 28.4177, lon: -81.5812,
      story: "Disney bought 27,000 Florida acres in the 1960s using shell companies with names like 'M.T. Lott' so nobody would jack up the price. When the Orlando Sentinel finally broke the secret, land prices went from $180 an acre to $80,000 nearly overnight."
    },
    {
      name: "Mall of America", label: "the Mall of America, Minnesota",
      lat: 44.8549, lon: -93.2422,
      story: "Built on the old Metropolitan Stadium site where the Twins and Vikings played, it's so big that it has no central heating — skylights, store lights, and shopper body heat keep it warm through Minnesota winters. Home plate from the stadium is still set into a floor."
    },
    {
      name: "Wrigley Field", label: "Wrigley Field, Chicago",
      lat: 41.9484, lon: -87.6553,
      story: "Opened in 1914, Wrigley was the last major league park to get lights — the Cubs didn't play a night game at home until August 8, 1988. The ivy on the outfield wall went in back in 1937, and there are special ground rules for balls that vanish into it."
    },
    {
      name: "Fenway Park", label: "Fenway Park, Boston",
      lat: 42.3467, lon: -71.0972,
      story: "Baseball's oldest active ballpark opened the same week the Titanic sank in April 1912, which kept it off the front pages. Its 37-foot left-field wall, the Green Monster, exists mostly because the street behind it left no room for bleachers."
    },
    {
      name: "Johnson Space Center", label: "NASA's Johnson Space Center, Houston",
      lat: 29.5519, lon: -95.0983,
      story: "'Houston' was the first word spoken from the surface of the Moon — because Mission Control sat right here. The center has guided every American crewed flight since 1965, and its historic Apollo control room has been restored down to the ashtrays."
    },
    {
      name: "Empire State Building", label: "the Empire State Building, New York City",
      lat: 40.7484, lon: -73.9857,
      story: "Thrown up in just 410 days during the Great Depression, it won the 'race to the sky' against the Chrysler Building and stayed the world's tallest for 40 years. King Kong climbed it in 1933, two years after it opened — the best free advertising in skyscraper history."
    },
    {
      name: "Willis Tower", label: "the Willis Tower (forever the Sears Tower), Chicago",
      lat: 41.8789, lon: -87.6359,
      story: "The world's tallest building from 1973 to 1998, its innovative 'bundled tube' design was reportedly inspired by a pack of cigarettes. It was renamed Willis Tower in 2009, a fact most Chicagoans have agreed to ignore indefinitely."
    },
    {
      name: "Ryman Auditorium", label: "the Ryman Auditorium, Nashville",
      lat: 36.1612, lon: -86.7784,
      story: "A riverboat captain built it as a tabernacle in 1892 after getting religion at a revival meeting. It became the 'Mother Church of Country Music' as home of the Grand Ole Opry from 1943 to 1974 — and its acoustics are still ranked among the best rooms in America."
    },
    {
      name: "Lambeau Field", label: "Lambeau Field, Green Bay, Wisconsin",
      lat: 44.5013, lon: -88.0622,
      story: "Home of the NFL's only publicly owned team — over 500,000 fans hold Packers shares that pay no dividends and grant nothing but bragging rights. The 1967 'Ice Bowl' was played here at −13°F, cold enough that the referee's whistle froze to his lips."
    },
    {
      name: "Rose Bowl", label: "the Rose Bowl, Pasadena, California",
      lat: 34.1613, lon: -118.1676,
      story: "'The Granddaddy of Them All' has hosted its New Year's college football game since 1902, plus five Super Bowls and the 1994 World Cup final. The Rose Parade came first, though — the football game was added to help pay for the flowers."
    },
    {
      name: "Waikiki Beach", label: "Waikiki Beach, Honolulu",
      lat: 21.2793, lon: -157.8292,
      story: "Once the playground of Hawaiian royalty, Waikiki is where Duke Kahanamoku — Olympic gold medalist and the father of modern surfing — taught the world to ride waves. His statue on the beach is perpetually draped in fresh flower leis."
    },
    {
      name: "Red Rocks", label: "Red Rocks Amphitheatre, Colorado",
      lat: 39.6654, lon: -105.2057,
      story: "A naturally perfect concert venue wedged between 300-foot sandstone monoliths, opened in 1941 and built by Depression-era CCC crews. The Beatles played here in 1964 — and it was the only show on that entire U.S. tour that didn't sell out."
    },
    {
      name: "Indianapolis Motor Speedway", label: "the Indianapolis Motor Speedway",
      lat: 39.7954, lon: -86.2339,
      story: "The largest-capacity sports venue on Earth — roughly a quarter-million seats — and home of the Indy 500 since 1911. The original 1909 track was paved with 3.2 million bricks; a single yard of them survives at the start-finish line, and winners kneel to kiss it."
    },
    {
      name: "Centennial Olympic Park", label: "Centennial Olympic Park, Atlanta",
      lat: 33.7603, lon: -84.3936,
      story: "Built as the town square of the 1996 Summer Games, the Olympics where Muhammad Ali — hands trembling, spirit absolutely not — lit the cauldron in one of sport's great moments. The Fountain of Rings still fires water shows synchronized to music every day."
    },
    {
      name: "Santa Monica Pier", label: "the Santa Monica Pier, California",
      lat: 34.0083, lon: -118.4987,
      story: "Opened in 1909 and now the official western end of Route 66 — the 'End of the Trail' sign is one of the most photographed spots in California. Its Ferris wheel is the world's first solar-powered one, spinning on pure sunshine."
    },
    {
      name: "Rock & Roll Hall of Fame", label: "the Rock & Roll Hall of Fame, Cleveland",
      lat: 41.5085, lon: -81.6954,
      story: "Why Cleveland? Because local DJ Alan Freed popularized the very phrase 'rock and roll' on Cleveland radio in 1951 — and because the city out-hustled every rival to win the museum. I.M. Pei designed the glass pyramid, admitting he had to attend rock concerts to figure out what he was building."
    },
    {
      name: "Temple Square", label: "Temple Square, Salt Lake City",
      lat: 40.7707, lon: -111.8911,
      story: "Brigham Young picked this spot in 1847, reportedly declaring 'This is the right place.' The granite temple took 40 years to build, and the domed Tabernacle's acoustics are so sharp that a pin dropped at the pulpit can be heard 170 feet away in the back row."
    },
    {
      name: "Balboa Park", label: "Balboa Park, San Diego",
      lat: 32.7341, lon: -117.1446,
      story: "The ornate Spanish-style buildings were built for the 1915 Panama-California Exposition. The world-famous San Diego Zoo was born from its leftovers — legend says a local doctor heard an abandoned exposition lion roaring and decided the animals needed a permanent home."
    },
    {
      name: "Arrowhead Stadium", label: "Arrowhead Stadium, Kansas City",
      lat: 39.0489, lon: -94.4839,
      story: "Officially the loudest outdoor stadium on Earth: in 2014, Chiefs fans set the Guinness World Record at 142.2 decibels — louder than standing behind a jet engine. Opposing offenses have been practicing with speaker walls ever since."
    },
    {
      name: "The Bean", label: "The Bean (Cloud Gate), Chicago",
      lat: 41.8827, lon: -87.6233,
      story: "Anish Kapoor's sculpture is officially 'Cloud Gate,' a name roughly nobody uses. Its 168 steel plates were welded and polished so perfectly that no seam is visible — and the artist initially hated the nickname before surrendering to the world's most-photographed legume."
    },
    {
      name: "Brooklyn Bridge", label: "the Brooklyn Bridge, New York City",
      lat: 40.7061, lon: -73.9969,
      story: "When designer John Roebling died and his son Washington was left bedridden by the bends, it was Emily Roebling who ran the project for over a decade — quietly becoming one of history's great engineers. After the 1883 opening, P.T. Barnum marched 21 elephants across to prove it was sturdy."
    },
    {
      name: "The River Walk", label: "the River Walk, San Antonio",
      lat: 29.4237, lon: -98.4925,
      story: "After a deadly 1921 flood, San Antonio nearly paved its river into a storm sewer. Architect Robert Hugman's wilder idea — a below-street-level promenade of shops and cafes — got built by WPA crews instead, and became the blueprint every 'riverwalk' in America copies."
    },
    {
      name: "Beale Street", label: "Beale Street, Memphis",
      lat: 35.1398, lon: -90.0520,
      story: "W.C. Handy published some of the first blues sheet music from this street, and a young B.B. King picked up his nickname here — 'Beale Street Blues Boy,' trimmed to B.B. Congress made it official in 1977: Beale Street is the Home of the Blues."
    },
    {
      name: "Venice Beach", label: "Venice Beach, Los Angeles",
      lat: 33.9850, lon: -118.4695,
      story: "Developer Abbot Kinney built an actual replica of Venice here in 1905 — canals, arched bridges, imported gondoliers poling tourists around. Most canals were paved over for cars, but a few remain, a short stroll from Muscle Beach, where 1930s acrobats invented the California body."
    },
    {
      name: "Daytona", label: "Daytona International Speedway, Florida",
      lat: 29.1852, lon: -81.0705,
      story: "Stock car racing was literally born on this beach — the hard-packed sand hosted land-speed runs and races for decades before the 31-degree banked speedway opened in 1959. The first Daytona 500 finished so close it took officials three days of studying photos to declare Lee Petty the winner."
    },
    { name: "Lincoln Memorial", label: "the Lincoln Memorial, Washington, D.C.", lat: 38.8893, lon: -77.0502,
      story: "Dedicated in 1922 with Lincoln's own son in attendance, the memorial became America's stage: Marian Anderson sang here in 1939 when a concert hall turned her away, and Dr. King delivered 'I Have a Dream' from these steps in 1963. The spot is marked where he stood." },
    { name: "Navy Pier", label: "Navy Pier, Chicago", lat: 41.8917, lon: -87.6086,
      story: "Built in 1916 as a shipping dock and briefly a naval training base — future president George H.W. Bush practiced carrier landings on Lake Michigan here. Its 200-foot Ferris wheel honors the original: the world's very first Ferris wheel debuted at Chicago's 1893 World's Fair." },
    { name: "Yankee Stadium", label: "Yankee Stadium, the Bronx", lat: 40.8296, lon: -73.9262,
      story: "The original 1923 'House That Ruth Built' opened with — naturally — a Babe Ruth home run. The franchise's 27 championships make it the most decorated team in North American sports, and Monument Park keeps its retired numbers like a hall of marble." },
    { name: "Grand Ole Opry", label: "the Grand Ole Opry House, Nashville", lat: 36.2068, lon: -86.6922,
      story: "The longest-running radio broadcast in American history — on air since 1925. When the show moved from the Ryman in 1974, a six-foot circle of the old stage came along, so every artist still sings from the same oak boards Hank Williams stood on." },
    { name: "Pike Place Market", label: "Pike Place Market, Seattle", lat: 47.6097, lon: -122.3422,
      story: "America's oldest continuously operating farmers market opened in 1907 after outrage over onion prices. It's home to flying salmon, the gum wall, and — across from the fish stand — the very first Starbucks, still pouring under the original logo." },
    { name: "The Superdome", label: "the Superdome, New Orleans", lat: 29.9511, lon: -90.0812,
      story: "The largest fixed-dome structure on Earth when it opened in 1975, it has hosted more Super Bowls than any other stadium. After sheltering thousands during Katrina, its 2006 reopening — a blocked punt returned for a touchdown on Monday Night Football — became one of sports' great comeback roars." },
    { name: "Golden Gate Park", label: "Golden Gate Park, San Francisco", lat: 37.7694, lon: -122.4862,
      story: "Bigger than Central Park and built on what critics called uninhabitable sand dunes, it hosts a herd of bison that has lived here since 1891. The 1967 Summer of Love essentially began on its Hippie Hill." },
    { name: "Faneuil Hall", label: "Faneuil Hall, Boston", lat: 42.3601, lon: -71.0542,
      story: "The 'Cradle of Liberty,' where Samuel Adams rallied colonists against the Crown. Its grasshopper weathervane was so famous that during the Revolution, suspected spies were asked what sat atop Faneuil Hall — miss the question and you had some explaining to do." },
    { name: "Central Park", label: "Central Park, New York City", lat: 40.7829, lon: -73.9654,
      story: "Every inch is designed — the 'natural' landscape took 20,000 workers, more gunpowder than was fired at Gettysburg, and ten million cartloads of soil. Olmsted and Vaux wanted a democratic backyard for the whole city; 42 million visits a year say it worked." },
    { name: "Dollywood", label: "Dollywood, Pigeon Forge, Tennessee", lat: 35.7953, lon: -83.5320,
      story: "Dolly Parton bought into a struggling Smoky Mountains park in 1986 and turned it into Tennessee's biggest ticketed attraction. True to Dolly, it employs master craftsmen to keep mountain arts alive — and its bald eagle sanctuary is the largest in the country." },
    { name: "Talladega", label: "Talladega Superspeedway, Alabama", lat: 33.5680, lon: -86.0666,
      story: "NASCAR's biggest, fastest oval — 2.66 miles, 33-degree banking, and a 212 mph lap that got restrictor plates invented. Local legend blames strange wrecks on a curse from the Native American burial ground the track supposedly sits on; drivers mostly blame the 200 mph pack racing." },
    { name: "Augusta National", label: "Augusta National Golf Club, Georgia", lat: 33.5021, lon: -82.0227,
      story: "Home of the Masters since 1934, built on a former plant nursery — each hole is named for a tree or shrub. Pimento cheese sandwiches still cost $1.50, phones are banned, and the azaleas allegedly get iced to bloom on schedule. A green jacket here beats any trophy." },
    { name: "Pebble Beach", label: "Pebble Beach Golf Links, California", lat: 36.5687, lon: -121.9495,
      story: "Routinely ranked the most beautiful golf course on Earth, its cliff-edge holes above Carmel Bay have hosted six U.S. Opens. Jack Nicklaus said if he had one round left to play, he'd play it here. Green fees run north of $600 — walk-ins welcome, wallets warned." },
    { name: "Monterey Bay Aquarium", label: "the Monterey Bay Aquarium, California", lat: 36.6182, lon: -121.9016,
      story: "Built inside a former sardine cannery on the row John Steinbeck made famous, it pioneered exhibiting a living kelp forest — waves and all. Its sea otter rescue program has returned hundreds to the wild, and its deep-sea camera feeds are the internet's favorite screensaver." },
    { name: "Gatlinburg", label: "Gatlinburg, Tennessee", lat: 35.7143, lon: -83.5102,
      story: "A two-street mountain town wedged against the Smokies that swells from 4,000 residents to 40,000 visitors on a summer day. Its SkyBridge is the longest pedestrian suspension bridge in North America — glass panels mid-span, for those who enjoy regret." },
    { name: "Myrtle Beach", label: "Myrtle Beach, South Carolina", lat: 33.6891, lon: -78.8867,
      story: "Sixty miles of sand they call the Grand Strand, plus a defensible claim as the miniature golf capital of the world — about 35 courses, volcanoes and pirate ships included. Roughly 20 million vacationers a year; approximately all of them play putt-putt." },
    { name: "Atlantic City", label: "the Atlantic City Boardwalk, New Jersey", lat: 39.3556, lon: -74.4230,
      story: "America's first boardwalk (1870), built so hotel lobbies would stop filling with beach sand. It gave the world saltwater taffy, the Miss America pageant, and — via its street names — the Monopoly board. Yes, Marvin Gardens is a real place (spelled Marven)." },
    { name: "Branson", label: "Branson, Missouri", lat: 36.6437, lon: -93.2185,
      story: "An Ozark town of 12,000 with more theater seats than Broadway. The live-music boom started with the Baldknobbers family show in 1959, and today Highway 76 runs past dozens of theaters — plus a full-scale half-replica of the Titanic, because Branson." },
    { name: "Jackson Hole", label: "Jackson Hole, Wyoming", lat: 43.4799, lon: -110.7624,
      story: "The valley where the Tetons leap 7,000 feet straight off the sagebrush floor. Its town square has arches of shed elk antlers gathered by Boy Scouts, and its airport is the only commercial one inside a national park." },
    { name: "Aspen", label: "Aspen, Colorado", lat: 39.1911, lon: -106.8175,
      story: "A silver boomtown that went nearly ghost after 1893, then reinvented itself as America's glamour ski resort. Hunter S. Thompson ran for sheriff here in 1970 on the 'Freak Power' ticket and nearly won — his platform included renaming the town 'Fat City' to scare off developers." },
    { name: "Napa Valley", label: "Napa Valley, California", lat: 38.2975, lon: -122.2869,
      story: "In the 1976 'Judgment of Paris,' French judges blind-tasted California wines against Bordeaux's best — and Napa won both categories, rewriting the world wine map. The valley now draws more visitors than Disneyland, one tasting room at a time." },
    { name: "Cape Cod", label: "Cape Cod, Massachusetts", lat: 41.6525, lon: -70.2881,
      story: "The flexed arm of Massachusetts, where the Pilgrims actually landed first (five weeks before Plymouth) and where Marconi sent America's first transatlantic wireless message. Its National Seashore exists thanks to a president with a house there: John F. Kennedy." },
    { name: "The Hamptons", label: "the Hamptons, Long Island, New York", lat: 40.8843, lon: -72.3895,
      story: "Colonial farm villages that became the summer address of American wealth — the potato fields sprouted hedgerows and $100 million beach houses. Jackson Pollock did his drip paintings in a barn in Springs, priced out of Manhattan at the time." },
    { name: "Palm Springs", label: "Palm Springs, California", lat: 33.8303, lon: -116.5453,
      story: "Hollywood's desert playground, born of the studios' 'two-hour rule' — stars had to stay within two hours of the lot. The result: Sinatra's pad, more midcentury-modern architecture per block than anywhere in America, and 350 days of sun to admire it in." },
    { name: "Savannah", label: "Savannah, Georgia", lat: 32.0809, lon: -81.0912,
      story: "Laid out in 1733 around 22 shady public squares that still function exactly as designed — America's first planned city, and maybe its most walkable. Sherman spared it in 1864 and famously offered the city to Lincoln as a Christmas present." },
    { name: "Hilton Head", label: "Hilton Head Island, South Carolina", lat: 32.1897, lon: -80.7431,
      story: "America's first eco-planned resort town: no building taller than the trees, no neon, street lights kept dim for the sea turtles. Under the golf courses runs deep Gullah history — the island's freedmen community, Mitchelville, was the first self-governed town of formerly enslaved people." },
    { name: "Harley-Davidson Museum", label: "the Harley-Davidson Museum, Milwaukee", lat: 43.0316, lon: -87.9163,
      story: "The company started in a 10-by-15-foot Milwaukee shed in 1903 and survived the Depression as one of only two American motorcycle makers left standing. The museum's strangest exhibit: a Harley swept to sea by Japan's 2011 tsunami that washed up in Canada — still identifiable, owner found." },
    { name: "AT&T Stadium", label: "AT&T Stadium, Arlington, Texas", lat: 32.7473, lon: -97.0945,
      story: "'Jerry World' cost $1.3 billion and contains a video board so colossal — 60 yards wide — that punters have hit it. The Cowboys built the world's largest domed stadium and hung museum-grade modern art in the concourses, because everything's bigger, etc." },
    { name: "Notre Dame Stadium", label: "Notre Dame Stadium, South Bend, Indiana", lat: 41.6983, lon: -86.2339,
      story: "The House That Rockne Built (1930), where 'Win one for the Gipper' became American shorthand. Overlooking the field from the library facade is a mural of Christ with arms raised — positioned, by happy accident, in perfect view of the end zone: Touchdown Jesus." },
    { name: "The Horseshoe", label: "Ohio Stadium — the Horseshoe, Columbus", lat: 40.0017, lon: -83.0197,
      story: "A 1922 concrete colossus critics called too big at 66,000 seats; it now packs over 102,000 for Ohio State Saturdays. The marching band's 'Script Ohio' has been looped since 1936, with the i-dot sousaphone honor treated roughly like a knighthood." },
    { name: "The Big House", label: "Michigan Stadium — the Big House, Ann Arbor", lat: 42.2658, lon: -83.7487,
      story: "The largest stadium in the Western Hemisphere — 107,601 seats, and it has topped 100,000 fans at every game since 1975. From the street it looks modest; three-quarters of the bowl is dug into the ground, a skyscraper's worth of stadium hiding below the sidewalk." },
    { name: "Lake Placid", label: "Lake Placid, New York", lat: 44.2795, lon: -73.9799,
      story: "A village of 2,500 that has hosted the Winter Olympics twice — and witnessed the 1980 'Miracle on Ice,' when American college kids beat the unbeatable Soviets. You can still ride a bobsled on the Olympic track, screaming optional but customary." },
    { name: "Virginia Beach", label: "Virginia Beach, Virginia", lat: 36.8529, lon: -75.9780,
      story: "Guinness lists it as the world's longest pleasure beach, and its boardwalk statue of King Neptune stands 24 nautical feet tall. Just offshore in 1718, the Royal Navy finally cornered Blackbeard — the pirate's head came back to Virginia on a bowsprit." },
    { name: "Lake of the Ozarks", label: "the Lake of the Ozarks, Missouri", lat: 38.1298, lon: -92.6293,
      story: "When Bagnell Dam corked the Osage River in 1931, it created a serpentine lake with more shoreline than the coast of California. Locals call it 'the Magic Dragon' for its shape — and summer weekends turn its coves into the Midwest's biggest boat party." },
    { name: "Wisconsin Dells", label: "Wisconsin Dells", lat: 43.6275, lon: -89.7710,
      story: "Sandstone canyons carved by glacial floods made it a Victorian tourist darling; a century later it crowned itself the Waterpark Capital of the World, with more waterslides per capita than anywhere on Earth. The famous Ducks — WWII amphibious trucks — have toured the cliffs since 1946." },
    { name: "Coney Island", label: "Coney Island, Brooklyn", lat: 40.5749, lon: -73.9857,
      story: "The people's playground: home of the 1927 Cyclone coaster (still rattling), the original Nathan's Famous, and the hot dog eating contest held every Fourth of July since the 1970s. At its peak, Coney's electric lights were so bright sailors used them to navigate." }
  ],

  // ───────── TIER 2 — Solid Fairway Shots (famous, slightly less pin-point-able) ─────────
  [
    {
      name: "Mount Rushmore", label: "Mount Rushmore, South Dakota",
      lat: 43.8791, lon: -103.4591,
      story: "Carved between 1927 and 1941, Rushmore was originally supposed to show the presidents down to their waists — money and World War II cut the project short. Nearly 400 workers dynamited 450,000 tons of granite, and remarkably, none died doing it."
    },
    {
      name: "Old Faithful", label: "Old Faithful geyser, Yellowstone",
      lat: 44.4605, lon: -110.8281,
      story: "Yellowstone became the world's first national park in 1872, and Old Faithful is its most reliable performer: it erupts roughly every 90 minutes, launching up to 8,400 gallons of boiling water as high as 180 feet. It has never missed a tee time."
    },
    {
      name: "Graceland", label: "Graceland, Memphis",
      lat: 35.0477, lon: -90.0260,
      story: "Elvis Presley bought Graceland in 1957 for about $100,000 — he was 22 years old. Today it's one of the most-visited private homes in America, complete with the famous Jungle Room, which Elvis furnished in about 30 minutes at a Memphis showroom."
    },
    {
      name: "Kennedy Space Center", label: "Kennedy Space Center, Florida",
      lat: 28.5729, lon: -80.6490,
      story: "On July 16, 1969, Apollo 11 left Launch Complex 39A here, carrying three men and roughly the computing power of a modern greeting card to the Moon. The Vehicle Assembly Building nearby is so vast that clouds can form inside it on humid days."
    },
    {
      name: "Pearl Harbor", label: "Pearl Harbor, Hawaii",
      lat: 21.3649, lon: -157.9497,
      story: "The December 7, 1941 attack pulled the United States into World War II. The USS Arizona still rests where she sank, and more than 80 years later she still releases a few drops of oil to the surface each day — visitors call them the 'black tears.'"
    },
    {
      name: "Grand Canyon Village", label: "the Grand Canyon's South Rim, Arizona",
      lat: 36.0544, lon: -112.1401,
      story: "The Colorado River spent about six million years carving this 277-mile-long canyon, exposing rock nearly two billion years old at the bottom. Theodore Roosevelt called it 'the one great sight which every American should see' — and he wasn't wrong."
    },
    {
      name: "Niagara Falls", label: "Niagara Falls, New York",
      lat: 43.0962, lon: -79.0377,
      story: "In 1901, a 63-year-old schoolteacher named Annie Edson Taylor became the first person to survive going over the falls in a barrel. Her advice afterward: 'No one ought ever do that again.' Roughly 3,160 tons of water go over every second."
    },
    {
      name: "French Quarter", label: "the French Quarter, New Orleans",
      lat: 29.9584, lon: -90.0644,
      story: "Founded by the French in 1718 — but here's the twist: most of the 'French' Quarter's architecture is actually Spanish. Great fires in 1788 and 1794 burned the original French buildings while Spain governed the city, so Spain rebuilt it in its own style."
    },
    {
      name: "Yosemite Valley", label: "Yosemite Valley, California",
      lat: 37.7456, lon: -119.5936,
      story: "In 1864 — mid-Civil War — Lincoln signed the Yosemite Grant, the first time the U.S. set aside wild land purely to protect it. John Muir later camped here with Teddy Roosevelt for three nights, a trip that helped shape the whole national park idea."
    },
    {
      name: "Mount St. Helens", label: "Mount St. Helens, Washington",
      lat: 46.1914, lon: -122.1956,
      story: "On May 18, 1980, the volcano's north face collapsed in the largest landslide ever recorded, and the eruption blew 1,300 feet off the summit. Ash fell on eleven states — and within a few years, wildflowers were already pushing back through the gray."
    },
    {
      name: "Devils Tower", label: "Devils Tower, Wyoming",
      lat: 44.5902, lon: -104.7146,
      story: "Teddy Roosevelt made this 867-foot column of volcanic rock America's first national monument in 1906. Sacred to more than twenty Plains tribes, it later got a second life in pop culture as the mountain Richard Dreyfuss sculpts out of mashed potatoes in 'Close Encounters.'"
    },
    {
      name: "Key West", label: "the Southernmost Point, Key West, Florida",
      lat: 24.5465, lon: -81.7975,
      story: "The painted buoy says 90 miles to Cuba, and for a while in 1982 Key West jokingly seceded as the 'Conch Republic' after a Border Patrol roadblock snarled the only highway out. Hemingway's six-toed cats still patrol his old house a few blocks away."
    },
    {
      name: "Lake Tahoe", label: "Lake Tahoe, on the California–Nevada line",
      lat: 39.0968, lon: -120.0324,
      story: "North America's largest alpine lake is 1,645 feet deep — second in the U.S. only to Crater Lake — and holds enough water to cover all of California 14 inches deep. Mark Twain called the view 'the fairest picture the whole earth affords.'"
    },
    {
      name: "Churchill Downs", label: "Churchill Downs, Louisville, Kentucky",
      lat: 38.2027, lon: -85.7708,
      story: "The Kentucky Derby has run here every year since 1875 — war, Depression, and pandemic included — making it America's longest continuously held sporting event. They call it the most exciting two minutes in sports; the hats take considerably longer."
    },
    {
      name: "Alcatraz", label: "Alcatraz Island, San Francisco Bay",
      lat: 37.8270, lon: -122.4230,
      story: "In 29 years as a federal prison, Alcatraz officially never had a successful escape — though the three men who paddled off on a raincoat raft in 1962 were never found, and the FBI kept the file open for 17 years. Al Capone played banjo in the inmate band."
    },
    {
      name: "Great Smoky Mountains", label: "the Great Smoky Mountains, on the Tennessee–North Carolina line",
      lat: 35.5629, lon: -83.4985,
      story: "America's most-visited national park holds more tree species than all of northern Europe, and each June its synchronous fireflies blink in unison — one of the only places on Earth you can watch thousands of insects keep perfect time together."
    },
    {
      name: "Crater Lake", label: "Crater Lake, Oregon",
      lat: 42.9446, lon: -122.1090,
      story: "America's deepest lake (1,943 feet) fills the collapsed shell of Mount Mazama, which blew itself apart 7,700 years ago. Its strangest resident is the 'Old Man of the Lake' — a 30-foot tree trunk that has floated perfectly upright for more than 120 years."
    },
    {
      name: "Delicate Arch", label: "Delicate Arch, in Arches National Park, Utah",
      lat: 38.7436, lon: -109.4993,
      story: "The 52-foot freestanding arch on Utah's license plates is a geological short-timer: erosion created it, and erosion will eventually drop it. Early cowboys had less romantic names for it, including 'the Chaps' and 'the Schoolmarm's Bloomers.'"
    },
    {
      name: "Mount Rainier", label: "Mount Rainier, Washington",
      lat: 46.8523, lon: -121.7603,
      story: "The most heavily glaciated peak in the lower 48 carries more ice than all other Cascade volcanoes combined. It hides behind clouds so often that Seattleites treat its rare appearances as an event, announced simply: 'The Mountain is out.'"
    },
    {
      name: "The Everglades", label: "the Everglades, Florida",
      lat: 25.2866, lon: -80.8987,
      story: "Not a swamp but a river — 60 miles wide, a few inches deep, flowing almost imperceptibly toward the sea. It's the only place on Earth where alligators and crocodiles live side by side, which locals mention with a certain pride."
    },
    {
      name: "Badlands", label: "the Badlands, South Dakota",
      lat: 43.8554, lon: -102.3397,
      story: "The Lakota called this maze of eroded spires 'mako sica' — literally 'bad lands' — and French trappers agreed: 'bad lands to cross.' The formations erode about an inch a year and are packed with fossils; some of the best finds have been made by kids on family vacations."
    },
    {
      name: "Glacier National Park", label: "Glacier National Park, Montana",
      lat: 48.6966, lon: -113.7183,
      story: "The park held around 80 glaciers in 1850; roughly two dozen remain. Its Going-to-the-Sun Road is such an engineering marvel that plowing it each spring takes months — crews routinely dig through snowdrifts 80 feet deep at the aptly named Big Drift."
    },
    {
      name: "Zion Canyon", label: "Zion Canyon, Utah",
      lat: 37.2982, lon: -113.0263,
      story: "Mormon settlers named it Zion — 'sanctuary' — after the Virgin River canyon sheltered them; one early visitor countered that it was 'un-Zion-like' and lost the naming battle. The famous Angels Landing trail got its name when a pastor declared only an angel could land up there."
    },
    {
      name: "Cape Hatteras", label: "the Cape Hatteras Lighthouse, North Carolina's Outer Banks",
      lat: 35.2510, lon: -75.5288,
      story: "Guarding the 'Graveyard of the Atlantic,' where more than 600 ships have wrecked, America's tallest brick lighthouse pulled off its own escape in 1999: with the sea closing in, engineers put all 4,800 tons on rails and rolled it 2,900 feet inland — intact."
    },
    {
      name: "Bixby Bridge", label: "the Bixby Bridge, Big Sur, California",
      lat: 36.3715, lon: -121.9017,
      story: "The 1932 span that made Big Sur reachable was built partly by San Quentin inmates working off sentence time at 35 cents a day. Before the highway, residents were so isolated that a trip to Monterey — 13 miles as the crow flies — took three days by wagon."
    },
    {
      name: "Badwater Basin", label: "Badwater Basin, Death Valley, California",
      lat: 36.2299, lon: -116.8249,
      story: "At 282 feet below sea level, this salt flat is North America's lowest point — look up at the cliff behind it and a small sign marks where sea level actually is. In 1913, nearby Furnace Creek hit 134°F, still the hottest air temperature ever reliably recorded on Earth."
    },
    {
      name: "Mammoth Cave", label: "Mammoth Cave, Kentucky",
      lat: 37.1870, lon: -86.1005,
      story: "The longest known cave system on Earth — more than 400 miles mapped, with no end in sight. Much of the early mapping was done in the 1840s by Stephen Bishop, an enslaved guide who crossed the cave's 'Bottomless Pit' on a cedar ladder by lantern light."
    },
    {
      name: "Biltmore Estate", label: "the Biltmore Estate, Asheville, North Carolina",
      lat: 35.5408, lon: -82.5522,
      story: "George Vanderbilt's 250-room French château — still the largest privately owned home in America — opened in 1895 with an indoor pool, a bowling alley, and 35 bedrooms. Its forests were managed by Gifford Pinchot, who went on to found the U.S. Forest Service."
    },
    {
      name: "Mount Vernon", label: "George Washington's Mount Vernon, Virginia",
      lat: 38.7080, lon: -77.0865,
      story: "Washington called farming 'the most delectable' of pursuits and ran Mount Vernon as a cutting-edge estate — he even built one of America's largest whiskey distilleries here. In 1858, a women's association bought and saved the crumbling house, launching American historic preservation."
    },
    {
      name: "Carlsbad Caverns", label: "Carlsbad Caverns, New Mexico",
      lat: 32.1479, lon: -104.5567,
      story: "A teenage cowboy named Jim White discovered the caverns in 1898 by riding toward what he thought was smoke — it was hundreds of thousands of bats spiraling out for the night. The evening bat flight still happens all summer, and the crowd watches in requested silence."
    },
    {
      name: "Pikes Peak", label: "Pikes Peak, Colorado",
      lat: 38.8409, lon: -105.0423,
      story: "The summit view in 1893 moved professor Katharine Lee Bates to write 'America the Beautiful' — purple mountain majesties, the actual view. Zebulon Pike, whose name it bears, tried to climb it in 1806, failed in waist-deep November snow, and declared it might never be summited."
    },
    {
      name: "Acadia", label: "Acadia National Park, Maine",
      lat: 44.3386, lon: -68.2733,
      story: "The first national park east of the Mississippi was assembled almost entirely from donated land — including 45 miles of car-free carriage roads John D. Rockefeller Jr. built himself. In fall and winter, the summit of Cadillac Mountain catches the first sunrise in the United States."
    },
    {
      name: "Rocky Mountain National Park", label: "Rocky Mountain National Park, Colorado",
      lat: 40.3428, lon: -105.6836,
      story: "Trail Ridge Road tops out at 12,183 feet — the highest continuous paved road in America, closed half the year by snow it can't beat. In gateway town Estes Park sits the Stanley Hotel, whose corridors gave Stephen King the idea for 'The Shining' during a one-night stay."
    },
    {
      name: "Sedona", label: "Sedona, Arizona",
      lat: 34.8697, lon: -111.7610,
      story: "The red rocks glow like embers at sunset thanks to iron oxide in the sandstone, and New Age seekers claim the town sits on energy 'vortexes.' Sedona guards its views so fiercely that its McDonald's has the only teal arches on Earth — gold clashed with the rocks."
    },
    {
      name: "White Sands", label: "White Sands, New Mexico",
      lat: 32.7796, lon: -106.3257,
      story: "The world's largest gypsum dunefield — 275 square miles of blinding white that, unlike regular sand, stays cool underfoot in summer. The dunes sit inside a missile range, and the park politely closes when tests fly overhead."
    },
    {
      name: "Redwood National Park", label: "Redwood National Park, California",
      lat: 41.2132, lon: -124.0046,
      story: "Home of the tallest living things on Earth — coast redwoods that drink from the fog itself. The tallest of all, a 380-footer named Hyperion, was found in 2006; its exact location is kept secret to protect it from the trampling feet of its admirers."
    },
    { name: "Anchorage", label: "Anchorage, Alaska", lat: 61.2181, lon: -149.9003,
      story: "Home to 40% of all Alaskans, with about 1,500 moose wandering town like oversized pigeons. The 1964 Good Friday earthquake — magnitude 9.2, the strongest ever recorded in North America — dropped whole neighborhoods thirty feet; the city rebuilt right on top." },
    { name: "Joshua Tree", label: "Joshua Tree National Park, California", lat: 33.8734, lon: -115.9010,
      story: "Mormon travelers thought the twisted yuccas looked like Joshua raising his arms to heaven. The park's boulder piles draw rock climbers from everywhere, and its night skies helped make it a pilgrimage site for musicians — U2 borrowed the name for a certain album." },
    { name: "Bryce Canyon", label: "Bryce Canyon, Utah", lat: 37.5930, lon: -112.1871,
      story: "Thousands of orange stone spires called hoodoos, which Paiute tradition says are the Legend People frozen by Coyote. Namesake homesteader Ebenezer Bryce reviewed his amphitheater of wonders with pioneer practicality: 'a hell of a place to lose a cow.'" },
    { name: "Grand Teton", label: "Grand Teton National Park, Wyoming", lat: 43.7904, lon: -110.6818,
      story: "The most dramatic front range in America — no foothills, just 7,000 feet of granite straight up. Half the park exists because John D. Rockefeller Jr. secretly bought 35,000 acres of ranchland through a dummy company and donated it, to considerable local fury." },
    { name: "Lake Powell", label: "Lake Powell, on the Utah–Arizona line", lat: 37.0683, lon: -111.2433,
      story: "Glen Canyon Dam drowned a canyon system some called more beautiful than the Grand Canyon, creating a reservoir with nearly 2,000 miles of shoreline — more than the entire U.S. West Coast. Houseboats now float 400 feet above places only a handful of river runners ever saw." },
    { name: "Lake Havasu", label: "Lake Havasu City, Arizona — home of London Bridge", lat: 34.4839, lon: -114.3225,
      story: "In 1968, chainsaw tycoon Robert McCulloch bought the actual 1831 London Bridge for $2.46 million, shipped its 10,000 granite blocks to the Arizona desert, and rebuilt it over a channel he dug himself. Legend claims he thought he was buying Tower Bridge; he always denied it." },
    { name: "Multnomah Falls", label: "Multnomah Falls, Oregon", lat: 45.5762, lon: -122.1158,
      story: "Oregon's tallest waterfall drops 620 feet in two graceful tiers through the Columbia River Gorge, with a 1914 stone footbridge spanning the splash zone. It's the most-visited natural site in the Pacific Northwest — and it freezes into a cathedral of ice in hard winters." },
    { name: "Mount Whitney", label: "Mount Whitney, California", lat: 36.5785, lon: -118.2923,
      story: "The tallest peak in the lower 48 at 14,505 feet — yet close enough to Death Valley that you can see America's highest and lowest points in a single day's drive. Day hikers need a lottery permit for the 22-mile round trip; their reward is a summit hut and thin, triumphant air." },
    { name: "Shenandoah", label: "Shenandoah National Park and Skyline Drive, Virginia", lat: 38.4869, lon: -78.4409,
      story: "A 105-mile ridgeline drive with 75 overlooks, built by Depression-era CCC 'boys' whose stonework still lines every mile. Beneath the blue haze that names the Blue Ridge live more black bears per square mile than almost anywhere in America." },
    { name: "Garden of the Gods", label: "Garden of the Gods, Colorado Springs", lat: 38.8784, lon: -104.8698,
      story: "Sandstone fins the color of embers, tipped on end by the same uplift that raised Pikes Peak behind them. Railroad magnate Charles Perkins bought the land and his family gave it to the city forever — on the condition that it remain free to all. It still is." },
    { name: "Great Sand Dunes", label: "Great Sand Dunes National Park, Colorado", lat: 37.7916, lon: -105.5943,
      story: "North America's tallest dunes — 750 feet of sand piled improbably against 13,000-foot peaks. Spring snowmelt creates Medano Creek, a beach in the mountains where the water flows in rhythmic waves; kids sled the dunes on rented boards year-round." },
    { name: "Petrified Forest", label: "the Petrified Forest and Painted Desert, Arizona", lat: 35.0657, lon: -109.7815,
      story: "Two-hundred-million-year-old logs turned to rainbow quartz, scattered across badlands striped like sunset. Rangers receive 'conscience letters' every week — visitors mailing back stolen crystals they're convinced brought them bad luck." },
    { name: "Saguaro", label: "Saguaro National Park, Tucson, Arizona", lat: 32.2967, lon: -111.1666,
      story: "The giant saguaro grows only in the Sonoran Desert, takes 75 years to sprout its first arm, and can live two centuries storing tons of water behind accordion pleats. Harming one in Arizona is a felony — the cactus has better legal protection than most buildings." },
    { name: "Hoh Rain Forest", label: "the Hoh Rain Forest, Olympic Peninsula, Washington", lat: 47.8601, lon: -123.9343,
      story: "A temperate rain forest drinking 12 feet of rain a year, where moss upholsters every surface and elk drift through green light. It guards 'One Square Inch of Silence' — a spot researchers call the quietest place in the lower 48." },
    { name: "Sleeping Bear Dunes", label: "Sleeping Bear Dunes, Michigan", lat: 44.8348, lon: -86.0419,
      story: "Ojibwe tradition tells of a mother bear who swam Lake Michigan ahead of her cubs and still waits atop the bluff for them. The 450-foot dune plunge to the lake is famous for a sign golfers understand: going down is free; being rescued coming up costs $3,000." },
    { name: "Finger Lakes", label: "the Finger Lakes, New York", lat: 42.7004, lon: -76.9195,
      story: "Eleven long, skinny lakes gouged by glaciers — Seneca and Cayuga are among the deepest in America. The hillsides' slate soils and lake-tempered air built the East Coast's premier wine country, with more than 100 wineries ringed around the water." },
    { name: "Stowe", label: "Stowe, Vermont", lat: 44.4654, lon: -72.6874,
      story: "A white-steepled village below Mount Mansfield, Vermont's highest peak, where the real Von Trapp family — of 'Sound of Music' fame — settled and opened a lodge because it reminded them of Austria. Fall turns the whole valley the color of maple syrup, which is also for sale." },
    { name: "Lancaster County", label: "Amish country — Lancaster County, Pennsylvania", lat: 40.0379, lon: -76.3055,
      story: "Home of America's oldest Amish settlement, where 40,000 people farm with horses, travel by buggy, and end schooling at eighth grade by choice. The farmland is some of the most productive non-irrigated soil in the country — worked much as it was in 1750." },
    { name: "Assateague", label: "Assateague Island, on the Maryland–Virginia line", lat: 38.0593, lon: -75.2442,
      story: "A wind-raked barrier island ruled by wild horses — legend says survivors of a Spanish shipwreck, records say colonists dodging livestock taxes. Every July, Virginia's 'saltwater cowboys' swim the Chincoteague herd across the channel, a tradition since 1925." },
    { name: "Sanibel Island", label: "Sanibel Island, Florida", lat: 26.4390, lon: -82.1101,
      story: "The island lies east-west against a north-south coast, making it a net that catches seashells from the whole Gulf — collectors hunched in the surf do the 'Sanibel Stoop.' Two-thirds of the island is wildlife refuge, and there's not a single traffic light." },
    { name: "The Emerald Coast", label: "Destin and the Emerald Coast, Florida", lat: 30.3935, lon: -86.4958,
      story: "Sand so white it squeaks — nearly pure quartz washed down from the Appalachians over millennia — against water the color of bottle glass. Destin calls itself the 'World's Luckiest Fishing Village,' with the largest charter fleet in Florida to prove it." },
    { name: "Hot Springs", label: "Hot Springs, Arkansas", lat: 34.5133, lon: -93.0538,
      story: "Congress protected these thermal waters in 1832 — four decades before Yellowstone — making it arguably America's oldest park. Its Bathhouse Row drew presidents, ballplayers, and gangsters alike; Al Capone kept a favorite suite with sightlines on the door." },
    { name: "Cadillac Ranch", label: "Cadillac Ranch, Amarillo, Texas", lat: 35.1872, lon: -101.9871,
      story: "Ten Cadillacs buried nose-down in a wheat field in 1974, allegedly at the angle of the Great Pyramid. The eccentric millionaire who commissioned it wanted art that baffled passersby; Route 66 travelers now add spray paint daily, which is not vandalism but participation." },
    { name: "Santa Fe", label: "Santa Fe, New Mexico", lat: 35.6870, lon: -105.9378,
      story: "The oldest capital city in the United States, founded in 1610 — a decade before the Mayflower. At 7,199 feet it's also the highest, and its adobe building code keeps the whole city the color of the hills it sits on. Georgia O'Keeffe painted from here for decades." },
    { name: "Canyonlands", label: "Canyonlands National Park, Utah", lat: 38.3269, lon: -109.8202,
      story: "The Colorado and Green rivers carve this wilderness into three vast districts that no road connects — driving between overlooks a few miles apart can take hours. In 1959, ranger Bates Wilson lobbied for the park by cooking politicians dinner in the backcountry; it worked." },
    { name: "Antelope Canyon", label: "Antelope Canyon, near Page, Arizona", lat: 36.8619, lon: -111.3743,
      story: "A slot canyon sculpted by flash floods into sandstone waves, where midday light drops in glowing shafts to the floor. On Navajo land and visitable only with Navajo guides, it's likely the most-photographed canyon on Earth — one image of it sold for $6.5 million." },
    { name: "Monument Valley", label: "Monument Valley, on the Arizona–Utah line", lat: 36.9980, lon: -110.0985,
      story: "The sandstone buttes that mean 'The West' to the whole world — because John Ford shot nine films here, starting with 'Stagecoach' in 1939. It's Navajo Tribal Park land, and the valley's most famous stretch of highway is where Forrest Gump finally stopped running." },
    { name: "San Juan Islands", label: "the San Juan Islands, Washington", lat: 48.5482, lon: -123.0246,
      story: "An archipelago where three resident orca pods rule the channels and ferries thread between forested islands. In 1859, the U.S. and Britain nearly went to war here over a shot pig — the 'Pig War' ended with joint occupation and exactly one casualty: the pig." },
    { name: "Catalina Island", label: "Catalina Island, California", lat: 33.3879, lon: -118.4163,
      story: "Chewing-gum magnate William Wrigley Jr. bought nearly the whole island in 1919 and sent the Chicago Cubs here for spring training for 30 years. Its bison herd descends from 14 left behind by a 1924 film crew; golf carts outnumber cars in Avalon." },
    { name: "Thousand Islands", label: "the Thousand Islands, New York", lat: 44.3442, lon: -75.9647,
      story: "Actually 1,864 islands where the St. Lawrence leaves Lake Ontario — an island counts if it stays above water year-round and supports two living trees. Gilded Age millionaires built castles on private islands; the salad dressing really did originate here." },
    { name: "Cedar Point", label: "Cedar Point, Sandusky, Ohio", lat: 41.4822, lon: -82.6836,
      story: "Open since 1870 on a Lake Erie sand spit, it's the second-oldest amusement park in America and the self-crowned Roller Coaster Capital of the World — 17 coasters, several of them former world-record holders. Enthusiasts make pilgrimages the way golfers visit St. Andrews." },
    { name: "Lookout Mountain", label: "Lookout Mountain, Chattanooga, Tennessee", lat: 35.0110, lon: -85.3399,
      story: "Civil War soldiers fought the 'Battle Above the Clouds' on these slopes; tourists now ride America's steepest passenger railway up them. The 'See Rock City' ads painted on more than 900 barn roofs across the South made this one of America's original road trip stops." },
    { name: "Stone Mountain", label: "Stone Mountain, Georgia", lat: 33.8053, lon: -84.1455,
      story: "A granite monadnock rising 800 feet out of the Georgia piedmont — the exposed tip of a rock body stretching miles underground. The skytram-and-laser-show park around it draws four million visitors a year, making it Georgia's most-visited attraction." },
    { name: "Door County", label: "Door County, Wisconsin", lat: 45.1275, lon: -87.2437,
      story: "A limestone peninsula with 300 miles of shoreline, 11 lighthouses, and cherry orchards that bloom like New England transplanted to the Midwest. Its signature meal is the fish boil, which climaxes with kerosene on the fire and a controlled fireball — dinner theater, Wisconsin style." },
    { name: "Theodore Roosevelt National Park", label: "Theodore Roosevelt National Park, North Dakota", lat: 46.9790, lon: -103.5387,
      story: "TR came to these badlands in 1883 to hunt bison and lost both his wife and mother on the same day months later; he credited the Dakota solitude with rebuilding him. The conservation president's park now holds wild horses, bison, and the little cabin he ranched from." },
    { name: "Sun Valley", label: "Sun Valley, Idaho", lat: 43.6971, lon: -114.3517,
      story: "America's first destination ski resort, invented in 1936 by a railroad looking for winter passengers — the chairlift was invented here, adapted from a banana-boat loading hook. Hemingway finished 'For Whom the Bell Tolls' in room 206 of the lodge." }
  ],

  // ───────── TIER 3 — Approach Shots (history-class famous, map-quiz tricky) ─────────
  [
    {
      name: "Gettysburg", label: "Gettysburg battlefield, Pennsylvania",
      lat: 39.8143, lon: -77.2311,
      story: "The three-day battle in July 1863 was the Civil War's bloodiest and its turning point. Four months later Lincoln delivered the Gettysburg Address here — just 272 words, short enough that the photographer didn't manage a single shot of him speaking."
    },
    {
      name: "Kitty Hawk", label: "the Wright brothers' first flight site, Kitty Hawk, North Carolina",
      lat: 36.0646, lon: -75.7057,
      story: "On December 17, 1903, the Wright Flyer stayed airborne for 12 seconds and covered 120 feet — a distance shorter than the wingspan of a 747. The brothers chose these dunes for their steady wind and soft sand, which is also solid golf-course logic."
    },
    {
      name: "Little Bighorn", label: "Little Bighorn Battlefield, Montana",
      lat: 45.5694, lon: -107.4297,
      story: "In June 1876, Lakota, Northern Cheyenne, and Arapaho warriors — inspired by Sitting Bull and led in the field by Crazy Horse — wiped out George Custer's immediate command. It was a stunning victory, though the U.S. response ultimately crushed the tribes' resistance."
    },
    {
      name: "Hoover Dam", label: "Hoover Dam, on the Nevada–Arizona line",
      lat: 36.0161, lon: -114.7377,
      story: "Finished in 1935 — two years ahead of schedule, during the Great Depression — Hoover Dam contains enough concrete to pave a two-lane highway from San Francisco to New York. Engineers say its concrete is still slowly curing and strengthening today."
    },
    {
      name: "Mackinac Island", label: "Mackinac Island, Michigan",
      lat: 45.8492, lon: -84.6189,
      story: "Cars have been banned on Mackinac Island since 1898, when residents decided the new 'horseless carriages' spooked the horses. Transportation is still by hoof, foot, and bicycle — and the island's fudge shops go through roughly 10 tons of butter a year."
    },
    {
      name: "Taos Pueblo", label: "Taos Pueblo, New Mexico",
      lat: 36.4389, lon: -105.5442,
      story: "The multi-story adobe buildings of Taos Pueblo have been continuously inhabited for over 1,000 years, making this one of the oldest living communities in the United States. The walls are earth, straw, and water — remade by hand, generation after generation."
    },
    {
      name: "Salem", label: "Salem, Massachusetts",
      lat: 42.5195, lon: -70.8967,
      story: "In 1692, witch trial hysteria here led to 20 executions and shattered the community. Within a few years jurors publicly apologized, and Massachusetts eventually exonerated the accused — a cautionary tale about panic that Salem now retells to a million visitors a year."
    },
    {
      name: "Tombstone", label: "Tombstone, Arizona",
      lat: 31.7128, lon: -110.0673,
      story: "The 1881 Gunfight at the O.K. Corral — Wyatt Earp, his brothers, and Doc Holliday versus the Clanton–McLaury cowboys — lasted about 30 seconds and fired about 30 shots. The town's founder was told he'd find only his tombstone out here; he named his silver claim accordingly."
    },
    {
      name: "Plymouth Rock", label: "Plymouth Rock, Massachusetts",
      lat: 41.9584, lon: -70.6620,
      story: "No Pilgrim ever wrote about landing on a rock — the identification came 121 years later from a 94-year-old who'd heard it from his father. The rock has been moved, dropped, split, and chipped by souvenir hunters, which is why first-time visitors always say the same thing: 'That's it?'"
    },
    {
      name: "Valley Forge", label: "Valley Forge, Pennsylvania",
      lat: 40.0973, lon: -75.4599,
      story: "No battle was fought at Valley Forge — the enemy in the winter of 1777–78 was cold, hunger, and disease, which killed nearly 2,000 soldiers. But it's also where Baron von Steuben drilled Washington's ragged army into a professional force. They marched out better than they marched in."
    },
    {
      name: "Fort Sumter", label: "Fort Sumter, Charleston Harbor, South Carolina",
      lat: 32.7523, lon: -79.8747,
      story: "The Civil War began here at 4:30 a.m. on April 12, 1861, with a 34-hour bombardment — during which, remarkably, no one on either side was killed by enemy fire. The war that followed would take more American lives than every other U.S. war combined."
    },
    {
      name: "The Hermitage", label: "Andrew Jackson's Hermitage, near Nashville, Tennessee",
      lat: 36.2147, lon: -86.6127,
      story: "Andrew Jackson's plantation home is also his resting place — and legend has it his pet parrot, Poll, had to be removed from the 1845 funeral for swearing a blue streak it had learned from the president himself."
    },
    {
      name: "Sutter's Mill", label: "Sutter's Mill, Coloma, California",
      lat: 38.8004, lon: -120.8917,
      story: "On January 24, 1848, carpenter James Marshall spotted gold flakes in the millrace here, and within two years 300,000 people had stampeded to California. Neither Marshall nor mill owner John Sutter got rich — the rush trampled Sutter's land and ruined him."
    },
    {
      name: "Appomattox Court House", label: "Appomattox Court House, Virginia",
      lat: 37.3771, lon: -78.7960,
      story: "Lee surrendered to Grant here on April 9, 1865, in Wilmer McLean's parlor. McLean had moved to Appomattox after the war's first major battle was fought on his farm at Manassas — so the Civil War effectively began in his backyard and ended in his living room."
    },
    {
      name: "Crazy Horse Memorial", label: "the Crazy Horse Memorial, South Dakota",
      lat: 43.8366, lon: -103.6238,
      story: "Begun in 1948 at the invitation of Lakota elders, the mountain carving of Crazy Horse will be the largest sculpture on Earth if finished — all four Rushmore heads would fit inside just his head. The project famously refuses federal money and carves on, generation after generation."
    },
    {
      name: "Walden Pond", label: "Walden Pond, Concord, Massachusetts",
      lat: 42.4395, lon: -71.3358,
      story: "Thoreau's cabin experiment here (1845–47) cost exactly $28.12½ to build — he itemized it. His night in jail for refusing a poll tax produced 'Civil Disobedience,' the essay that later shaped both Gandhi and Martin Luther King Jr."
    },
    {
      name: "Jamestown", label: "Jamestown, Virginia — the first permanent English settlement",
      lat: 37.2091, lon: -76.7758,
      story: "Founded in 1607, thirteen years before the Mayflower. Of the 500 colonists in the fort during the 1609–10 'starving time,' about 60 survived. For a century historians believed the original fort had washed into the river — archaeologists found it in 1994, almost entirely intact."
    },
    {
      name: "Antietam", label: "Antietam battlefield, Maryland",
      lat: 39.4735, lon: -77.7446,
      story: "September 17, 1862 remains the bloodiest single day in American history — roughly 23,000 casualties by nightfall. The Union's narrow victory gave Lincoln the moment he'd been waiting for: five days later he issued the preliminary Emancipation Proclamation."
    },
    {
      name: "Vicksburg", label: "Vicksburg, Mississippi",
      lat: 32.3460, lon: -90.8496,
      story: "After a 47-day siege in which residents lived in caves dug into the hillsides, Vicksburg surrendered to Grant on July 4, 1863 — giving the Union the Mississippi River. The date stung so badly that the city declined to celebrate Independence Day for the better part of 80 years."
    },
    {
      name: "Washington's Crossing", label: "Washington's Crossing on the Delaware River, Pennsylvania",
      lat: 40.2967, lon: -74.8672,
      story: "On Christmas night 1776, with the Revolution near collapse, Washington ferried 2,400 men through an ice-choked river to surprise the Hessians at Trenton. The password that night was 'Victory or Death.' The famous painting gets the flag, the boat, and the standing pose wrong — the comeback it depicts, it gets right."
    },
    {
      name: "Old North Bridge", label: "the Old North Bridge, Concord, Massachusetts",
      lat: 42.4694, lon: -71.3489,
      story: "On April 19, 1775, colonial minutemen returned British fire here — the 'shot heard round the world,' as Emerson's hymn later put it. The war's first day ended with farmers chasing the world's most powerful army 18 miles back to Boston."
    },
    {
      name: "Fort McHenry", label: "Fort McHenry, Baltimore",
      lat: 39.2630, lon: -76.5800,
      story: "Francis Scott Key watched the British bombard this fort for 25 hours in 1814 from a truce ship in the harbor. The 'broad stripes and bright stars' he saw at dawn belonged to a 30-by-42-foot garrison flag sewn by Mary Pickersgill — big enough that the fort's commander wanted the enemy to 'have no difficulty seeing it.'"
    },
    {
      name: "Monticello", label: "Thomas Jefferson's Monticello, Virginia",
      lat: 38.0086, lon: -78.4532,
      story: "Jefferson spent 40 years designing and redesigning his mountaintop home, filling it with gadgets: a seven-day clock, automatic doors, a dumbwaiter for wine. He died here on July 4, 1826 — fifty years to the day after the Declaration, and hours before John Adams."
    },
    {
      name: "Lincoln's Springfield", label: "Abraham Lincoln's home, Springfield, Illinois",
      lat: 39.7970, lon: -89.6462,
      story: "The only house Lincoln ever owned, where he lived 17 years and raised his sons. Departing for Washington in 1861, he told his neighbors from the train: 'I now leave, not knowing when, or whether ever, I may return.' He returned four years later, in a funeral car."
    },
    {
      name: "St. Augustine", label: "St. Augustine, Florida — America's oldest city",
      lat: 29.8977, lon: -81.3120,
      story: "Founded by Spain in 1565 — decades before Jamestown or Plymouth — making it the oldest continuously occupied European city in the country. Its fort is built of coquina, a soft shell-stone that absorbed cannonballs like a sponge instead of shattering; the fort was besieged repeatedly and never taken."
    },
    {
      name: "Ford's Theatre", label: "Ford's Theatre, Washington, D.C.",
      lat: 38.8967, lon: -77.0258,
      story: "Lincoln was shot here on April 14, 1865, five days after Appomattox, and died the next morning in the Petersen boarding house across the street. The theater stayed dark for more than a century — it didn't host another play until 1968."
    },
    {
      name: "Donner Pass", label: "Donner Pass, in California's Sierra Nevada",
      lat: 39.3151, lon: -120.3305,
      story: "The pass that trapped the Donner Party in the brutal winter of 1846–47 became, strangely, America's favorite corridor: the transcontinental railroad, the first transcontinental highway, and the first transcontinental telephone line all chose the same notch in the Sierra."
    },
    {
      name: "Dexter Avenue", label: "Dexter Avenue Baptist Church, Montgomery, Alabama",
      lat: 32.3773, lon: -86.3006,
      story: "When Rosa Parks kept her seat on December 1, 1955, the bus boycott that followed was organized from this church's basement by its brand-new pastor — a 26-year-old named Martin Luther King Jr. The boycott lasted 381 days and ended segregation on Montgomery's buses."
    },
    {
      name: "Menlo Park", label: "Edison's Menlo Park laboratory site, New Jersey",
      lat: 40.5623, lon: -74.3433,
      story: "At history's first invention factory, Thomas Edison promised 'a minor invention every ten days and a big thing every six months' — and roughly delivered, producing the phonograph and the practical light bulb here. Newspapers dubbed him the Wizard of Menlo Park."
    },
    {
      name: "Colonial Williamsburg", label: "Colonial Williamsburg, Virginia",
      lat: 37.2707, lon: -76.6975,
      story: "Virginia's colonial capital, where Patrick Henry rehearsed revolution in the House of Burgesses. By the 1920s it was a sleepy town sitting on its own history — until a local rector convinced John D. Rockefeller Jr. to quietly buy and restore it, creating the world's largest living-history museum."
    },
    {
      name: "Fort Knox", label: "Fort Knox, Kentucky",
      lat: 37.8823, lon: -85.9636,
      story: "The gold vault opened in 1936 behind a 20-ton door, and during WWII it guarded more than bullion — the original Declaration of Independence and Constitution rode out the war inside. No single person knows the full combination; staff each know only a piece."
    },
    {
      name: "Four Corners", label: "the Four Corners Monument",
      lat: 36.9990, lon: -109.0452,
      story: "The only spot in America where four states meet — tourists line up to plank across Arizona, Utah, Colorado, and New Mexico at once. Surveys later found the marker sits slightly off the intended spot, but courts ruled the monument itself IS the border. The map bends to the brass disk."
    },
    {
      name: "Punxsutawney", label: "Punxsutawney, Pennsylvania",
      lat: 40.9437, lon: -78.9709,
      story: "Every February 2 since 1887, a groundhog named Phil has predicted the weather here before a top-hatted 'Inner Circle' — who insist it's been the same immortal groundhog all along, sustained by a secret elixir. Phil's actual accuracy rate hovers around 39%. Nobody minds."
    },
    {
      name: "Hitsville U.S.A.", label: "Hitsville U.S.A. — the Motown house, Detroit",
      lat: 42.3644, lon: -83.0884,
      story: "Berry Gordy bought this modest house in 1959 with an $800 family loan and a dream. Studio A ran nearly 22 hours a day, and out of its 'snakepit' came Smokey Robinson, the Supremes, Stevie Wonder, Marvin Gaye — more hits per square foot than anywhere in music history."
    },
    {
      name: "Cooperstown", label: "Cooperstown, New York — home of the Baseball Hall of Fame",
      lat: 42.7006, lon: -74.9244,
      story: "The Hall of Fame landed here in 1939 on the strength of a story that Abner Doubleday invented baseball in a Cooperstown pasture — a tale historians had already debunked. No matter: a village of 1,800 became the sport's Jerusalem, and every summer induction weekend outdraws the town 20 to 1."
    },
    {
      name: "Woodstock Site", label: "the Woodstock festival site, Bethel, New York",
      lat: 41.7013, lon: -74.8807,
      story: "The 1969 festival wasn't held anywhere near the town of Woodstock — it landed on Max Yasgur's dairy farm in Bethel, 50 miles away, after other towns said no. Organizers sold 186,000 tickets; around 400,000 showed up, the fences came down, and it became a free concert by necessity."
    },
    { name: "Bunker Hill", label: "the Bunker Hill Monument, Boston", lat: 42.3764, lon: -71.0608,
      story: "'Don't fire until you see the whites of their eyes' — the ammo-starved colonists' order in June 1775. The British took the hill but lost over 1,000 men doing it, proving the rebels would stand and fight. Bonus trivia: the battle was actually fought on neighboring Breed's Hill." },
    { name: "Yorktown", label: "Yorktown, Virginia", lat: 37.2388, lon: -76.5097,
      story: "Where the Revolution effectively ended in October 1781 — Washington's army and the French fleet trapped Cornwallis against the river. Legend says the British band played 'The World Turned Upside Down' at the surrender; Cornwallis himself claimed illness and sent a deputy." },
    { name: "Saratoga", label: "the Saratoga battlefield, New York", lat: 43.0125, lon: -73.6370,
      story: "The 1777 American victory that convinced France to join the war — historians' shortlist for the most consequential battle in U.S. history. Its best general on the field was Benedict Arnold, whose leg wound is honored by a monument that pointedly refuses to name him." },
    { name: "San Jacinto", label: "the San Jacinto Monument, near Houston, Texas", lat: 29.7497, lon: -95.0797,
      story: "On April 21, 1836, Sam Houston's army overran Santa Anna's camp in 18 minutes, shouting 'Remember the Alamo!' — winning Texas its independence at siesta time. The monument marking it stands 567 feet, built deliberately taller than the Washington Monument. Texas." },
    { name: "Chalmette", label: "the Battle of New Orleans site, Chalmette, Louisiana", lat: 29.9430, lon: -89.9906,
      story: "Andrew Jackson's ragtag force — regulars, militia, free Black soldiers, Choctaw fighters, and Jean Lafitte's pirates — shredded a British assault here in January 1815. Neither side knew the peace treaty had been signed two weeks earlier; the win made Jackson president anyway." },
    { name: "Shiloh", label: "the Shiloh battlefield, Tennessee", lat: 35.1470, lon: -88.3428,
      story: "April 1862, and the war's first true bloodbath: 23,000 casualties in two days, more than all previous American wars combined. Wounded soldiers' wounds glowed faintly in the dark at 'Angel's Glow' — solved 139 years later by two teenagers as bioluminescent bacteria." },
    { name: "Sagamore Hill", label: "Sagamore Hill — Theodore Roosevelt's home, Oyster Bay, New York", lat: 40.8859, lon: -73.4993,
      story: "TR's 'Summer White House,' stuffed floor-to-ceiling with hunting trophies, books, and the energy of a man who wrote 35 of them. From its porch he ran the country, negotiated the peace that won his Nobel, and led his six children on 'obstacle walks' — through obstacles, never around." },
    { name: "Hyde Park", label: "Franklin D. Roosevelt's Hyde Park, New York", lat: 41.7683, lon: -73.9336,
      story: "FDR's lifelong home on the Hudson, where he hosted the King of England at a hot dog picnic in 1939 — scandalizing protocol and delighting the press. He built the first presidential library here, and he and Eleanor rest in the rose garden." },
    { name: "The Breakers", label: "The Breakers, Newport, Rhode Island", lat: 41.4699, lon: -71.2981,
      story: "The Vanderbilts' 70-room Italian palazzo, the crown jewel of Newport's Gilded Age 'cottages' — a word the rich used with straight faces. Its kitchen was placed in a separate wing partly for fire safety: the previous Breakers had burned down." },
    { name: "Mystic Seaport", label: "Mystic Seaport, Connecticut", lat: 41.3625, lon: -71.9662,
      story: "A recreated 19th-century seafaring village around the Charles W. Morgan — the last wooden whaleship on Earth, veteran of 37 voyages. The town's other export is culinary: a certain 1988 Julia Roberts movie made Mystic Pizza a landmark of its own." },
    { name: "Sleepy Hollow", label: "Sleepy Hollow, New York", lat: 41.0862, lon: -73.8582,
      story: "Washington Irving set the Headless Horseman loose here in 1820 — one of America's first ghost stories, drawn from local Dutch legends. The village of North Tarrytown officially renamed itself Sleepy Hollow in 1996, and Irving rests in the cemetery he made famous." },
    { name: "Wright Cycle Company", label: "the Wright brothers' bicycle shop, Dayton, Ohio", lat: 39.7589, lon: -84.1916,
      story: "Kitty Hawk had the wind, but the airplane was invented here — in a bicycle shop where Wilbur and Orville built their own wind tunnel and worked out lift tables the textbooks had wrong. Their hometown paper initially refused to believe men could fly." },
    { name: "Greensboro Woolworth", label: "the Greensboro lunch counter, North Carolina", lat: 36.0726, lon: -79.7920,
      story: "On February 1, 1960, four Black college freshmen sat down at a whites-only Woolworth counter and politely refused to leave. Within two months, sit-ins spread to 55 cities. The counter is now the centerpiece of the civil rights museum in the same building." },
    { name: "16th Street Baptist", label: "16th Street Baptist Church, Birmingham, Alabama", lat: 33.5166, lon: -86.8147,
      story: "The 1963 bombing that killed four girls at Sunday school shocked the conscience of the nation and helped drive passage of the Civil Rights Act. The church still holds services, across from a park where statues trace the movement's Birmingham story." },
    { name: "Lockport", label: "the Erie Canal locks at Lockport, New York", lat: 43.1706, lon: -78.6903,
      story: "The Erie Canal's famous 'Flight of Five' locks climbed the Niagara Escarpment, the engineering crux of the 1825 canal that cut freight costs 95% and made New York the Empire State. Critics had called the whole project 'Clinton's Big Ditch' — briefly." },
    { name: "Greenfield Village", label: "Greenfield Village, Dearborn, Michigan", lat: 42.3034, lon: -83.2340,
      story: "Henry Ford collected American history the way others collect stamps: he moved the actual Wright brothers' shop and Edison's actual Menlo Park lab here, brick by brick. When Edison visited, he pronounced the reconstruction 99% perfect — dinged only because it was too clean." },
    { name: "Hearst Castle", label: "Hearst Castle, San Simeon, California", lat: 35.6852, lon: -121.1681,
      story: "William Randolph Hearst told architect Julia Morgan he was 'tired of camping' — 28 years later she'd built him a 165-room hilltop palace with Roman pools and imported ceilings. The zebras grazing coastal Highway 1 today descend from his private zoo." },
    { name: "San Juan Capistrano", label: "Mission San Juan Capistrano, California", lat: 33.5017, lon: -117.6625,
      story: "The 'Jewel of the Missions,' founded 1776, famous for the cliff swallows that return from Argentina each spring around March 19 — celebrated with bells and a festival since the 1930s. When renovations displaced the birds, the mission wooed them back with recorded courtship songs." },
    { name: "Delano", label: "Delano, California — cradle of the farmworkers' movement", lat: 35.7688, lon: -119.2471,
      story: "The 1965 grape strike began here when Filipino farmworkers walked out and Cesar Chavez's union joined them — five years of strikes, marches, and a national boycott later, the growers signed. 'Sí se puede' entered the American vocabulary from these vineyards." },
    { name: "Scopes Trial Courthouse", label: "the Scopes 'Monkey Trial' courthouse, Dayton, Tennessee", lat: 35.4942, lon: -85.0124,
      story: "The 1925 trial of a teacher for teaching evolution became America's first true media circus — broadcast live on radio, argued by celebrity lawyers Clarence Darrow and William Jennings Bryan. Town boosters had engineered the whole case to put Dayton on the map. It worked." },
    { name: "New Bedford", label: "New Bedford, Massachusetts — the Whaling City", lat: 41.6362, lon: -70.9342,
      story: "In the 1850s this was the richest city per capita on Earth, lit by the whale oil its 300-ship fleet hauled home. Herman Melville shipped out from here and set 'Moby-Dick's' opening chapters in its streets; the Seamen's Bethel with its bow-shaped pulpit still stands." },
    { name: "West Point", label: "West Point — the U.S. Military Academy, New York", lat: 41.3915, lon: -73.9560,
      story: "Washington called this Hudson River bend the most important post in America and stretched a great iron chain across the water to stop British ships. The academy (1802) graduated Grant, Lee, Eisenhower, and Patton — many of them classmates who later faced each other." },
    { name: "Annapolis", label: "the U.S. Naval Academy, Annapolis, Maryland", lat: 38.9820, lon: -76.4844,
      story: "The Navy's officer factory since 1845, in a colonial capital that briefly served as capital of the United States. John Paul Jones rests in a crypt beneath the chapel, and plebes still climb a lard-greased monument each spring — a tradition the academy times and tolerates." },
    { name: "Fort Ticonderoga", label: "Fort Ticonderoga, New York", lat: 43.8414, lon: -73.3873,
      story: "In May 1775, Ethan Allen and Benedict Arnold took this fort without a shot; that winter, Henry Knox dragged its 60 tons of cannon 300 miles through snow to Boston — and the British woke to find artillery on the heights above their fleet. They left." },
    { name: "Cumberland Gap", label: "the Cumberland Gap, where Kentucky, Virginia, and Tennessee meet", lat: 36.6037, lon: -83.6746,
      story: "The notch in the Appalachian wall where Daniel Boone blazed the Wilderness Road in 1775 — some 300,000 settlers walked through it into Kentucky within a generation. Frederick Jackson Turner called it the frontier's front door." },
    { name: "Johnstown", label: "Johnstown, Pennsylvania", lat: 40.3267, lon: -78.9220,
      story: "On May 31, 1889, a neglected dam at a millionaires' fishing club collapsed and sent a 40-foot wall of water through town, killing more than 2,200 people. The disaster built the modern American Red Cross — Clara Barton stayed five months — and a national grudge against the club." },
    { name: "Three Mile Island", label: "Three Mile Island, Pennsylvania", lat: 40.1537, lon: -76.7250,
      story: "The 1979 partial meltdown was America's worst commercial nuclear accident — a stuck valve and confused control room, twelve days after the movie 'The China Syndrome' opened. Radiation releases proved minimal, but no new U.S. nuclear plant was ordered for over 30 years." },
    { name: "Harriet Tubman's Auburn", label: "Harriet Tubman's home, Auburn, New York", lat: 42.9317, lon: -76.5661,
      story: "After some 13 rescue missions south, the Underground Railroad's most famous conductor settled here, on land sold to her by an abolitionist senator. She ran a home for the aged, campaigned for women's suffrage, and was buried with military honors in 1913." },
    { name: "Huntsville", label: "the U.S. Space & Rocket Center, Huntsville, Alabama", lat: 34.7111, lon: -86.6531,
      story: "'Rocket City,' where Wernher von Braun's team built the Saturn V that carried men to the Moon — a full one lies on display, all 363 feet of it. The town's growth was so sudden that watercress farms became rocket test stands within a decade." },
    { name: "Tuskegee", label: "Tuskegee, Alabama", lat: 32.4299, lon: -85.7077,
      story: "Booker T. Washington built a university here starting in a one-room shanty; George Washington Carver revolutionized Southern farming from its labs. And from Moton Field, the Tuskegee Airmen — America's first Black military pilots — flew into WWII and history." },
    { name: "Monroe School", label: "the Brown v. Board historic site, Topeka, Kansas", lat: 39.0473, lon: -95.6752,
      story: "Third-grader Linda Brown's long trek past a whites-only school led to the 1954 Supreme Court ruling that 'separate educational facilities are inherently unequal.' Her old school, Monroe Elementary, now teaches the case that ended legal segregation." },
    { name: "New Echota", label: "New Echota — the Cherokee capital, Georgia", lat: 34.5384, lon: -84.9086,
      story: "Capital of the Cherokee Nation, with its own constitution, supreme court, and bilingual newspaper printed in Sequoyah's syllabary. The treaty signed here in 1835 — by a faction without authority — led to the Trail of Tears three years later." },
    { name: "Serpent Mound", label: "the Great Serpent Mound, Ohio", lat: 39.0254, lon: -83.4304,
      story: "A quarter-mile earthen snake uncoiling along a ridge, its head aligned to the summer solstice sunset — the largest serpent effigy on Earth. Ancient builders raised it atop the eroded scar of a meteor impact, a coincidence scientists needed until the 20th century to detect." },
    { name: "Montezuma Castle", label: "Montezuma Castle, Arizona", lat: 34.6116, lon: -111.8350,
      story: "A five-story Sinagua cliff dwelling tucked into a limestone alcove 90 feet up, misnamed by settlers who assumed Aztecs built it (Montezuma was born a century after it was abandoned). It became one of America's first national monuments in 1906." },
    { name: "Poverty Point", label: "Poverty Point, Louisiana", lat: 32.6367, lon: -91.4073,
      story: "Thirty-four centuries ago — before the Maya cities — people here built concentric earthen ridges and mounds moving 750,000 cubic meters of dirt basket by basket, at a place with no stone and no agriculture. It's now a UNESCO World Heritage site, still holding its mysteries." },
    { name: "Abilene", label: "Abilene, Kansas — end of the Chisholm Trail", lat: 38.9172, lon: -97.2137,
      story: "The original cow town: three million longhorns arrived up the Chisholm Trail in five years, and 'Wild Bill' Hickok kept the peace with mixed results. A local boy named Dwight Eisenhower grew up to command D-Day; he's buried here beside his presidential library." }
  ],

  // ───────── TIER 4 — Long Irons (you know the story, but where IS it?) ─────────
  [
    {
      name: "Promontory Summit", label: "Promontory Summit, Utah — where the Golden Spike was driven",
      lat: 41.6178, lon: -112.5497,
      story: "On May 10, 1869, the Union Pacific and Central Pacific rails met here, and a golden spike completed the first transcontinental railroad. A cross-country trip that took months by wagon suddenly took about a week. The telegraphed message announcing it: one word — 'DONE.'"
    },
    {
      name: "Deadwood", label: "Deadwood, South Dakota",
      lat: 44.3767, lon: -103.7296,
      story: "In this gold rush boomtown in 1876, Wild Bill Hickok was shot from behind while holding a poker hand of black aces and black eights — known forever after as the 'dead man's hand.' For once, a bad hand you can't blame on the dealer."
    },
    {
      name: "Harpers Ferry", label: "Harpers Ferry, West Virginia",
      lat: 39.3254, lon: -77.7297,
      story: "In October 1859, abolitionist John Brown seized the federal armory here hoping to spark a slave uprising. The raid failed in 36 hours — the officer who captured him was Robert E. Lee — but it electrified the nation and pushed it toward civil war."
    },
    {
      name: "Edmund Pettus Bridge", label: "the Edmund Pettus Bridge, Selma, Alabama",
      lat: 32.4052, lon: -87.0189,
      story: "On March 7, 1965 — 'Bloody Sunday' — some 600 voting-rights marchers, including 25-year-old John Lewis, were beaten by state troopers on this bridge. Televised images shocked the country, and the Voting Rights Act was signed five months later."
    },
    {
      name: "Mesa Verde", label: "the Mesa Verde cliff dwellings, Colorado",
      lat: 37.1841, lon: -108.4880,
      story: "Ancestral Puebloans built elaborate stone villages into these canyon walls, including the 150-room Cliff Palace, then migrated away around 1300 after decades of drought. Two cowboys chasing stray cattle through a snowstorm stumbled onto the ruins in 1888."
    },
    {
      name: "Roswell", label: "Roswell, New Mexico",
      lat: 33.3943, lon: -104.5230,
      story: "In July 1947, the Army announced it had recovered a 'flying disc' near Roswell — then retracted it a day later, saying weather balloon. Decades on, the government said it was actually a balloon from Project Mogul, a secret program listening for Soviet nuclear tests. The gift shops remain unconvinced."
    },
    {
      name: "Cahokia Mounds", label: "Cahokia Mounds, Illinois",
      lat: 38.6551, lon: -90.0620,
      story: "Around the year 1100, Cahokia was a Native American metropolis of perhaps 15,000–20,000 people — larger than London at the time. Its centerpiece, Monks Mound, is a 100-foot earthen pyramid built basket-load by basket-load, entirely by hand."
    },
    {
      name: "Seneca Falls", label: "Seneca Falls, New York",
      lat: 42.9106, lon: -76.7966,
      story: "In July 1848, the first women's rights convention met here and issued the Declaration of Sentiments: 'all men and women are created equal.' Of the roughly 100 signers, only one — 19-year-old Charlotte Woodward — lived to see women win the vote in 1920."
    },
    {
      name: "Trinity Site", label: "the Trinity Site, New Mexico — where the first atomic bomb was tested",
      lat: 33.6773, lon: -106.4754,
      story: "At 5:29 a.m. on July 16, 1945, the first nuclear device detonated here, fusing the desert sand into a green glass now called trinitite. Oppenheimer said the blast brought a line of Hindu scripture to mind; the site opens to visitors only a couple of days a year."
    },
    {
      name: "Marfa", label: "Marfa, Texas",
      lat: 30.3095, lon: -104.0203,
      story: "A tiny ranching town that became a world art capital when minimalist Donald Judd moved in during the 1970s and filled an old Army fort with permanent installations. Its other claim to fame: the unexplained 'Marfa Lights,' bobbing on the horizon since at least the 1880s."
    },
    {
      name: "Angel Island", label: "Angel Island, San Francisco Bay",
      lat: 37.8636, lon: -122.4326,
      story: "The 'Ellis Island of the West' processed roughly a million immigrants between 1910 and 1940 — but for many Chinese arrivals it meant weeks or months of detention. Poems they carved into the barracks walls are still there, preserved word for word."
    },
    {
      name: "Nicodemus", label: "Nicodemus, Kansas",
      lat: 39.3903, lon: -99.6179,
      story: "Founded in 1877 by formerly enslaved people leaving Reconstruction-era Kentucky, Nicodemus is the oldest surviving Black homesteader town west of the Mississippi. Descendants of the founders still gather every summer for Homecoming, as they have since 1878."
    },
    {
      name: "Leadville", label: "Leadville, Colorado",
      lat: 39.2508, lon: -106.2925,
      story: "At 10,152 feet, Leadville is the highest incorporated city in America — a silver boomtown where Horace Tabor struck it rich and the 'Unsinkable' Molly Brown got her start before surviving the Titanic. The air is so thin its annual 100-mile trail race is nicknamed 'the Race Across the Sky.'"
    },
    {
      name: "Spindletop", label: "Spindletop, Beaumont, Texas — where the oil age began",
      lat: 30.0405, lon: -94.0724,
      story: "On January 10, 1901, the Lucas Gusher blew in here, spraying 100,000 barrels a day for nine days and instantly tripling world oil production expectations. Companies born in the frenzy became Texaco and Gulf — the American oil age starts at this spot."
    },
    {
      name: "Oak Ridge", label: "Oak Ridge, Tennessee — the Secret City",
      lat: 36.0104, lon: -84.2696,
      story: "Built from scratch in 1942 and left off every map, Oak Ridge housed 75,000 people who officially didn't exist, enriching uranium for the Manhattan Project. At its peak the secret city used more electricity than New York City — and most workers had no idea what they were making."
    },
    {
      name: "Mount Washington", label: "Mount Washington, New Hampshire",
      lat: 44.2706, lon: -71.3033,
      story: "Self-declared 'Home of the World's Worst Weather' — and it has receipts: in 1934 its summit observatory clocked a 231 mph wind gust, a world record that stood for over 60 years. Hurricane-force winds blow up here more than 100 days a year."
    },
    {
      name: "Wounded Knee", label: "Wounded Knee, South Dakota",
      lat: 43.1405, lon: -102.3636,
      story: "On December 29, 1890, the U.S. 7th Cavalry killed more than 250 Lakota men, women, and children here — the tragedy that closed the era of the Indian Wars. In 1973, American Indian Movement activists occupied the site for 71 days, forcing the country to look again."
    },
    {
      name: "Pony Express Stables", label: "the Pony Express headquarters, St. Joseph, Missouri",
      lat: 39.7580, lon: -94.8467,
      story: "The first rider galloped west from here on April 3, 1860, launching a relay that put mail in Sacramento in ten days. The Pony Express lasted just 18 months before the telegraph killed it — and St. Joseph collected a second footnote in 1882, when Jesse James was shot a few blocks away."
    },
    {
      name: "Chimney Rock", label: "Chimney Rock, Nebraska",
      lat: 41.7038, lon: -103.3480,
      story: "No landmark appears in more Oregon Trail diaries than this 300-foot spire — pioneers could see it for days before reaching it and days after passing it. For families walking 2,000 miles at ox speed, it was proof the map was working."
    },
    {
      name: "Virginia City", label: "Virginia City, Nevada — home of the Comstock Lode",
      lat: 39.3096, lon: -119.6499,
      story: "The 1859 Comstock Lode was America's first great silver strike, and its wealth helped bankroll the Union during the Civil War. Among the young men who came to strike it rich was a failed miner who took a newspaper job in town — and first signed his work 'Mark Twain' here."
    },
    {
      name: "Muscle Shoals", label: "Muscle Shoals, Alabama",
      lat: 34.7448, lon: -87.6675,
      story: "A tiny Tennessee River town with an outsized sound: Aretha Franklin, Wilson Pickett, and the Rolling Stones all recorded here, backed by a house band of local session players called the Swampers — who many artists were stunned to discover were white guys from Alabama."
    },
    {
      name: "Field of Dreams", label: "the Field of Dreams, Dyersville, Iowa",
      lat: 42.4977, lon: -91.0637,
      story: "The Lansing family farm where the 1989 movie was filmed kept its corn-ringed diamond, and people really did come. In 2021 Major League Baseball built a stadium in the corn next door — and the White Sox won the first game on a walk-off homer into the stalks."
    },
    {
      name: "Hershey", label: "Hershey, Pennsylvania",
      lat: 40.2859, lon: -76.6502,
      story: "Milton Hershey failed at candy twice before building the world's biggest chocolate factory — and a whole town around it, with streetlights shaped like Kisses. Having no heirs, he quietly gave nearly everything to a school for orphans, whose trust still controls the company."
    },
    {
      name: "Los Alamos", label: "Los Alamos, New Mexico — the secret city on the mesa",
      lat: 35.8800, lon: -106.3031,
      story: "The Manhattan Project hid its main laboratory at a remote boys' school on this mesa. The town officially didn't exist: everyone's mail — and every baby's birth certificate — listed only 'P.O. Box 1663, Santa Fe, New Mexico.'"
    },
    {
      name: "Galveston", label: "Galveston, Texas",
      lat: 29.3013, lon: -94.7977,
      story: "The 1900 hurricane that drowned this island city killed at least 6,000 people — still America's deadliest natural disaster. Galveston's answer was audacious: build a three-mile seawall and physically raise the entire city, jacking up 2,000 buildings on hand-turned screws."
    },
    {
      name: "Little Rock Central", label: "Little Rock Central High School, Arkansas",
      lat: 34.7370, lon: -92.2986,
      story: "In 1957, nine Black students integrated this school under escort from the 101st Airborne, sent by President Eisenhower after the governor used the National Guard to block the door. The Little Rock Nine walked through history — and Central is still a working high school today."
    },
    {
      name: "Grand Coulee Dam", label: "the Grand Coulee Dam, Washington",
      lat: 47.9563, lon: -118.9819,
      story: "The largest hydropower producer in the United States, with more concrete in it than any structure in the country. In 1941 the government hired Woody Guthrie to write songs promoting it; he delivered 26 in a single month, including 'Roll On, Columbia.'"
    },
    {
      name: "Sturgis", label: "Sturgis, South Dakota",
      lat: 44.4098, lon: -103.5091,
      story: "A town of about 7,000 that hosts half a million motorcyclists every August, a rally that began in 1938 with nine riders and a single race. During rally week, Sturgis briefly becomes one of the larger cities in South Dakota."
    },
    {
      name: "Winchester Mystery House", label: "the Winchester Mystery House, San Jose, California",
      lat: 37.3184, lon: -121.9511,
      story: "Rifle heiress Sarah Winchester kept carpenters building around the clock for 38 years — stairs into ceilings, doors onto walls, a séance room. Legend says she believed constant construction appeased the spirits of those killed by Winchester rifles; the 1906 earthquake still knocked the top three floors off."
    },
    {
      name: "Dodge City", label: "Dodge City, Kansas",
      lat: 37.7528, lon: -100.0171,
      story: "The 'wickedest little city in America' ran on buffalo hides, Texas cattle, and saloons, policed (loosely) by Wyatt Earp and Bat Masterson. Its rowdy reputation gave English a permanent idiom: when trouble brews, you get the heck out of Dodge."
    },
    {
      name: "Manzanar", label: "Manzanar, California",
      lat: 36.7285, lon: -118.1541,
      story: "In this windswept valley below the Sierra, the U.S. incarcerated 10,000 Japanese Americans — most of them citizens — behind barbed wire from 1942 to 1945. Ansel Adams photographed daily life here, and the restored camp now stands as a National Historic Site so the story is not forgotten."
    },
    {
      name: "Bonneville Salt Flats", label: "the Bonneville Salt Flats, Utah",
      lat: 40.7660, lon: -113.8905,
      story: "A dry lakebed so flat you can see the curvature of the Earth, where land-speed racers have chased records since 1914 — including runs over 600 mph. Speed Week still packs the salt every August, though racers fret the crust is thinning year by year."
    },
    {
      name: "Independence", label: "Independence, Missouri",
      lat: 39.0911, lon: -94.4155,
      story: "The jumping-off point of the Oregon, California, AND Santa Fe trails — for thousands of families, the last sidewalk in America before 2,000 miles of prairie. A century later it was Harry Truman's hometown, where the ex-president took brisk morning walks that reporters could barely keep up with."
    },
    {
      name: "Green Bank", label: "Green Bank, West Virginia — the quietest town in America",
      lat: 38.4331, lon: -79.8397,
      story: "Home to the world's largest fully steerable radio telescope, Green Bank sits inside the National Radio Quiet Zone: no cell service, no Wi-Fi, strict limits on anything that transmits. A truck patrols for rogue signals — offenders have included faulty electric blankets and one very guilty microwave."
    },
    {
      name: "Natchez", label: "Natchez, Mississippi",
      lat: 31.5604, lon: -91.4032,
      story: "Before the Civil War, cotton money gave Natchez more millionaires per capita than any city in America — wealth built on slavery's back, housed in mansions that survived because the town surrendered without a fight. It's also mile zero of the Natchez Trace, the ancient 440-mile path to Nashville."
    },
    {
      name: "Butte", label: "Butte, Montana",
      lat: 46.0038, lon: -112.5348,
      story: "'The Richest Hill on Earth' produced copper that electrified America, and a mining pit so vast it's now a toxic lake with its own tourist viewing stand. Butte's other export was daredevil Evel Knievel, a hometown kid who named himself after a cellmate's jail nickname."
    },
    { name: "Fort Laramie", label: "Fort Laramie, Wyoming", lat: 42.2032, lon: -104.5580,
      story: "The great crossroads of the overland trails — fur post, Army fort, Pony Express stop, and the place emigrants mailed their last letters before the mountains. Two major treaties with the Plains nations were signed (and broken) here." },
    { name: "Atchison", label: "Amelia Earhart's Atchison, Kansas", lat: 39.5631, lon: -95.1216,
      story: "Earhart was born in her grandparents' house above the Missouri River in 1897 and grew up sledding standing up, 'like a boy.' Her hometown now hosts a 19-city festival each July and one of aviation's odder tributes: a one-acre earthwork portrait of her face." },
    { name: "Little Falls", label: "Charles Lindbergh's boyhood home, Little Falls, Minnesota", lat: 45.9763, lon: -94.3625,
      story: "Lindbergh grew up on this Mississippi riverbank fixing engines and driving the family car at 11 — dreaming, he wrote, while lying in the grass watching clouds. In 1927 the shy Minnesota kid flew the Atlantic alone and became the most famous person alive." },
    { name: "Hannibal", label: "Mark Twain's Hannibal, Missouri", lat: 39.7084, lon: -91.3585,
      story: "Sam Clemens' boyhood town, transposed almost house-for-house into Tom Sawyer's St. Petersburg — the whitewashed fence, the cave, the island. He left at 17 to set type and pilot steamboats, then made this little river town immortal from memory." },
    { name: "De Smet", label: "Laura Ingalls Wilder's De Smet, South Dakota", lat: 44.3875, lon: -97.5504,
      story: "The 'Little Town on the Prairie' itself — five of Wilder's books happen here, including the Hard Winter of 1880-81, when trains couldn't reach town for months and families twisted hay into sticks to burn. The surveyors' house and Pa's cottonwoods still stand." },
    { name: "Rowan Oak", label: "William Faulkner's Rowan Oak, Oxford, Mississippi", lat: 34.3665, lon: -89.5192,
      story: "Faulkner bought this antebellum house in 1930 and wrote most of his Nobel-winning novels in it — including outlining 'A Fable' in graphite and red pencil directly on his office walls, where you can still read it." },
    { name: "Salinas", label: "John Steinbeck's Salinas, California", lat: 36.6777, lon: -121.6555,
      story: "The lettuce-rich 'Salad Bowl of the World' that Steinbeck mined for 'East of Eden' and 'The Grapes of Wrath' — books so raw that his hometown library once burned them. Salinas got over it: the National Steinbeck Center now anchors Main Street." },
    { name: "Stockbridge", label: "Norman Rockwell's Stockbridge, Massachusetts", lat: 42.2876, lon: -73.3207,
      story: "Rockwell spent his last 25 years here and painted the town's Main Street at Christmas — an image America now uses as shorthand for 'hometown.' Stockbridge recreates the painting each December, cars and all. Arlo Guthrie's 'Alice's Restaurant' happened here too." },
    { name: "Waco", label: "Waco, Texas — birthplace of Dr Pepper", lat: 31.5493, lon: -97.1467,
      story: "A Waco drugstore invented Dr Pepper in 1885 — a year before Coca-Cola — and locals ordered it as a 'Waco.' The town also built one of the world's longest suspension bridges in 1870; cattle on the Chisholm Trail paid tolls to cross it." },
    { name: "Battle Creek", label: "Battle Creek, Michigan — Cereal City", lat: 42.3212, lon: -85.1797,
      story: "At his eccentric sanitarium, Dr. John Harvey Kellogg accidentally invented flaked cereal; his brother W.K. added sugar and built an empire, while patient C.W. Post copied the idea down the street. At one point 80 cereal companies operated in this one town." },
    { name: "SPAM Museum", label: "the SPAM Museum, Austin, Minnesota", lat: 43.6666, lon: -92.9746,
      story: "Hormel's 'Spamtown USA' has produced over nine billion cans since 1937. SPAM fed Allied troops on every front — Khrushchev credited it with keeping the Red Army alive — and the museum cheerfully answers everything except what the name officially means." },
    { name: "Bardstown", label: "Bardstown, Kentucky — the Bourbon Capital", lat: 37.8092, lon: -85.4669,
      story: "A 1780 stagecoach town ringed by more aging bourbon barrels than Kentucky has people. By law, bourbon needs new charred oak and no additives; by custom, the 'angel's share' evaporates from every barrel — Bardstown's air is measurably sweeter for it." },
    { name: "Avery Island", label: "Avery Island, Louisiana — home of Tabasco", lat: 29.9010, lon: -91.9057,
      story: "A salt dome island where the McIlhenny family has made Tabasco since 1868 — peppers picked against a company-issued rouge stick, mash aged three years in whiskey barrels under Avery Island salt. The family also built one of America's first private bird sanctuaries, saving the snowy egret." },
    { name: "Ben & Jerry's", label: "the Ben & Jerry's factory, Waterbury, Vermont", lat: 44.3530, lon: -72.7420,
      story: "Two guys who met in seventh-grade gym class took a $5 ice cream correspondence course and opened in a renovated gas station in 1978. The factory tour ends at the Flavor Graveyard, where discontinued flavors get real granite headstones and rhyming epitaphs." },
    { name: "Crayola", label: "the Crayola factory town — Easton, Pennsylvania", lat: 40.6884, lon: -75.2207,
      story: "Crayola has made crayons here since 1903, when a box of eight cost a nickel — the name blends 'craie' (chalk) and 'oleaginous.' The factory turns out 12 million crayons a day, and the retired color 'Dandelion' received actual farewell press coverage." },
    { name: "Corning", label: "Corning, New York — the Glass City", lat: 42.1428, lon: -77.0547,
      story: "The company town that made Edison's first light bulbs, the Pyrex in your kitchen, the mirror blank for the Hale telescope, and the Gorilla Glass on your phone. Its Museum of Glass is the world's largest — and yes, you can blow your own souvenir." },
    { name: "Akron", label: "Akron, Ohio — the Rubber City", lat: 41.0814, lon: -81.5190,
      story: "Goodyear, Firestone, and Goodrich all headquartered here, putting Akron tires on nearly every car America made — and its blimps over every stadium. When the factories left, the city pivoted to polymers; the smell of rubber, old-timers say, was the smell of money." },
    { name: "Rochester", label: "Rochester, New York — Kodak's company town", lat: 43.1566, lon: -77.6088,
      story: "George Eastman put photography in everyone's pocket ('You press the button, we do the rest') and Rochester made the film for a century of memories. Eastman gave away his fortune with style — he also bankrolled dental clinics worldwide and founded a top music school." },
    { name: "Matewan", label: "Matewan, West Virginia", lat: 37.6215, lon: -82.1660,
      story: "The 1920 shootout here between union miners and coal-company detectives lit the fuse of the Mine Wars, which peaked at Blair Mountain — the largest armed uprising in America since the Civil War, complete with hired biplanes dropping bombs on miners." },
    { name: "Cripple Creek", label: "Cripple Creek, Colorado", lat: 38.7466, lon: -105.1783,
      story: "A cow pasture that turned out to sit on Colorado's biggest gold field — 500 mines at its peak, producing more wealth than the California and Klondike rushes combined. Boxing legend Jack Dempsey mucked ore here between fights." },
    { name: "Lincoln", label: "Lincoln, New Mexico — Billy the Kid's town", lat: 33.4923, lon: -105.3866,
      story: "The Lincoln County War made this street famous, and Billy the Kid's 1881 escape from its courthouse — killing two deputies while handcuffed — made it legend. The whole one-street town is preserved; the bullet hole at the stair landing may or may not be his." },
    { name: "Northfield", label: "Northfield, Minnesota — where the James gang met its match", lat: 44.4583, lon: -93.1616,
      story: "In 1876 the Jesse James–Younger gang tried to rob Northfield's bank, and the townsfolk — hardware-store rifles and all — shot the raid to pieces in seven minutes. The town still celebrates 'Defeat of Jesse James Days' every September." },
    { name: "Coffeyville", label: "Coffeyville, Kansas — the Dalton raid", lat: 37.0373, lon: -95.6164,
      story: "In 1892 the Dalton gang tried to rob two banks at once in their own hometown — wearing fake beards that fooled no one. Citizens armed themselves from the hardware store; four of five outlaws died in Death Alley, and daylight bank raiding lost its glamour." },
    { name: "Cody", label: "Cody, Wyoming — Buffalo Bill's town", lat: 44.5263, lon: -109.0565,
      story: "Founded by William F. Cody, the scout turned world's first global celebrity — his Wild West show performed for Queen Victoria and effectively invented how the world pictures cowboys. His namesake town stages a rodeo every single summer night." },
    { name: "Pendleton", label: "Pendleton, Oregon", lat: 45.6721, lon: -118.7886,
      story: "Home of the Pendleton Round-Up since 1910 — one of rodeo's grandest weeks, run jointly with the Confederated Umatilla tribes, whose teepee encampment is central to it. Beneath downtown lie tunnels once housing Chinese workers barred from the streets after dark." },
    { name: "Fort Worth Stockyards", label: "the Fort Worth Stockyards, Texas", lat: 32.7893, lon: -97.3463,
      story: "'Where the West begins' — millions of longhorns moved through these pens when Fort Worth was 'Cowtown.' It keeps the world's only twice-daily cattle drive, and its Cowtown Coliseum hosted the first indoor rodeo in history." },
    { name: "King Ranch", label: "King Ranch, Texas", lat: 27.5259, lon: -97.8834,
      story: "825,000 acres — larger than Rhode Island — founded by a steamboat captain in 1853. It bred the first American cattle breed (the Santa Gertrudis), a Triple Crown winner (Assault), and its running-W brand ended up on a Ford truck package." },
    { name: "Lily Dale", label: "Lily Dale, New York — the town of mediums", lat: 42.3517, lon: -79.3245,
      story: "A gated Victorian hamlet founded in 1879 as a Spiritualist community — registered mediums live year-round and 20,000 visitors arrive each summer for readings. Mae West and Harry Houdini both came; Houdini, professionally unimpressed, kept debunking." },
    { name: "House on the Rock", label: "the House on the Rock, Wisconsin", lat: 43.0975, lon: -90.1346,
      story: "Alex Jordan built a house on a 60-foot rock spire, then kept going for decades: the world's largest indoor carousel (269 animals, zero horses), a 200-foot sea creature, and the 'Infinity Room' cantilevered 218 feet into thin air with 3,000 windows." },
    { name: "Corn Palace", label: "the Corn Palace, Mitchell, South Dakota", lat: 43.7147, lon: -98.0298,
      story: "The world's only Corn Palace: a Moorish-domed arena redecorated every year since 1892 with murals made entirely of corn — about 325,000 ears, applied cob by cob. Locals call it the world's largest bird feeder, and they're not wrong." },
    { name: "Wall Drug", label: "Wall Drug, South Dakota", lat: 43.9930, lon: -102.2412,
      story: "A dying Depression drugstore that offered free ice water to hot travelers in 1936 — and became a 76,000-square-foot roadside empire drawing two million visitors a year, advertised by hand-painted signs across hundreds of miles and, unofficially, Antarctica." },
    { name: "Carhenge", label: "Carhenge, Alliance, Nebraska", lat: 42.1420, lon: -102.8580,
      story: "Stonehenge, but 39 gray-painted American cars planted trunk-down in a Nebraska wheat field — built by a family reunion in 1987 as a memorial to the artist's father. Astronomically aligned, automotively sacred, and free to visit at any solstice." },
    { name: "Biosphere 2", label: "Biosphere 2, Oracle, Arizona", lat: 32.5788, lon: -110.8508,
      story: "In 1991, eight people sealed themselves inside this three-acre glass world — rainforest, ocean, and farm included — for two years. Oxygen dwindled, hunger reigned, and the crew split into factions, teaching science plenty. It's now a University of Arizona research lab." },
    { name: "Very Large Array", label: "the Very Large Array, Plains of San Agustin, New Mexico", lat: 34.0784, lon: -107.6184,
      story: "Twenty-seven radio dishes, each 82 feet across, ride railroad tracks across a high desert plain, combining into a single telescope up to 22 miles wide. It found ice on Mercury, starred in 'Contact,' and asks visitors to put phones in airplane mode — it can hear them." },
    { name: "The Greenbrier", label: "the Greenbrier bunker, White Sulphur Springs, West Virginia", lat: 37.7857, lon: -80.3072,
      story: "Under this grand resort, the government secretly built a Cold War bunker to house the entire U.S. Congress — hidden behind a 25-ton blast door disguised as a conference wing. It stayed secret for 30 years until a 1992 newspaper story ended the arrangement overnight." },
    { name: "Cheyenne Mountain", label: "Cheyenne Mountain — NORAD, Colorado", lat: 38.7444, lon: -104.8461,
      story: "A city inside a granite mountain: 15 buildings on giant springs behind 25-ton blast doors, built to watch the sky through Armageddon. Its softer legacy runs every December 24, when NORAD tracks Santa — a tradition started by a 1955 misprinted phone number." }
  ],

  // ───────── TIER 5 — The Island Greens (remote, obscure, brutal) ─────────
  [
    {
      name: "Utqiaġvik", label: "Utqiaġvik (formerly Barrow), Alaska — the northernmost U.S. city",
      lat: 71.2906, lon: -156.7886,
      story: "At the top of Alaska, Utqiaġvik watches the sun set in mid-November and not rise again for about 65 days. The Iñupiat have thrived here for more than a millennium, hunting bowhead whales from open boats in some of the harshest conditions on Earth."
    },
    {
      name: "Attu Island", label: "Attu Island, at the far end of Alaska's Aleutians",
      lat: 52.8933, lon: 173.1650,
      story: "So far west it's practically tomorrow, Attu was the site of the only World War II land battle fought on incorporated U.S. soil. In May 1943, U.S. forces retook the island from Japan in 19 days of brutal fog-bound fighting. Today its main residents are seabirds."
    },
    {
      name: "Denali", label: "Denali, Alaska — North America's highest peak",
      lat: 63.1148, lon: -151.1926,
      story: "Denali rises 20,310 feet — and measured base-to-summit, it's an even bigger wall of rock than Everest. The name means 'the tall one' in Koyukon Athabascan, and the mountain generates weather so fierce that climbers have recorded wind chills below −100°F."
    },
    {
      name: "Dry Tortugas", label: "Fort Jefferson, Dry Tortugas — 70 miles past Key West",
      lat: 24.6285, lon: -82.8732,
      story: "Way out in the Gulf, Fort Jefferson is the largest brick structure in the Americas — over 16 million bricks, never finished, never fully armed. Its most famous prisoner was Dr. Samuel Mudd, jailed for setting John Wilkes Booth's broken leg after Lincoln's assassination."
    },
    {
      name: "Chaco Canyon", label: "Chaco Canyon, New Mexico",
      lat: 36.0530, lon: -107.9559,
      story: "Between about 850 and 1250, Chaco was the ceremonial heart of the Ancestral Puebloan world, with 'great houses' up to five stories tall and buildings aligned to the sun and moon with astonishing precision. Some of its arrow-straight roads run for miles toward nothing we can see — and no one is sure why."
    },
    {
      name: "Centralia", label: "Centralia, Pennsylvania — the town on fire since 1962",
      lat: 40.8034, lon: -76.3405,
      story: "A trash fire lit in 1962 ignited the coal seam beneath Centralia, and it's been burning ever since — with enough fuel, by some estimates, for another 250 years. The town was bought out and bulldozed, its ZIP code revoked. A handful of residents were allowed to stay for life."
    },
    {
      name: "Area 51", label: "Area 51, Nevada",
      lat: 37.2431, lon: -115.7930,
      story: "The CIA chose this dry lakebed in 1955 to secretly test the U-2 spy plane — pilots' strange high-altitude sightings by airliner crews helped fuel early UFO reports. The government didn't officially acknowledge Area 51 even existed until 2013."
    },
    {
      name: "Bodie", label: "the ghost town of Bodie, California",
      lat: 38.2121, lon: -119.0120,
      story: "A gold-rush town of 10,000 with 65 saloons in 1880, Bodie emptied out and froze in time. California preserves it in 'arrested decay' — dusty interiors untouched, goods still on shelves. Rangers keep a file of letters from visitors returning stolen souvenirs to lift the 'Bodie curse.'"
    },
    {
      name: "Adak", label: "Adak, Alaska — far out the Aleutian chain",
      lat: 51.8800, lon: -176.6581,
      story: "The westernmost city in the United States, nicknamed the 'Birthplace of the Winds.' A WWII base that once housed 6,000 troops (Dashiell Hammett among them), Adak is now home to a few dozen hardy souls, a lot of bald eagles, and weather that cancels more flights than it allows."
    },
    {
      name: "Supai", label: "Supai, Arizona — the village at the bottom of the Grand Canyon",
      lat: 36.2454, lon: -112.6893,
      story: "Home of the Havasupai — 'people of the blue-green waters' — Supai sits eight miles below the canyon rim, reachable only by foot, helicopter, or hoof. It's the last place in America where the U.S. Mail still arrives by mule train."
    },
    {
      name: "Isle Royale", label: "Isle Royale, in Lake Superior, Michigan",
      lat: 48.0063, lon: -88.5540,
      story: "One of the least-visited national parks in the lower 48 — but the one with the most repeat visitors, which tells you something. Its isolated wolves and moose have been studied together since 1958, the longest-running predator-prey study in the world."
    },
    {
      name: "Point Roberts", label: "Point Roberts, Washington — the American exclave",
      lat: 48.9894, lon: -123.0693,
      story: "When surveyors drew the border at the 49th parallel, this five-square-mile thumb of a Canadian peninsula ended up American. Residents must drive through Canada — crossing two international borders — to reach the rest of the United States by land. Kids commute that way to high school."
    },
    {
      name: "Monowi", label: "Monowi, Nebraska — population: 1",
      lat: 42.8286, lon: -98.3295,
      story: "Elsie Eiler is Monowi's entire population — and its mayor, librarian, and bartender. Each year she pays taxes to herself and grants her own liquor license for the tavern she's run for decades. The library's 5,000 books were her late husband's collection."
    },
    {
      name: "Gates of the Arctic", label: "Gates of the Arctic National Park, Alaska",
      lat: 67.7805, lon: -153.2917,
      story: "America's least-visited national park sits entirely above the Arctic Circle and contains no roads, no trails, no visitor center — nothing but 8.4 million acres of raw wilderness. It gets fewer visitors in a year than Yellowstone gets before lunch."
    },
    {
      name: "Whittier", label: "Whittier, Alaska — the town under one roof",
      lat: 60.7734, lon: -148.6839,
      story: "Nearly all of Whittier's ~250 residents live in a single 14-story building, Begich Towers, which also holds the police station, clinic, church, and grocery store. The only road in is a one-lane tunnel shared with a railroad — it takes turns by direction, and closes at night."
    },
    {
      name: "Rugby", label: "Rugby, North Dakota — the center of North America (allegedly)",
      lat: 48.3689, lon: -99.9962,
      story: "Rugby has claimed the geographic center of North America since 1931, complete with a stone monument. Decades later, a bar owner in nearby Robinson computed the center might actually be under his tavern — and named it 'Hanson's Bar, Geographical Center of North America' just in case."
    },
    {
      name: "Skagway", label: "Skagway, Alaska — gateway to the Klondike",
      lat: 59.4583, lon: -135.3139,
      story: "In 1897–98, tens of thousands of gold stampeders funneled through Skagway toward the Yukon, most required by Canada to haul a literal ton of supplies over the passes. The town was run by con man Soapy Smith until a shootout on the wharf ended his administration."
    },
    {
      name: "Nome", label: "Nome, Alaska",
      lat: 64.5011, lon: -165.4064,
      story: "When diphtheria hit iced-in Nome in 1925, twenty dog-sled teams relayed antitoxin 674 miles through minus-60 blizzards in five and a half days. Balto got the statue, Togo ran the longest leg, and the Iditarod race still finishes here in their honor."
    },
    {
      name: "Deadhorse", label: "Deadhorse, Alaska — the end of the Dalton Highway",
      lat: 70.2002, lon: -148.4597,
      story: "The last stop on the 414-mile haul road that services the Prudhoe Bay oil fields, where winter runs 24 hours dark and the caribou outnumber the humans. You can drive nearly to the Arctic Ocean — but the final eight miles require a security-escorted tour."
    },
    {
      name: "Hyder", label: "Hyder, Alaska — the friendliest ghost town in Alaska",
      lat: 55.9153, lon: -130.0253,
      story: "Reachable by road only through British Columbia, Hyder is home to a few dozen residents, zero police, and one great tradition: getting 'Hyderized' at the Glacier Inn, which involves a shot of 151-proof grain alcohol and a certificate of survival."
    },
    {
      name: "Slab City", label: "Slab City, California — the Last Free Place",
      lat: 33.2581, lon: -115.4622,
      story: "On the concrete slabs of an abandoned WWII Marine base, squatters and snowbirds built an off-grid settlement with no electricity, water, or rent. Its gateway is Salvation Mountain, a three-story hill of adobe and 100,000 gallons of donated paint, one man's 28-year art project."
    },
    {
      name: "Stehekin", label: "Stehekin, Washington — the town with no road in",
      lat: 48.3096, lon: -120.6570,
      story: "You reach Stehekin by a 50-mile boat ride up Lake Chelan, by float plane, or on foot over the Cascades — there is no road. About 75 people live here year-round, and its bakery is legendary among Pacific Crest Trail hikers, who dream about the cinnamon rolls for a hundred miles."
    },
    {
      name: "Kalaupapa", label: "Kalaupapa, on Molokai, Hawaii",
      lat: 21.1892, lon: -156.9799,
      story: "Isolated beneath some of the world's tallest sea cliffs, Kalaupapa was where Hawaii exiled some 8,000 people with Hansen's disease between 1866 and 1969. Father Damien, who served the settlement until the disease took him too, became a saint — and the peninsula is still reached mainly by mule trail."
    },
    {
      name: "Niʻihau", label: "Niʻihau, Hawaii — the Forbidden Island",
      lat: 21.8977, lon: -160.1547,
      story: "Purchased from King Kamehameha V in 1864 for $10,000 in gold, Niʻihau has been privately owned by one family ever since and is closed to outsiders. Its few dozen residents speak Hawaiian as a first language, and its tiny shells are strung into lei that sell for thousands."
    },
    {
      name: "Terlingua", label: "Terlingua, Texas — a ghost town near Big Bend",
      lat: 29.3216, lon: -103.6144,
      story: "A mercury-mining boomtown that went bust after WWII, leaving stone ruins in the Chihuahuan Desert. It roared back to life in 1967 as the home of championship chili cook-offs — which promptly feuded and split into two rival cook-offs held the same weekend, a schism that continues happily today."
    },
    {
      name: "Austin, Nevada", label: "Austin, Nevada — on the Loneliest Road in America",
      lat: 39.4924, lon: -117.0692,
      story: "A silver-rush town of 10,000 now home to well under 200, halfway across Highway 50 — the route Life magazine branded 'The Loneliest Road in America' in 1986. Nevada leaned in, issuing survival certificates to drivers who complete it."
    },
    {
      name: "Angle Inlet", label: "Angle Inlet, Minnesota — the Northwest Angle",
      lat: 49.3459, lon: -95.0655,
      story: "A mapmaker's error in the 1783 treaty ending the Revolution left this knob of Minnesota stranded above the 49th parallel — the only place in the lower 48 north of that line. Residents driving to the rest of America cross into Canada and back, checking in at a videophone customs booth."
    },
    {
      name: "Picher", label: "Picher, Oklahoma — the town that mining unmade",
      lat: 36.9873, lon: -94.8305,
      story: "Once the heart of the lead and zinc district that armed both World Wars, Picher was left surrounded by mountains of toxic mine tailings and undermined ground. A federal buyout emptied it, a 2008 tornado battered what remained, and the town officially dissolved in 2013 — one pharmacist famously stayed to the end."
    },
    {
      name: "Smith Island", label: "Smith Island, in Maryland's Chesapeake Bay",
      lat: 37.9807, lon: -76.0327,
      story: "Settled in the 1600s and reachable only by boat, Smith Island's watermen speak with a dialect that linguists trace to the West Country of England. Its many-layered Smith Island Cake is Maryland's official state dessert — and the island itself is slowly yielding to the rising bay."
    },
    {
      name: "Jarbidge", label: "Jarbidge, Nevada — maybe the remotest town in the lower 48",
      lat: 41.8749, lon: -115.4287,
      story: "Tucked in a canyon near the Idaho line at the end of long dirt roads, Jarbidge (population: a few dozen) claims the title of most remote town in the contiguous U.S. Fittingly, the last stagecoach robbery in American history happened just outside town — in 1916."
    },
    {
      name: "Kennecott", label: "the Kennecott mines, deep in Alaska's Wrangell–St. Elias",
      lat: 61.4877, lon: -142.8862,
      story: "A 14-story crimson mill town that processed some of the richest copper ore ever found, then emptied almost overnight when the ore ran out in 1938. It sits inside Wrangell–St. Elias, America's largest national park — six Yellowstones would fit inside it."
    },
    {
      name: "Loving County", label: "Loving County, Texas — the emptiest county in America",
      lat: 31.8493, lon: -103.5980,
      story: "America's least-populated county: several dozen residents spread over 677 square miles of west Texas oil scrub, with no incorporated towns, no schools in operation, and famously not a single traffic light. The county seat, Mentone, has one cafe that keeps its own hours."
    },
    {
      name: "Boundary Waters", label: "the Boundary Waters, near Ely, Minnesota",
      lat: 47.9032, lon: -91.8668,
      story: "A million acres of lakes and portage trails along the Canadian border where motors are banned — travel is by canoe and your own shoulders, as it was for the Ojibwe and the voyageurs. The area has more resident wolves than some entire states."
    },
    {
      name: "Great Basin", label: "Great Basin National Park, near Baker, Nevada",
      lat: 39.0058, lon: -114.2160,
      story: "One of the least-visited national parks guards the oldest living things on Earth: bristlecone pines nearly 5,000 years old, gnarled trees that were ancient when the pyramids were new. Its skies are among the darkest in the country — the Milky Way casts an actual shadow."
    },
    {
      name: "Portsmouth Island", label: "the ghost village of Portsmouth Island, North Carolina",
      lat: 35.0682, lon: -76.0646,
      story: "Once the Outer Banks' busiest port village, Portsmouth faded as inlets shifted and ships passed it by. The last two residents left in 1971, leaving a church, a schoolhouse, and tidy houses that volunteers still keep painted — a town fully dressed with nobody home, reachable only by boat."
    },
    {
      name: "Kaktovik", label: "Kaktovik, Alaska — on Barter Island in the Arctic Ocean",
      lat: 70.1319, lon: -143.6239,
      story: "An Iñupiat village of about 250 on the edge of the Arctic National Wildlife Refuge, where polar bears gather every fall to feed at the whale-bone pile after the community's traditional bowhead harvest. Some autumns, bears in town outnumber trick-or-treaters."
    },
    { name: "Cordova", label: "Cordova, Alaska — no roads in, no roads out", lat: 60.5424, lon: -145.7525,
      story: "A fishing town of 2,000 on Prince William Sound reachable only by plane or ferry — the highway was never finished, and locals have voted against connecting more than once. The Copper River salmon run out of here is the caviar of the fish world." },
    { name: "Talkeetna", label: "Talkeetna, Alaska", lat: 62.3209, lon: -150.1066,
      story: "The quirky base camp for Denali climbers, where bush pilots land on glaciers before breakfast. For 20 years its honorary mayor was Stubbs, a cat elected as a write-in, who held office from the general store and received daily fan mail." },
    { name: "Eagle", label: "Eagle, Alaska — on the Yukon River", lat: 64.7881, lon: -141.2000,
      story: "A gold-rush town of 80 where the road in closes all winter and the Yukon becomes the highway. Roald Amundsen mushed 500 miles here in 1905 to telegraph the world that he'd conquered the Northwest Passage — then mushed 500 miles back to his icebound ship." },
    { name: "St. Paul Island", label: "St. Paul Island, in Alaska's Pribilofs", lat: 57.1222, lon: -170.2764,
      story: "A fog-wrapped volcanic island in the middle of the Bering Sea hosting one of Earth's largest northern fur seal gatherings — hundreds of thousands haul out each summer. Its Aleut community is the largest in the world, and birders fly across the planet for its cliffs." },
    { name: "Little Diomede", label: "Little Diomede, Alaska — within sight of Siberia", lat: 65.7585, lon: -168.9506,
      story: "An Iñupiat village of about 80 clinging to a rock in the Bering Strait, 2.4 miles from Russia's Big Diomede — which sits across the International Date Line, so residents literally look at tomorrow. Mail arrives by helicopter; in some winters, the runway was carved from sea ice." },
    { name: "Chicken", label: "Chicken, Alaska", lat: 64.0726, lon: -141.9361,
      story: "Gold miners wanted to name their town after the ptarmigan, the local bird they'd survived on — but nobody could agree how to spell it. Population: a few dozen in summer, single digits in winter, zero plumbing, one annual music festival: Chickenstock." },
    { name: "Hana", label: "Hana, Maui — the end of the Road to Hana", lat: 20.7580, lon: -155.9903,
      story: "The famous road twists through 620 curves and across 59 mostly one-lane bridges to reach a town that has purposefully stayed old Hawaii. Aviator Charles Lindbergh chose to be buried in a quiet churchyard just beyond it, 'one more hour of life in Hana' being his stated math." },
    { name: "Ka Lae", label: "Ka Lae (South Point), Hawaii — the southernmost point in the U.S.", lat: 18.9110, lon: -155.6810,
      story: "The southernmost scrap of the fifty states, where Polynesian voyagers may have first landed and ancient canoe-mooring holes are still drilled in the lava. The wind blows so relentlessly that the trees grow sideways, and everything south of here is open ocean to Antarctica." },
    { name: "Lānaʻi", label: "Lānaʻi City, Hawaii", lat: 20.8283, lon: -156.9195,
      story: "Once the world's largest pineapple plantation — Dole grew 75% of Earth's supply here — the island now belongs 98% to tech billionaire Larry Ellison, purchased in 2012. Its 3,000 residents share one town, one school, and zero traffic lights." },
    { name: "Monhegan Island", label: "Monhegan Island, Maine", lat: 43.7645, lon: -69.3169,
      story: "A car-free artists' colony ten miles out to sea, painted by three generations of Wyeths and Edward Hopper. Its lobstermen fish only in winter by shared agreement — one of the oldest self-imposed conservation schemes in America — and the island runs on about 60 year-rounders." },
    { name: "Forks", label: "Forks, Washington — the rainiest town in the lower 48", lat: 47.9504, lon: -124.3855,
      story: "A logging town soaked by ten feet of rain a year, which is exactly why 'Twilight' set its vampires here — overnight, tour buses replaced timber. The town leaned in with a permanent 'Bella's truck' on display, though the movies were mostly filmed in Oregon." },
    { name: "Yakutat", label: "Yakutat, Alaska — surf town of the north", lat: 59.5469, lon: -139.7272,
      story: "A Tlingit fishing village of 600 backed by 18,000-foot Mount St. Elias — and, improbably, home to a devoted crew of cold-water surfers riding glacier-fed swells in 5-millimeter wetsuits. Icy Waves Surf Shop is the northernmost in the world." },
    { name: "Gila Cliff Dwellings", label: "the Gila Cliff Dwellings, New Mexico", lat: 33.2272, lon: -108.2724,
      story: "Mogollon families built homes in these caves in the 1280s, lived in them for barely a generation, and moved on — leaving corncobs archaeologists still find in the rooms. It sits inside the Gila Wilderness, the world's first designated wilderness area (1924)." },
    { name: "Shiprock", label: "Shiprock, New Mexico", lat: 36.6874, lon: -108.8365,
      story: "A 1,600-foot volcanic sail rising from the desert floor — Tsé Bitʼaʼí, 'rock with wings,' which Navajo tradition says carried the people to safety on its back. Sacred and off-limits to climbers since 1970, it anchors the horizon for fifty miles in every direction." },
    { name: "Truth or Consequences", label: "Truth or Consequences, New Mexico", lat: 33.1284, lon: -107.2528,
      story: "The hot-springs town of Hot Springs renamed itself in 1950 to win a radio game show's publicity stunt — host Ralph Edwards returned for the town fiesta every year for half a century. Locals just say 'T or C.' The spaceport down the road launches tourists." },
    { name: "Why", label: "Why, Arizona", lat: 32.2656, lon: -112.7377,
      story: "Named for the Y-junction where two desert highways met — but Arizona law required three letters, so 'Y' became 'Why,' answering nothing. Its hundred-odd residents live at the doorstep of Organ Pipe Cactus National Monument, and the town's questions remain rhetorical." },
    { name: "Oatman", label: "Oatman, Arizona", lat: 35.0258, lon: -114.3830,
      story: "A Route 66 gold camp where the miners' burros never left — their descendants wander Main Street demanding snacks with unionized confidence. Clark Gable and Carole Lombard honeymooned at the hotel in 1939; the burros were unimpressed then, too." },
    { name: "Bombay Beach", label: "Bombay Beach, on the Salton Sea, California", lat: 33.3531, lon: -115.7288,
      story: "A 1950s riviera on California's accidental sea — created when the Colorado River burst an irrigation canal in 1905 — where Sinatra-era marinas gave way to salt, fish die-offs, and heat. Artists moved into the ruins; its annual 'Bombay Beach Biennale' is real and wonderfully unhinged." },
    { name: "Gerlach", label: "Gerlach, Nevada — gateway to the Black Rock Desert", lat: 40.6524, lon: -119.3568,
      story: "'Where the pavement ends and the West begins' — a town of 100-odd souls beside a 200-square-mile dry lakebed so flat it's used for land-speed records and, one week a year, Burning Man, when a temporary city of 70,000 makes Gerlach briefly one of Nevada's largest metros." },
    { name: "Tonopah", label: "Tonopah, Nevada", lat: 38.0672, lon: -117.2301,
      story: "A silver boomtown halfway between Vegas and Reno, now famous for two things: some of the darkest certified night skies in America, and the Clown Motel — 2,000 clowns strong — which happens to sit beside the old miners' cemetery. Sweet dreams." },
    { name: "Amboy", label: "Amboy, California — Roy's on Route 66", lat: 34.5578, lon: -115.7444,
      story: "A Mojave ghost stop whose googie 'Roy's Motel & Cafe' sign is one of Route 66's most photographed relics. The whole town — sign, cafe, church, and a nearby volcanic crater — was bought in 2005 by the founder of a fast-food chicken chain to preserve it." },
    { name: "Toroweap", label: "Toroweap Overlook, Grand Canyon's remote north rim", lat: 36.2135, lon: -113.0575,
      story: "Sixty miles of dirt road ending at a sheer 3,000-foot drop straight to the Colorado River — no guardrails, no crowds, no water. The Grand Canyon's most vertiginous viewpoint gets a tiny fraction of the park's visitors; a high-clearance vehicle and steady nerves are the admission fee." },
    { name: "Hole-in-the-Rock", label: "Hole-in-the-Rock, Glen Canyon, Utah", lat: 37.2542, lon: -110.8934,
      story: "In 1880, Mormon pioneers spent six winter weeks blasting and hand-chiseling a wagon route down this 45-degree crack in a 1,200-foot canyon wall — then lowered 83 wagons through it. Nobody died, one baby was born, and the shortcut was never used again." },
    { name: "Atlantic City (WY)", label: "Atlantic City, Wyoming — the other one", lat: 42.4966, lon: -108.7318,
      story: "A gold camp of the 1860s that shares nothing with New Jersey's boardwalk except the name — population around 40, one mercantile serving steaks by woodstove, and the ghosts of the Carissa Mine up the gulch. The Oregon Trail's South Pass is just over the hill." },
    { name: "Medicine Wheel", label: "the Bighorn Medicine Wheel, Wyoming", lat: 44.8262, lon: -107.9217,
      story: "An 80-foot stone circle with 28 spokes laid out near 10,000 feet in the Bighorns, aligned to the solstice sunrise and star risings — sacred to many Plains nations for centuries and still an active ceremonial site. Visitors walk the last mile and a half on foot." },
    { name: "Polebridge", label: "Polebridge, Montana", lat: 48.7758, lon: -114.2865,
      story: "An off-grid outpost at Glacier's remote northwest corner — 35 miles of washboard road, no electricity lines, grizzlies in the yard. The 1914 Polebridge Mercantile's huckleberry bear claws are considered worth the drive by everyone who has ever made it." },
    { name: "Santa Claus", label: "Santa Claus, Indiana", lat: 38.1200, lon: -86.9142,
      story: "The only town in the world named Santa Claus — legend says the name was chosen at a Christmas Eve meeting in the 1850s. Its post office drowns in hundreds of thousands of letters each December, answered since 1914 by volunteer 'Elves.' It also has America's first theme park (1946)." },
    { name: "Hell", label: "Hell, Michigan", lat: 42.4348, lon: -83.9846,
      story: "A tiny unincorporated town that has monetized its name with gusto: you can be Mayor of Hell for a day (impeachment included), get married in Hell, and buy deeds to one square inch of it. When winter freezes the creek, the national headlines write themselves." },
    { name: "Apostle Islands", label: "the Apostle Islands sea caves, Bayfield, Wisconsin", lat: 46.8113, lon: -90.8171,
      story: "Twenty-one Lake Superior islands ringed with sandstone sea caves and more lighthouses than any national park site. In rare hard winters the lake freezes thick enough to walk to caves hung with chandeliers of ice — a spectacle that once drew 138,000 people in two months." },
    { name: "Copper Harbor", label: "Copper Harbor, Michigan — the end of US-41", lat: 47.4696, lon: -87.8888,
      story: "The last town at the tip of the Keweenaw Peninsula, where US-41 — the same highway that starts in Miami — dead-ends 1,990 miles later at a snowbank. The Keweenaw gets 200+ inches of snow a year, measured proudly on a roadside gauge the size of a ski jump." },
    { name: "Guadalupe Peak", label: "Guadalupe Peak, Texas", lat: 31.8914, lon: -104.8607,
      story: "The top of Texas at 8,751 feet — an ancient fossil reef raised from a Permian sea, crowned with a stainless pyramid honoring the airmail pilots who flew this route. The 8.4-mile round trip is the closest most Texans get to the state's famous humility." },
    { name: "Luckenbach", label: "Luckenbach, Texas (population 3)", lat: 30.1780, lon: -98.7420,
      story: "A general store, a dance hall, and not much else — bought in 1970 by a humorist whose town motto was 'Everybody's somebody in Luckenbach.' Waylon Jennings and Willie Nelson made it country music's mythical capital in 1977 without ever having been there." },
    { name: "Kenton", label: "Kenton, Oklahoma — the panhandle's last outpost", lat: 36.8989, lon: -102.9663,
      story: "In Oklahoma's No Man's Land, where the state's only mountain-time town (unofficially — the residents just decided) sits near dinosaur tracks and the tri-state Black Mesa. Cimarron County touches five states — the only county in America that does." },
    { name: "Flamingo", label: "Flamingo, Florida — the end of the Everglades road", lat: 25.1411, lon: -80.9270,
      story: "The last stop on the 38-mile road into Everglades National Park, where crocodiles and alligators share the marina — the only place on Earth they coexist this casually. The 1900s squatter village here reportedly considered naming itself 'The End of the World' before settling on Flamingo." },
    { name: "Cumberland Island", label: "Cumberland Island, Georgia", lat: 30.8335, lon: -81.4515,
      story: "Georgia's largest barrier island: 18 miles of empty beach, wild horses, and the ruins of the Carnegies' 59-room Dungeness mansion. Reachable only by ferry with visitor numbers capped, it hosted one famous secret — JFK Jr.'s 1996 wedding in its tiny wooden chapel." },
    { name: "Wallace", label: "Wallace, Idaho — the Center of the Universe", lat: 47.4741, lon: -115.9280,
      story: "A silver-mining town that fought the interstate for decades — the last stoplight on I-90 anywhere between Boston and Seattle stood here until 1991. In 2004 the mayor declared a downtown manhole the Center of the Universe, reasoning that no one could prove otherwise." }
  ]
];
