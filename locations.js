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
    }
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
    }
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
      lat: 36.9990, lon: -110.0452,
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
    }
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
    }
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
    }
  ]
];
