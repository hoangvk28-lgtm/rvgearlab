// Stage A of the best-guide pipeline (zero LLM tokens).
// Usage: node scripts/stage-a.mjs <slugs-file "Cluster|slug" per line> <out-dir> [--fresh]
// For each slug: builds queries from the slug, searches Amazon (cached), filters off-topic/mismatched numbers,
// picks 6 diverse priced products not used anywhere else, and writes <out-dir>/<slug>.json containing a compact
// fact sheet + the slug's content-gap entry, so the writer only has to read ONE small file.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "fs";
import { resolve } from "path";

const [slugsFile, outDir] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
// Optional per-slug content-gap notes. The path below is a leftover from the cloned project and does
// not exist in this repo, so it is only read when something actually puts a file there (or GAP is set).
const GAP = process.env.GAP || "data/content-gap.md";
const TMP = process.env.RV_TMP || (process.env.TEMP || "/tmp") + "/claude/rv";
for (const l of readFileSync(".env.local", "utf8").split("\n")) { const i = l.indexOf("="); if (i > 0 && !process.env[l.slice(0, i)]) process.env[l.slice(0, i)] = l.slice(i + 1).trim(); }
const M = "www.amazon.com", TAG = process.env.AMAZON_PAAPI_PARTNER_TAG;
const tok = (await (await fetch("https://api.amazon.com/auth/o2/token", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ grant_type: "client_credentials", client_id: process.env.AMAZON_PAAPI_ACCESS_KEY, client_secret: process.env.AMAZON_PAAPI_SECRET_KEY, scope: "creatorsapi::default" }) })).json()).access_token;
if (!tok) { console.error("token failed"); process.exit(1); }

const CL = {
  "RV Mattresses": { q: (k) => [k, k.replace(/^best /,"") + " memory foam", k.replace(/rv |camper /g,"") + " RV camper", k.replace(/^best /,"") + " short queen"], must: /mattress/i, ban: /topper|protector|cover only|sheet|pillow|frame|air pump|crib/i, req: [[/72x75/, /72 ?(x|"|in)? ?x ?75|72x75|72" x 75/i], [/72x80/, /72 ?x ?80|72x80|king/i], [/60x75/, /60 ?x ?75|60x75|short queen/i], [/42x80/, /42 ?x ?80|42x80|bunk/i], [/corner-cut/, /corner|cut/i], [/folding/, /fold/i], [/hinged/, /hinge|fold/i], [/full-mattress/, /full|54/i], [/in-a-box/, /box|roll/i], [/fiberglass-free/, /fiberglass.?free|no fiberglass/i], [/split-king/, /split/i]] },
  "RV Mattress Toppers": { q: (k) => [k, k.replace(/^best /,"") + " memory foam", k.replace("rv ","") + " short queen RV"], must: /topper|pad/i, ban: /mattress protector only|sheet|pillow|crib|bed frame/i, req: [[/firm/, /firm/i], [/soft/, /soft|plush/i], [/full/, /full|54/i], [/three-quarter/, /3\/4|three.?quarter|48/i], [/fiberglass-free/, /fiberglass.?free|no fiberglass/i]] },
  "Camping Chairs": { q: (k) => [k, k.replace(/^best /,"") + " folding outdoor", k.replace(/camping /,"camp ") + " heavy duty"], must: /chair|stool|seat/i, ban: /cushion only|cover only|replacement|kids|toddler|office|gaming|massage/i, req: [[/400-lb/, /400|450|500|600/i], [/600-lb/, /600|650|700|800/i], [/lumbar/, /lumbar|back support/i], [/hammock/, /hammock/i], [/mesh/, /mesh/i], [/padded/, /pad|cushion/i], [/swivel/, /swivel/i], [/tripod/, /tripod|stool/i]] },
  "Zero Gravity Camping Chairs": { q: (k) => [k, k.replace(/^best /,"") + " recliner patio", k.replace(/^best /,"") + " oversized"], must: /zero gravity|recliner|lounge/i, ban: /cushion only|cover only|replacement|massage|office/i, req: [[/extra-wide/, /wide|oversize|xl|large/i], [/locking/, /lock/i], [/lumbar/, /lumbar|pillow|headrest/i]] },
  "Electronic RV Levelers": { q: (k) => [k, k.replace(/^best /,"") + " camper trailer", "rv leveling system trailer", "drive on rv leveler curved"], must: /level/i, ban: /bubble only|sticker|tongue jack only|wheel chock only|stabilizer pad/i, req: [[/drive-on/, /drive.?on|curved|ramp|andersen/i], [/electric/, /electric|motor|auto/i], [/manual/, /manual|crank|block|ramp/i], [/hydraulic/, /hydraulic/i], [/triple-axle/, /triple|tandem|stack|block/i], [/uneven/, /ramp|stack|block|curved|drive/i]] },
  "RV Leveling Blocks": { q: (k) => [k, "rv leveling blocks stackable", k.replace(/^best /,"") + " camper"], must: /level|block|ramp/i, ban: /bubble only|sticker|jack pad only/i, req: [[/triple-axle/, /\d{2} ?pack|10 pack|stack|block/i], [/rubber/, /rubber/i], [/storage-bag/, /bag|case|carry/i]] },
  "RV Wheel Chocks": { q: (k) => [k, "rv wheel chocks heavy duty", k.replace(/^best /,"") + " trailer"], must: /chock|stabiliz|wheel lock/i, ban: /tire cover|lug|wheel cover|bike/i, req: [[/camper-van/, /rubber|chock/i], [/aluminum/, /alumin/i], [/folding/, /fold/i], [/motorhome/, /heavy|rubber|large/i], [/single-axle/, /single|chock/i], [/soft-ground/, /wide|base|large|heavy/i], [/steep/, /heavy|large|rubber|grip/i]] },
  "RV Covers": { q: (k) => [k, k.replace(/^best /,"") + " class a motorhome", k.replace(/^best /,"") + " waterproof breathable"], must: /cover/i, ban: /tire cover|wheel cover|propane|ac cover|vent cover|seat cover|grill|steering|mattress|tongue jack/i, req: [[/40-foot/, /40|37.?40|41/i], [/olefin/, /olefin|polypropylene/i], [/tyvek/, /tyvek/i], [/easy-to-install/, /zipper|easy|strap|panel/i], [/polyester/, /polyester/i], [/coastal/, /uv|breath|water/i], [/hot-climate/, /uv|reflect|sun/i]] },
  "Travel Trailer Covers": { q: (k) => [k, k.replace(/^best /,"") + " waterproof", "travel trailer cover breathable"], must: /cover/i, ban: /tire cover|propane|ac cover|vent cover|seat cover|tongue jack/i, req: [[/18-foot/, /18|15.?18|16.?18/i], [/38-foot/, /38|35.?38|37.?40/i], [/40-foot/, /40|37.?40|38.?40/i]] },
  "RV Vent Fans": { q: (k) => [k, k.replace(/^best /,"") + " 14x14 roof", "rv roof vent fan 14 inch", "Maxxair fan"], must: /fan|vent/i, ban: /cover only|screen only|motor only|lid only|gasket|sealant|filter only/i, req: [[/brushless/, /brushless|bldc|quiet/i], [/refrigerator/, /fridge|refrigerator/i], [/from-inside/, /inside|interior|no roof/i], [/led/, /led|light/i], [/10-speed/, /10.?speed|10 speeds/i], [/3-speed/, /3.?speed|three/i], [/low-amp/, /low|amp|efficien|brushless/i], [/range-hood/, /range|hood|kitchen/i]] },
  "RV Vent Covers": { q: (k) => [k, k.replace(/^best /,"") + " camper", "rv roof vent cover 14 inch"], must: /cover|vent|screen/i, ban: /fan only|tire|propane tank|seat|wheel/i, req: [[/metal/, /metal|steel|alumin/i], [/furnace/, /furnace/i], [/range-hood/, /range|hood|exhaust/i], [/refrigerator/, /fridge|refrigerator/i], [/hail/, /hail|impact|polycarb|metal/i], [/insect/, /insect|bug|screen|mesh/i]] },
  "RV Routers": { q: (k) => [k, k.replace(/^best /,"") + " 5G LTE", "rv cellular router dual sim", "travel router GL.iNet"], must: /router|hotspot|gateway/i, ban: /antenna only|cable only|mount only|switch only|modem only|mesh satellite node/i, req: [[/esim/, /esim|e-sim/i], [/openwrt/, /openwrt|gl.?inet/i], [/starlink/, /starlink|failover|wan/i], [/low-power/, /low power|usb|travel|mini|compact/i], [/bonding/, /bond|multi.?wan|load balanc|speedfusion/i], [/mimo/, /mimo|antenna/i], [/vpn/, /vpn|wireguard/i]] },
  "RV Cell Signal Boosters": { q: (k) => [k, "cell phone signal booster rv weboost", k.replace(/^best /,"") + " 5G"], must: /booster|amplif|repeater/i, ban: /antenna only|cable only|wifi extender|tv antenna/i, req: [[/4g-lte/, /4g|lte|5g/i], [/hotspot/, /hotspot|router|data/i], [/one-device/, /cradle|single|one device|drive reach|sleek/i]] },
  "RV Catalytic Heaters": { q: (k) => [k, "propane catalytic heater rv", "Mr Heater Buddy heater", "Wave catalytic heater"], must: /heater/i, ban: /electric|ceramic|oil filled|hose only|regulator only|thermostat only|fan only/i, req: [[/large/, /8000|12000|16000|18000|\d{5}|wave.?8|olympian/i], [/piezo/, /piezo|ignit/i], [/tip-over/, /tip.?over|tip.?switch|odin|oxygen/i]] },
  "RV Outdoor Rugs": { q: (k) => [k, k.replace(/^best /,"") + " reversible camping", "rv outdoor mat patio"], must: /rug|mat/i, ban: /door mat|bath|yoga|car mat|welcome|kitchen/i, req: [[/10x10/, /10 ?x ?10|10x10/i], [/10x20/, /10 ?x ?20|10x20/i], [/pet/, /pet|dog/i], [/quick-dry/, /quick|dry|mesh|breath/i], [/recycled/, /recycl/i], [/stakes/, /stake/i]] },
  "Inverter Generators": { q: (k) => [k, k.replace("inverter generator", "quiet inverter generator RV ready"), k.replace("inverter generator", "portable inverter generator")], must: /generator/i, ban: /adapter|cord|cover|inlet|transfer switch|lock|wheel kit|parallel kit|solar generator|power station|oil|tank/i },
  "Lithium RV Batteries": { q: (k) => [k, k.replace("lithium rv battery", "LiFePO4 battery 12V RV"), k + " LiFePO4"], must: /lifepo4|lithium/i, ban: /charger only|tester|terminal|cable|cover|monitor|isolator|switch|tray|jump starter|golf cart only/i },
  "RV Surge Protectors": { q: (k) => [k, k + " 30 amp", k + " 50 amp"], must: /surge|protector|ems|watchdog/i, ban: /cord only|extension cord|power strip|adapter only|dogbone/i },
  "RV Battery Monitors": { q: (k) => [k, k.replace("battery monitor", "battery monitor shunt"), k.replace("battery monitor", "battery monitor bluetooth")], must: /monitor|shunt|meter/i, ban: /tire|camera|car alarm|blood|heart/i },
  "RV Converters": { q: (k) => [k, k + " 12V deck mount", k.replace(/converter/, "converter charger lithium")], must: /convert|charger|power center|power supply/i, ban: /adapter|cable|fuse|breaker|inverter|extension|cover|panel|solar|generator|wire|plug/i },
  "RV Solar": { q: (k) => [k, k + " kit with charge controller", k + " monocrystalline 12V"], must: /solar|panel|pv/i, ban: /bracket|mount(?!ed)|connector|extension|cable|light|lamp|fan|battery charger only|cleaner|cover/i },
  "RV Generators": { q: (k) => [k, k.replace("rv generator", "inverter generator rv ready"), k + " 30 amp quiet", k.replace("rv generator","portable generator"), k.replace(/for (\d+) amp rv/, "generator $1 amp RV outlet").replace("best ",""), k.replace("rv generator","dual fuel generator")], must: /generator/i, ban: /adapter|cord|cover|inlet|transfer switch|tent|kit only|lock|wheel kit|parallel kit|solar generator|power station|oil|tank/i },
  "Portable Power Stations": { q: (k) => [k, k.replace("portable power station", "power station LiFePO4"), k.replace("portable power station", "solar generator"), k.replace("portable power station","power station LiFePO4 camping"), k.replace("portable power station","battery generator")], must: /power station|solar generator|portable power|powerhouse/i, ban: /air conditioner|\bAC unit|cable|cover|panel only|adapter|bag|case|expansion|accessory/i },
  "RV Batteries": { q: (k) => [k, k + " 12V", k.replace("rv battery", "battery for RV camper")], must: /batter/i, ban: /charger only|tester|terminal|cable|box|cover|monitor|isolator|switch|tray|jump starter/i },
  "RV Water Pressure Regulators": { q: (k) => [k, k.replace("rv water pressure regulator", "water pressure regulator RV brass lead free"), k.replace("rv water pressure regulator", "RV water pressure regulator with gauge adjustable"), k.replace("rv water pressure regulator", "camper water pressure reducer valve"), k + " 3/4 inch garden hose"], must: /regulat|reducer|pressure valve/i, ban: /filter cartridge only|hose only|gauge only|pump|softener|replacement filter|tank|drip|irrigation|sprinkler/i, req: [[/adjustable/, /adjust/i], [/gauge/, /gauge/i], [/lead-free/, /lead.?free/i], [/fixed/, /^(?!.*adjust)/i], [/high-flow/, /hi(gh)?.?flow/i], [/filter/, /filter/i], [/city-water-inlet/, /inlet/i]] },
  "RV Water Filters": { q: (k) => [k, k.replace("rv water filter", "RV water filter system canister"), k + " camper", k.replace(/rv |for rv/g, "") + " RV", ...(/4-stage|reverse-osmosis|portable/.test(k.replace(/ /g, "-")) ? [k.replace("rv ", "") + " system", k.replace("rv ", "RV camper ") + " canister housing", k + " travel"] : [])], must: /filter|purif|reverse osmosis/i, ban: /refill|replacement|filter set|shower|whole house|cartridges? \d+ ?pack|pitcher|fridge|refrigerator|shower ?head|aerator|straw|bottle|pool|aquarium|air filter|fuel|wrench only|replacement cartridges? only|faucet filter/i, req: [[/2-stage/, /2.?stage|two.?stage|dual/i], [/3-stage/, /3.?stage|three.?stage/i], [/4-stage/, /4.?stage|four.?stage/i], [/uv-/, /\buv\b|ultraviolet/i], [/inline/, /in.?line|hose/i], [/under-sink/, /under.?sink|undersink/i], [/canister/, /canister|housing|10"|10 inch|big blue/i], [/pressure-regulator/, /regulat/i], [/with-pump/, /pump/i], [/with-stand/, /stand|bracket|mount/i], [/reverse-osmosis/, /reverse osmosis|\bRO\b/i], [/garden-hose/, /hose/i], [/sediment/, /sediment/i], [/high-flow/, /flow/i], [/portable/, /portable/i], [/system/, /system|stage|canister|housing/i]] },
  "Trailer Brake Controllers": { q: (k) => [k, k.replace("trailer brake controller", "electric brake controller trailer"), k + " Tekonsha CURT", k.replace("trailer brake controller", "brake control wiring harness"), ...(/hydraulic/.test(k) ? ["electric over hydraulic brake controller Prodigy", "EOH trailer brake controller actuator compatible", "brake controller electric hydraulic mode"] : []), ...(/compact/.test(k) ? ["small trailer brake controller under dash", "mini electric brake controller"] : [])], must: /brake control/i, ban: /brake (pad|shoe|rotor|caliper|drum|assembly|magnet)|actuator|breakaway kit only|tester|tail ?light|led light/i, req: [[/wireless/, /wireless|bluetooth|\bapp\b/i], [/bluetooth/, /bluetooth|\bapp\b|wireless/i], [/proportional/, /proportional|inertia/i], [/time-delayed/, /time.?delay|time.?based|primus|voyager/i], [/7-pin/, /7.?(pin|way|blade)/i], [/knob/, /knob|dial|rotary/i], [/-kit/, /kit|harness|wiring/i], [/ford-f150/, /ford|f.?150/i], [/silverado/, /chevy|chevrolet|silverado|gm\b/i], [/ram-1500/, /\bram\b|dodge/i], [/jeep/, /jeep|gladiator/i], [/frontier/, /nissan|frontier/i], [/tacoma/, /toyota|tacoma/i], [/tundra/, /toyota|tundra/i], [/tesla/, /wireless|bluetooth|\bapp\b|tesla/i], [/qx80/, /infiniti|qx80|nissan/i], [/oem-style/, /oem|integrated|dash|in.?dash/i], [/compact/, /compact|mini|small|slim/i], [/1-to-4-axles/, /1.?(to|-).?4 axle|4 axle|1-4/i]] },
  "Sway Control Hitches": { q: (k) => [k, k.replace("sway control hitch", "weight distribution hitch with sway control"), k + " trailer", k.replace("sway control hitch", "friction sway control bar kit"), ...(/2 5 inch|class 5/.test(k) ? ["weight distribution hitch 2-1/2 inch shank sway control", "2.5 inch receiver weight distribution hitch", "heavy duty weight distribution hitch 2-1/2 shank 15000 lb"] : []), ...(/without weight/.test(k) ? ["friction sway control kit trailer", "trailer sway control bar", "anti sway bar trailer friction"] : [])], must: /sway|weight distribut/i, ban: /hitch pin|hitch lock|receiver cover|tow strap|bike rack|cargo carrier|sway bar link|stabilizer jack|wiper/i, req: [[/4-point/, /4.?point|four.?point/i], [/friction/, /friction|sway (bar|control) (kit|unit)/i], [/dual-cam/, /dual.?cam|cam/i], [/without-weight/, /^(?!.*weight distribut)/i], [/2-5-inch/, /2.?1\/2|2\.5|2 1\/2/i], [/class-5/, /class (v|5)|class-v|2.?1\/2|2\.5/i], [/6-inch-drop/, /6.?(in\b|inch|")|6" drop/i], [/8-inch-drop/, /8.?(in\b|inch|")|8" drop/i], [/lifted/, /drop|rise|lift|adjustable/i], [/sway-bar/, /sway (bar|control)/i]] },
  "RV Electrical Management Systems": { q: (k) => [k, k.replace("rv ems", "RV surge protector EMS"), k.replace("rv ems", "electrical management system RV") , k + " Progressive Industries"], must: /surge|\bems\b|protect|watchdog|management/i, ban: /cord only|extension cord|adapter only|dogbone|power strip|usb/i, req: [[/hardwired/, /hard.?wire|hardwire|\bhw\b/i]] },
  "RV TPMS": { q: (k) => [k, k.replace(/rv tpms|tpms/, "RV tire pressure monitoring system"), k + " trailer sensors", k.replace(/rv tpms|tpms/, "TPMS RV trailer repeater")], must: /tpms|tire pressure monitor/i, ban: /valve stem only|tool kit|inflator|compressor|gauge only|replacement battery/i, req: [[/4-sensor/, /4 sensors?|4.?pack|4 tires?|4pcs/i], [/8-sensor/, /8 sensors?|8.?pack|8 tires?|8pcs/i], [/internal/, /internal|inner|in.?tire/i], [/sensors/, /sensor/i], [/repeater/, /repeater|booster|signal/i], [/bluetooth|smartphone/, /bluetooth|\\bapp\\b|smartphone/i], [/solar/, /solar/i], [/external/, /external|cap/i], [/6-sensor/, /6 sensors?|6.?pack|6 tires?|6pcs/i], [/10-sensor/, /10 sensors?|10.?pack|10 tires?|10pcs/i], [/replaceable/, /replaceable|cr1632|battery/i], [/high-pressure/, /high pressure|2\\d\\d ?psi|1[5-9]\\d ?psi/i]] },
  "Solar Charge Controllers": { q: (k) => [k, k + " 12V 24V", k.replace("solar charge controller", "charge controller RV solar"), k.replace("solar charge controller", "solar controller regulator"), ...(/alternator/.test(k) ? ["DC to DC battery charger MPPT solar input", "Renogy DC-DC charger MPPT", "Victron Orion DC-DC charger", "dual input DC DC charger solar alternator"] : []), ...(/generator|ac input/.test(k) ? ["solar inverter charger MPPT 12V RV", "all in one inverter charger with MPPT solar controller", "hybrid solar inverter MPPT AC charger 12V"] : [])], must: /charge controller|solar controller|charge regulator|dc.?(to.?)?dc|mppt|inverter charger/i, ban: /panel kit|kit with|cable only|fuse|connector|bracket|mount|battery monitor only|light|lamp/i, req: [[/mppt/, /mppt/i], [/pwm/, /pwm/i], [/bluetooth/, /bluetooth|\bapp\b/i], [/waterproof/, /waterproof|ip6\d/i], [/dual-battery/, /dual.?batter|two batter|2 batter/i], [/all-in-one/, /inverter/i], [/alternator/, /alternator|dc.?dc|b2b|dc to dc/i], [/generator-input|ac-input/, /\bac\b|generator|inverter charger|mains/i], [/lifepo4|lithium/, /lithium|lifepo4/i], [/lead-acid/, /agm|gel|flooded|lead/i], [/compact/, /compact|mini|small/i], [/high-voltage/, /high voltage|1[05]0 ?v|2[05]0 ?v|voc/i]] },
  "Weight Distribution Hitches": { q: (k) => [k, k + " sway control", k.replace("weight distribution hitch", "WD hitch kit trailer"), k.replace("weight distribution hitch", "weight distribution hitch trunnion round bar kit"), "Equal-i-zer weight distribution hitch", "Fastway e2 weight distribution hitch", "CURT TruTrack weight distribution hitch", "Husky Centerline weight distribution hitch", "Andersen No-Sway weight distribution hitch", "Blue Ox SwayPro weight distribution", "Reese Strait-Line weight distribution", "Camco Eaz-Lift weight distribution hitch", "ProPride 3P hitch"], must: /weight distribut|\bwd hitch|equal.?i.?zer|trunnion/i, ban: /hitch pin|hitch lock|receiver cover|bike|cargo|stabilizer jack/i, req: [[/integrated-sway|with-sway/, /sway|4.?point/i], [/2-5-inch/, /2.?1\/2|2\.5|2 1\/2/i], [/3-inch/, /3"|3 inch|3-inch|3 in\b/i], [/lifted/, /drop|rise|lift|long shank|adjustable/i], [/round-bar/, /round/i], [/trunnion/, /trunnion/i], [/surge/, /surge|andersen/i], [/adjustable-weight/, /adjust/i], [/lightweight/, /light|alumin|compact|andersen/i]] },
  "Heated RV Water Hoses": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /heated|heat tape|freeze/i, ban: /hose reel|nozzle|splitter only|cover only|y valve/i },
  "RV AC Soft Starts": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /soft start|softstart|easystart|micro.?air/i, ban: /capacitor only|thermostat/i },
  "RV Air Conditioners": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /air condition|\bac\b|a\/c|heat pump/i, ban: /filter|cover|thermostat only|capacitor|soft start|vent cover|portable fan|cleaner|shroud only/i, noNum: /30-amp|50-amp/, banSkip: /soft-start/ },
  "RV Cleaners": { q: (k) => [k, ...(/vacuum/.test(k) ? ["12V handheld vacuum RV camper", "cordless vacuum for RV", "wet dry shop vac compact RV"] : []), ...(/kit/.test(k) ? ["RV cleaning kit wash brush cleaner set", "RV cleaner bundle roof awning"] : []), "RV black streak remover", "RV roof cleaner rubber EPDM", "RV awning cleaner", k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /clean|wash|remover/i, ban: /brush|mop|pole|towel/i, req: [[/black-tank/, /enzyme|tank|bio|odor/i], [/streak/, /streak/i], [/fiberglass/, /fiberglass|gel.?coat/i], [/drain/, /drain|clog/i], [/interior/, /interior|upholster|multi.?surface|all.?purpose|fabric/i], [/roof/, /roof/i], [/vacuum/, /vacuum|vac\b/i], [/kit/, /kit|set|bundle|\d ?(pc|pcs|pack|piece)/i]], },
  "RV Fresh Water Hoses": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /hose/i, ban: /clean.?out|black water|elbow|90 degree|sewer|heated|reel only|nozzle only|splitter|garden spray|air hose/i, banSkip: /regulator/ },
  "RV GPS & Navigation": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /gps|navigat|navigator/i, ban: /tracker|pet|collar|dash cam only|mount only|charger only|antenna only/i },
  "RV Roof Coatings": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /coating|roof (paint|coat)|elastomeric/i, ban: /roller only|brush only|sealant tape|caulk/i, req: [[/epdm|rubber/, /epdm|rubber/i], [/fiberglass/, /fiberglass/i], [/tpo/, /tpo/i]], },
  "RV Roof Repair Tapes": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /tape/i, ban: /duct tape|painter|electrical tape|teflon|measuring/i },
  "RV Roof Sealants": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /sealant|lap seal|caulk|dicor|self.?leveling/i, ban: /tape|coating gallon|caulk gun only|remover/i, req: [[/aluminum/, /alumin|metal/i], [/self-leveling/, /self.?level/i]], },
  "RV Sewer Hose Fittings": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /sewer|elbow|fitting|adapter|bayonet|wye|valve|connector/i, ban: /hose kit|\d+ ?ft|water hose|garden|drinking/i },
  "RV Sewer Hose Supports": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /sewer hose support|hose support|slunky|sidewinder|support/i, ban: /water hose|tent|jack/i },
  "RV Sewer Hoses": { q: (k) => [k, "RhinoFLEX sewer hose kit 20 ft", "Valterra Dominator sewer hose", "RV sewer hose kit 15 ft with fittings", k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /sewer hose|sewer kit|sewage hose|drain hose/i, ban: /support|carrier|tote|wye|elbow|adapter|cap\b|storage|bumper|garden|drinking|water hose|wrench/i, banSkip: /carrier|flush|removable|compact/ },
  "RV Space Heaters": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /heater/i, ban: /engine compartment|bilge|water heater|heated hose|tank heater|blanket|hand warmer|engine block/i, req: [[/ceramic/, /ceramic/i], [/electric/, /electric/i], [/low-wattage/, /low.?watt|\b[2-9]\d\d ?w\b|energy.?saving|eco/i], [/safest/, /tip.?over|overheat|safety|\bul\b|etl/i]], noNum: /30-amp/, },
  "RV Wash & Wax": { q: (k) => [k, ...(/aluminum/.test(k) ? ["aluminum trailer wash and polish", "RV aluminum siding cleaner wax", "aluminum brightener polish trailer"] : []), ...(/fiberglass/.test(k) ? ["fiberglass RV wash and wax gelcoat", "boat RV fiberglass cleaner wax", "gelcoat restorer wax RV"] : []), k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /wash|wax|polish|sealant spray|ceramic/i, ban: /brush only|towel only|pole only|toilet|tank/i, req: [[/aluminum/, /alumin|metal|siding/i], [/fiberglass/, /fiberglass|gel.?coat/i]], },
  "RV Water Heaters": { q: (k) => [k, ...(/anode/.test(k) ? ["RV water heater anode rod Suburban", "magnesium anode rod RV Atwood", "aluminum anode rod RV water heater 3/4"] : []), ...(/travel trailer|camper van|propane/.test(k) ? ["Suburban RV water heater 6 gallon", "Atwood RV water heater gas electric", "propane tankless water heater RV 12V"] : []), k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /water heater|tankless|hot water/i, ban: /latch|door|anode|element|wrench|flush|anode only|element only|thermostat only|door only|heated hose|tank heater pad|flush wand/i, req: [[/anode/, /anode/i], [/tankless/, /tankless|on.?demand|instant/i]], banSkip: /anode/ },
  "RV Water Pump Accumulators": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /accumulator|expansion tank|pressure tank/i, ban: /pump only|gauge only/i },
  "RV Water Pumps": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /water pump|pump/i, ban: /accumulator|strainer only|sump|bilge|transfer pump drill|fuel|aquarium|air pump|macerator|vacuum|pump cover|pressure washer/i, req: [[/variable/, /variable|vsp|speed/i]], banSkip: /accumulator/ },
  "RV WiFi Boosters": { q: (k) => [k, k.replace(/^best /, "") + " RV camper", k.replace(/ rv| for rv/g, "") + " travel trailer motorhome"], must: /wifi|wi-fi|booster|extender|router|cellular|antenna/i, ban: /for home|sq\.? ?ft|whole home|tv antenna|fm|radio|cable only|usb wifi adapter only/i },
  "RV Inverters": { q: (k) => [k, k.replace(/rv /, "") + " pure sine wave 12V", k + " charger transfer switch"], must: /inverter/i, ban: /generator|cable|fuse|remote only|cover|solar panel kit|car inverter 150|usb/i },
  "RV Toilets": { q: (k) => [k, k.replace(/^best /,"") + " camper", "rv toilet porcelain gravity flush", "portable camping toilet"], must: /toilet|commode|potty|waste bag/i, ban: /seat cover only|brush|paper|cleaner|deodorant|tablet|treatment|wax ring|seal only|kids|training|urinal pad/i, req: [[/composting/, /compost/i], [/portable/, /portable|cassette|camping/i], [/bucket/, /bucket/i], [/porcelain/, /porcelain|ceramic/i], [/macerat/, /macerat/i], [/cassette/, /cassette|portable/i], [/bag/, /bag/i]] },
  "RV Tire Care": { q: (k) => [k, k.replace(/^best /,"") + " trailer camper", k.replace(/^best /,"") + " heavy duty"], must: /tire|tyre|inflator|compressor|valve|lug|wheel/i, ban: /bike|bicycle|toy|wheel chock|cleaner|shine/i, req: [[/cover/, /cover/i], [/inflator|compressor/, /inflat|compressor/i], [/gauge/, /gauge/i], [/valve-stem/, /extension|extender|valve/i], [/torque/, /wrench|torque/i], [/repair/, /repair|plug/i], [/trailer-tire/, /trailer/i]] },
  "RV Storage": { q: (k) => [k, k.replace(/^best /,"").replace(/rv /,"") + " camper travel trailer", k.replace(/^best /,"").replace(/rv /,"rv camper ")], must: /wash|clothes|line|bin|latch|lock|spice|rack|caddy|rod|shoe|organizer|pantry|storage|drawer|dish|dry/i, ban: /toy|kids|garage shelf|car seat|wall paint/i, req: [[/washing-machine/, /wash/i], [/clothesline/, /clothes ?line|drying line|retractable line/i], [/storage-bins/, /bin|basket|container/i], [/latches/, /latch|lock/i], [/spice/, /spice/i], [/dish-drying/, /dish|drying/i], [/shower-caddy/, /shower|caddy/i], [/tension-rods/, /tension|rod|bar/i], [/shoe/, /shoe/i], [/pantry/, /pantry|cabinet|shelf|organizer/i], [/under-bed/, /under ?bed/i], [/drawer/, /drawer/i]] },
  "RV Steps": { q: (k) => [k, k.replace(/^best /,"").replace(/budget /,"") + " camper trailer", k.replace(/^best /,"").replace(/budget /,"") + " heavy duty"], must: /step|stool|ladder|stabiliz|jack|pad|handle|grab|rail/i, ban: /bath|kitchen|kids|toddler|pool|attic|bike|tire cover/i, req: [[/stabilizer-jack/, /jack|stand/i], [/jack-pads/, /pad/i], [/step-stabilizer/, /stabiliz/i], [/step-covers/, /cover|rug|mat/i], [/stool/, /stool|step/i], [/ladder/, /ladder/i], [/grab-handle/, /handle|grab|rail/i], [/rv-steps$/, /step/i]] },
  "RV Awning Gear": { q: (k) => [k, k.replace(/^best /,"").replace(/budget /,"") + " camper", k.replace(/^best /,"").replace(/budget /,"") + " outdoor"], must: /awning|led|light|screen|mat|rug|clamp|de-?flapper|tie|hook|brace|fabric|shade/i, ban: /window awning|door canopy|car tent|umbrella/i, req: [[/lights/, /light|led/i], [/shade-screen/, /shade|screen|privacy/i], [/awning-mat/, /mat|rug/i], [/de-flapper/, /flapper|clamp/i], [/tie-down/, /tie|stake|strap|anchor/i], [/fabric/, /fabric|vinyl|replacement/i], [/hooks/, /hook|clip/i], [/brace/, /brace|stabiliz|support/i]] },
  "RV Security": { q: (k) => [k, k.replace(/^best /,"").replace(/budget /,"") + " camper trailer", k.replace(/^best /,"").replace(/budget /,"") + " truck"], must: /camera|cam|lock|safe|light|sensor/i, ban: /bike lock|padlock only|toy|doorbell|kids|baby/i, req: [[/backup-camera/, /backup|rear ?view|reverse/i], [/wireless/, /wireless/i], [/dash-cam/, /dash/i], [/hitch-lock/, /hitch|receiver|pin/i], [/coupler-lock/, /coupler/i], [/door-lock/, /door|keyless|latch/i], [/safe$/, /safe/i], [/security-camera/, /security|surveillance|4g|lte|cellular|wifi/i], [/motion-sensor/, /motion/i]] },
  "Camp Griddles": { q: (k) => [k, k.replace(/^best /,"").replace(/budget /,"") + " outdoor portable", k.replace(/^best /,"").replace(/budget /,"") + " camping"], must: /griddle|grill|cover|spatula|mount|plancha/i, ban: /electric indoor|panini|waffle|sandwich|toy|pellet smoker/i, req: [[/griddle-cover/, /cover/i], [/accessories/, /spatula|accessor|kit/i], [/grill-mount/, /mount|bracket|arm/i], [/cast-iron/, /cast iron/i], [/propane-grill/, /grill/i], [/propane-griddle/, /griddle/i], [/tabletop/, /tabletop|table top|portable/i], [/camping-griddle/, /griddle/i]] },
  "Camp Sleep": { q: (k) => [k, k.replace(/^best /,"").replace(/budget /,"") + " camping", k.replace(/^best /,"").replace(/budget /,"") + " outdoor"], must: /mattress|pad|cot|pump|bed/i, ban: /crib|baby|kids|yoga|pool float|foam topper|hospital/i, req: [[/queen/, /queen/i], [/self-inflating/, /self.?inflat/i], [/ultralight/, /ultralight|lightweight/i], [/cot-pad/, /pad|mattress/i], [/double/, /double|2 person|two person|wide/i], [/pump/, /pump/i], [/air-mattress/, /air mattress|airbed|air bed|inflatable/i]] },
  "RV Racks": { q: (k) => [k, k.replace(/^best /,"").replace(/budget /,"") + " 2 inch receiver", k.replace(/^best /,"").replace(/budget /,"") + " camper"], must: /rack|carrier|extender|bag|basket|mount/i, ban: /roof box only|ski|kids|wall mount storage|garage/i, req: [[/bike/, /bike|bicycle/i], [/ladder/, /ladder/i], [/kayak/, /kayak|canoe/i], [/cargo-carrier$/, /carrier|basket|tray/i], [/carrier-bag/, /bag/i], [/bumper/, /bumper/i], [/extender/, /extender|extension/i]] },
  "Towing Mirrors": { q: (k) => [k, k.replace(/^best /,"").replace(/budget /,"") + " trailer", k.replace(/^best /,"").replace(/budget /,"") + " pair"], must: /mirror/i, ban: /blind spot only|interior|baby|makeup|wall|bike/i, req: [[/clip-on/, /clip|strap|slip/i], [/silverado|chevy/, /silverado|chevy|gmc|sierra/i], [/f150/, /f-?150/i], [/ram/, /ram/i]] },
  "Camping Dogs": { q: (k) => [k, k.replace(/^best /,"") + " outdoor", k.replace(/^best /,"") + " travel"], must: /dog|pet|puppy/i, ban: /cat only|cat litter|fish|bird|toy only|human/i, req: [[/tie-out/, /tie|stake|cable|runner/i], [/temperature-monitor/, /temperature|monitor|alert/i], [/dog-bed/, /bed/i], [/bowls/, /bowl/i], [/playpen/, /playpen|pen|fence|exercise/i], [/sleeping-bag/, /sleeping bag|sleep bag/i], [/cooling-mat/, /cool/i], [/life-jacket/, /life jacket|life vest|lifejacket/i]] },
};

function numTokens(slug) {
  const out = [];
  let m;
  const re = /(\d+)-(watt|amp|volt|ah)\b|(\d+)ah\b/g;
  while ((m = re.exec(slug))) out.push({ n: Number(m[1] || m[3]), u: m[2] || "ah" });
  return out;
}
function matchesNum(title, tk) {
  const t = title.toLowerCase().replace(/,/g, "");
  const { n, u } = tk;
  const pat = {
    watt: new RegExp(`\\b${n}\\s*-?\\s*(w\\b|watt)`),
    amp: new RegExp(`\\b${n}\\s*-?\\s*(a\\b|amp)`),
    volt: new RegExp(`\\b${n}\\s*-?\\s*(v\\b|volt)`),
    ah: new RegExp(`\\b${n}\\s*-?\\s*ah\\b`),
  }[u];
  return pat.test(t);
}

async function search(q) {
  const cache = resolve(TMP, "qcache");
  mkdirSync(cache, { recursive: true });
  const f = resolve(cache, Buffer.from(q).toString("hex").slice(0, 100) + ".json");
  if (existsSync(f)) return JSON.parse(readFileSync(f, "utf8"));
  let items = [];
  for (let t = 0; t < 3; t++) {
    const r = await fetch("https://creatorsapi.amazon/catalog/v1/searchItems", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${tok}`, "x-marketplace": M }, body: JSON.stringify({ keywords: q, marketplace: M, partnerTag: TAG, itemCount: 10, resources: ["images.primary.large", "itemInfo.title", "itemInfo.features", "itemInfo.byLineInfo", "offersV2.listings.price"] }) });
    const d = await r.json();
    if (r.ok) { items = (d.searchResult?.items || []).map((i) => ({ asin: i.asin, title: i.itemInfo?.title?.displayValue, brand: i.itemInfo?.byLineInfo?.brand?.displayValue, price: i.offersV2?.listings?.[0]?.price?.money?.amount ?? null, img: i.images?.primary?.large?.url, features: i.itemInfo?.features?.displayValues || [] })); break; }
    await new Promise((s) => setTimeout(s, 1500));
  }
  writeFileSync(f, JSON.stringify(items));
  await new Promise((s) => setTimeout(s, 1100));
  return items;
}

// ASINs used anywhere already
const used = new Set();
for (const f of readdirSync("data/guides")) { if (!f.endsWith(".ts")) continue; for (const m of readFileSync("data/guides/" + f, "utf8").matchAll(/\/dp\/([A-Z0-9]{10})/g)) used.add(m[1]); }
for (const f of readdirSync("scripts/p2-content")) for (const m of readFileSync("scripts/p2-content/" + f, "utf8").matchAll(/asin: "([A-Z0-9]{10})"/g)) used.add(m[1]);

// Prior descriptions of ASINs already reviewed elsewhere, so writers can adapt them instead of starting from scratch.
const prior = {};
for (const f of readdirSync("data/guides")) { if (!f.endsWith(".ts")) continue; for (const m of readFileSync("data/guides/" + f, "utf8").matchAll(/"amazonUrl": "https:\/\/www\.amazon\.com\/dp\/([A-Z0-9]{10})[^"]*",\s*"description": "((?:[^"\\]|\\.)*)"/g)) prior[m[1]] ??= { guide: f.replace(/\.ts$/, ""), text: JSON.parse('"' + m[2] + '"').slice(0, 900) }; }
// A missing gap file is not a reason to refuse to source a batch: gapEntry() already degrades to ""
// for any slug it cannot find, so every slug simply sources without a gap note.
const gap = existsSync(GAP) ? readFileSync(GAP, "utf8") : "";
const gi = gap.indexOf("# P2 articles");
const p2 = gi < 0 ? "" : gap.slice(gi);
function gapEntry(slug) {
  const i = p2.indexOf("/" + slug + "/");
  if (i < 0) return "";
  const start = p2.lastIndexOf("### ", i), end = p2.indexOf("\n### ", i);
  return p2.slice(start, end < 0 ? undefined : end).split("\n").filter((l) => !/Competitor pattern|Evidence to collect|Internal-link parent/.test(l)).join("\n");
}
function clusterNote(cluster) {
  const key = cluster;
  const i = gap.indexOf("### " + key + " (");
  if (i < 0) return "";
  return gap.slice(i, gap.indexOf("\n### ", i + 5)).trim();
}

CL["RV Water Filters — Incremental"] = CL["RV Water Filters"];
CL["RV Water Pressure Regulators — Incremental"] = CL["RV Water Pressure Regulators"];
// Batch 3 clusters (2026-11-18)
const qB3 = (extra) => (k) => [k, k.replace(/^best /, "") + extra, k.replace(/^best /, "").replace(/ for (rv|camping)$/, "") + " RV camper"];
Object.assign(CL, {
  "RV Toilet Care": { q: qB3(" camper"), must: /toilet|tank|commode|potty|wand|sprayer|macerat|cassette|privacy/i, ban: /kids|training|urinal pad|baby|cat litter/i, req: [[/chemicals/, /chemical|deodor|treatment|drop.?in|pod/i], [/toilet-paper/, /paper|tissue/i], [/black-tank-treatment/, /treatment|enzyme|digest|pod|deodor/i], [/flush-wand/, /wand|flush/i], [/sprayer/, /sprayer|spray/i], [/cassette/, /cassette|portable toilet/i], [/macerator/, /macerat/i], [/toilet-tent/, /tent|shelter|privacy/i]] },
  "RV Tires and Wheels": { q: qB3(" trailer"), must: /tire|tyre|lug|wrench|wheel|jack|ramp|shine|simulator|carrier/i, ban: /bike|bicycle|toy|chock|lawn mower|wheelbarrow|golf cart/i, req: [[/rv-tires/, /tire|tyre/i], [/trailer-tires/, /trailer tire|ST\d|radial|bias/i], [/tire-shine/, /shine|dressing|protectant/i], [/spare-tire-carrier/, /carrier|mount|holder/i], [/lug-wrench/, /lug wrench|4.?way|cross wrench|telescop/i], [/torque/, /torque/i], [/trailer-jack/, /jack/i], [/changing-ramp/, /ramp|changer|trailer aid/i], [/spare-tire-cover/, /cover/i], [/simulators/, /simulator|hubcap|wheel cover|liner/i]] },
  "RV Steps and Jacks": { q: qB3(" camper trailer"), must: /ladder|step|rug|handrail|rail|chock|jack|adapter|socket/i, ban: /bike|kids|toddler|pool ladder|bunk bed/i, req: [[/rv-ladder$/, /ladder/i], [/step-rug/, /rug|mat|cover/i], [/handrail/, /handrail|rail|grab|handle/i], [/telescoping/, /telescop/i], [/x-chocks/, /x.?chock|tire locking|stabiliz/i], [/drill-adapter/, /adapter|socket|drill/i], [/tongue-jack/, /tongue jack|trailer jack|electric jack|a.?frame/i]] },
  "RV Awning Care": { q: qB3(" camper"), must: /awning|canopy|tape|sensor|light|screen|gutter|shade/i, ban: /window film|car|umbrella/i, req: [[/repair-tape/, /tape|repair/i], [/wind-sensor/, /sensor|wind/i], [/rope-light/, /rope|light/i], [/pop-up-canopy/, /canopy|pop.?up|instant/i], [/privacy-screen/, /privacy|screen|shade/i], [/gutter/, /gutter|rain|spout/i]] },
  "RV Theft Protection": { q: qB3(" trailer"), must: /safe|lock|camera|alarm|tracker|gps|stop|boot|keyless|keypad|security/i, ban: /phone case|bike lock only|luggage|gun cabinet|dash cam/i, req: [[/rv-safe/, /safe|lock box|vault/i], [/hitch-lock/, /hitch|receiver|pin lock/i], [/security-camera/, /camera/i], [/alarm-system/, /alarm|siren|sensor/i], [/wheel-lock/, /wheel lock|boot|clamp/i], [/gps-tracker/, /gps|tracker/i], [/keyless/, /keyless|keypad/i], [/propane-tank-lock/, /propane|tank/i], [/door-stop/, /door stop|door holder|stopper|doorstop/i]] },
  "Outdoor Cooking": { q: qB3(" portable"), must: /grill|griddle|spatula|grate|table|hose|oven|stove|cook/i, ban: /electric smoker cabinet|indoor|waffle|panini/i, req: [[/rv-grill$/, /grill/i], [/spatula/, /spatula|tool|accessor/i], [/grill-grate/, /grate|grill rack|campfire grill/i], [/griddle-table/, /table|stand|cart/i], [/quick-connect/, /quick connect|hose|disconnect/i], [/pizza-oven/, /pizza/i], [/charcoal/, /charcoal/i], [/stove-with-griddle/, /stove|burner/i]] },
  "Camp Sleep Comfort": { q: qB3(" camping"), must: /pillow|liner|blanket|cot|pad|mattress|quilt/i, ban: /kids|crib|dog|yoga|baby|bed frame/i, req: [[/inflatable-camping-pillow/, /pillow/i], [/liner/, /liner/i], [/blanket/, /blanket|quilt/i], [/camping-cot$/, /cot/i], [/tent-cot/, /tent cot|cot tent|tent/i], [/foam/, /foam|egg|closed.?cell/i], [/insulated/, /insulat|r.?value/i], [/twin/, /twin/i]] },
  "Camp Chairs": { q: qB3(" folding outdoor"), must: /chair|stool|seat|loveseat|bench/i, ban: /cushion only|cover only|replacement|toddler|office|gaming|massage|shower|wheelchair|bar stool/i, req: [[/heavy-person/, /heavy|400|500|600|oversized|big/i], [/rocking/, /rock/i], [/reclining/, /reclin|adjustable/i], [/footrest/, /foot ?rest|leg ?rest|ottoman/i], [/ultralight/, /ultralight|backpack|lightweight/i], [/side-table/, /side table|table/i], [/low-beach/, /low|beach/i], [/loveseat/, /loveseat|double|two person|2 person|couple/i], [/stool/, /stool/i], [/director/, /director/i]] },
  "Camp Hammocks": { q: qB3(" camping"), must: /hammock|underquilt|quilt|strap|fly|tarp|stand/i, ban: /chair|swing|baby|pet|dog|cat/i, req: [[/hammock-tent/, /tent|net|fly|bivy/i], [/underquilt/, /underquilt|under quilt/i], [/straps/, /strap|tree/i], [/rain-fly/, /fly|tarp|rain/i], [/mosquito/, /mosquito|net|bug/i], [/stand/, /stand/i], [/double/, /double|two person|2 person/i], [/top-quilt/, /quilt|blanket/i]] },
  "Dog Camping Gear": { q: qB3(" outdoor"), must: /dog|pet|puppy/i, ban: /cat litter|toy|treat|shampoo|chew/i, req: [[/dog-camping-tent/, /tent|shelter/i], [/hiking-backpack/, /backpack|pack|saddle/i], [/boots/, /boot|shoe|paw protect/i], [/gps-collar/, /gps|tracker/i], [/pet-stairs/, /stair|step|ramp/i], [/seat-cover/, /seat cover|hammock|back ?seat/i], [/water-bottle/, /bottle|water/i], [/cooling-vest/, /vest|cooling/i]] },
  "RV Cargo Racks": { q: qB3(" rack"), must: /rack|box|carrier|step|mount|cargo/i, ban: /dish|spice|shoe|wine|towel|kitchen/i, req: [[/roof-cargo-box/, /roof|rooftop|cargo box|top carrier/i], [/rear-hitch-cargo-box/, /hitch|box|enclosed/i], [/spare-tire-bike/, /spare tire/i], [/paddle-board/, /paddle|sup|board|kayak/i], [/generator-rack/, /generator/i], [/ebike/, /e.?bike|electric bike|ebike/i], [/hitch-step/, /step/i]] },
  "Truck Towing Mirrors": { q: qB3(" truck"), must: /mirror/i, ban: /makeup|vanity|wall|bathroom|baby|car seat|rearview camera/i, req: [[/extensions/, /extension|clip|slip.?on|extender/i], [/tacoma/, /tacoma/i], [/blind-spot/, /blind spot|convex/i]] },
  "Camp Coolers": { q: qB3(" camping"), must: /cooler|fridge|refrigerator|freezer|ice pack|basket|divider/i, ban: /cpu|computer|wine cooler cabinet|lunch box for kids|water cooler dispenser|neck/i, req: [[/rotomolded/, /rotomold|roto/i], [/12v-cooler-fridge/, /12v|fridge|refrigerator/i], [/wheeled/, /wheel/i], [/backpack/, /backpack/i], [/ice-packs/, /ice pack|freezer pack|ice brick/i], [/dual-zone/, /dual zone|dual-zone/i], [/thermoelectric/, /thermoelectric|electric cooler|plug.?in/i], [/basket/, /basket|divider/i]] },
});
// Batch 4 clusters (2026-11-19)
Object.assign(CL, {
  "Camp Coffee and Cookware": { q: qB3(" camping"), must: /percolator|french press|coffee|pour.?over|dripper|grinder|kettle|dutch oven|utensil|cutlery|spork|cutting board|spice|sink|basin|wash|pie iron|sandwich|cook/i, ban: /electric drip machine|k.?cup|kids|toy|wall mount|kitchen sink faucet/i, req: [[/percolator/, /percolator/i], [/french-press/, /french press|press/i], [/pour-over/, /pour.?over|dripper|drip|filter cone/i], [/grinder/, /grinder/i], [/kettle/, /kettle/i], [/dutch-oven/, /dutch oven/i], [/utensil/, /utensil|cutlery|spork|spoon|cooking set|tool set/i], [/cutting-board/, /cutting board|chopping/i], [/spice/, /spice|seasoning|shaker/i], [/sink/, /sink|basin|wash/i], [/dish-washing/, /dish|basin|wash|sink|scrub/i], [/pie-iron/, /pie iron|sandwich|toastie|cooker/i]] },
  "Campsite Tools": { q: qB3(" camping"), must: /firewood|log|rack|carrier|tote|multi.?tool|plier|binocular|bear|canister|spray|repell|mosquito|zapper|compass|fire starter|ferro|flint|machete|thermacell/i, ban: /kids toy|bird|wine|spice|bike rack|roof rack|gun|pepper spray for dogs only/i, req: [[/firewood-rack/, /rack|holder|stand/i], [/firewood-carrier/, /carrier|tote|bag|sling/i], [/multitool/, /multi.?tool|plier/i], [/binocular/, /binocular/i], [/bear-canister/, /canister|container|vault|bear.?resistant/i], [/bear-spray/, /bear spray|bear/i], [/mosquito/, /mosquito|repell|thermacell/i], [/compass/, /compass/i], [/ferro/, /ferro|flint|striker/i], [/fire-starter/, /fire starter|tinder|starter|ferro|flint/i], [/machete/, /machete/i], [/bug-zapper/, /zapper|bug|insect/i]] },
  "Trail Clothing": { q: (k) => [k, k.replace(/^best /, "") + " men", k.replace(/^best /, "") + " women"], must: /shoe|sandal|slipper|boot|gaiter|sock|poncho|rain|hat|cap|hoodie|shirt|glove|pant|vest|slide|clog/i, ban: /kids|toddler|baby|dog|costume|dress shoe|heel/i, req: [[/camp-shoes/, /shoe|slip.?on|recovery|clog|slide|moc/i], [/gaiters/, /gaiter/i], [/merino/, /merino|wool/i], [/poncho/, /poncho/i], [/hiking-hat/, /hat|cap|boonie|bucket/i], [/sun-hoodie/, /hoodie|hooded|sun shirt|upf/i], [/slippers/, /slipper|bootie|down/i], [/gloves/, /glove/i], [/convertible/, /convertible|zip.?off/i], [/vest/, /vest/i], [/rain-pants/, /rain|waterproof/i], [/camp-booties/, /bootie|slipper|down/i]] },
  "RV Bed and Bath": { q: qB3(" rv"), must: /shower|sheet|bedding|comforter|quilt|cushion|shade|blind|curtain|organizer|caddy|cover|mat|rug|towel|rack|pillow/i, ban: /car seat|truck bed|dog bed|baby|crib|outdoor rug/i, req: [[/shower-head/, /shower head|showerhead|handheld|sprayer/i], [/sheets/, /sheet/i], [/bedding-set/, /bedding|comforter|quilt|duvet/i], [/dinette/, /cushion|dinette|seat/i], [/window-shades/, /shade|blind/i], [/shower-curtain/, /curtain/i], [/bathroom-organizer/, /organizer|caddy|shelf|storage/i], [/couch-cover/, /cover|slipcover|protector/i], [/bath-mat/, /mat|rug/i], [/towel-rack/, /towel|rack|bar|hook/i], [/blackout-curtains/, /blackout|curtain/i], [/mattress-protector/, /protector|encasement|cover/i]] },
  "RV Plumbing and Outlets": { q: qB3(" rv"), must: /faucet|softener|sensor|monitor|adapter|dogbone|tester|outlet|receptacle|usb|bypass|valve|heater|pad|socket/i, ban: /bathtub|garden hose nozzle|car charger only|pool/i, req: [[/kitchen-faucet/, /faucet/i], [/bathroom-faucet/, /faucet|lavatory|vanity|bathroom/i], [/shower-faucet/, /shower|tub|faucet|valve/i], [/softener/, /soften/i], [/tank-sensor/, /sensor|monitor|probe|seelevel/i], [/dogbone/, /adapter|dogbone|30a|50a|amp/i], [/outlet-tester/, /tester|analyzer|meter/i], [/usb-outlet/, /usb/i], [/12v-outlet/, /12v|12 volt|socket|cigarette/i], [/bypass/, /bypass|valve/i], [/check-valve/, /check valve|valve/i], [/tank-heater/, /heater|heating pad|tank pad/i]] },
});
// Batch 5 clusters (2026-11-19)
Object.assign(CL, {
  "RV Kitchen Gear": { q: qB3(" rv"), must: /stove|cover|sink|cookware|pot|pan|coffee|toaster|paper towel|trash|garbage|waste|latch|lock/i, ban: /car seat|grill grate|toilet|kids toy|fridge only/i, req: [[/stove-top-cover/, /stove|cooktop|burner/i], [/sink-cover/, /sink|cutting board/i], [/cookware/, /cookware|pot|pan|nesting|stackable/i], [/coffee-maker/, /coffee/i], [/toaster/, /toaster/i], [/paper-towel/, /paper towel/i], [/trash-can/, /trash|garbage|waste/i], [/cabinet-latch/, /latch|lock|catch/i]] },
  "RV Organization": { q: qB3(" rv"), must: /organizer|mount|holder|cup|caddy|storage|hanging|shelf|step|cover|rug|pocket/i, ban: /car seat organizer|kids toy|truck bed|dog/i, req: [[/closet/, /closet|hanging|shelf/i], [/tv-mount/, /tv|television/i], [/cup-holder/, /cup/i], [/wall-organizer/, /wall|hanging|pocket/i], [/bunk/, /bunk|bedside|bed/i], [/door-organizer/, /door|over.?the.?door|hanging/i], [/step-cover/, /step/i]] },
  "Trail Gear": { q: qB3(""), must: /hatchet|axe|sunglass|blister|moleskin|vest|umbrella|sleep mask|eye mask/i, ban: /kids toy|costume|beach umbrella|patio|reading glasses|safety vest|life vest/i, req: [[/hatchet/, /hatchet|axe/i], [/sunglasses/, /sunglass|polarized/i], [/blister/, /blister|moleskin|first aid|foot/i], [/running-vest/, /vest|hydration/i], [/umbrella/, /umbrella/i], [/sleep-mask/, /mask/i]] },
});
// Batch 6 long-tail + under-budget clusters (2026-12-11)
const qLT = (extra) => (k) => [k, k.replace(/^best /, "").replace(/ under \d+$/, "") + extra, k.replace(/^best /, "").replace(/ under \d+$/, "").replace(/ for .*$/, "")];
Object.assign(CL, {
  "LT Power": { q: qLT(" camping"), must: /power bank|solar|panel|battery|generator|power station|charger|radio|blanket|box/i, ban: /phone case|jump starter|toy|replacement cable only|watch/i, noNum: /under-\d+/, req: [[/power-bank/, /power bank|portable charger/i], [/solar-panel/, /solar panel/i], [/lifepo4-batter|ah-lifepo4/, /lifepo4|lithium/i], [/inverter-generator|quiet-generator/, /generator/i], [/battery-charger/, /charger|maintainer/i], [/power-station|solar-generator/, /power station|solar generator/i], [/radio/, /radio/i], [/blanket/, /blanket/i], [/battery-box/, /box/i], [/12v-charger/, /charger|adapter/i]] },
  "LT Tents": { q: qLT(" camping"), must: /tent|tarp|canopy|shelter|screen|fan|gazebo/i, ban: /kids play|toy|dog|cat|replacement pole|stake only/i, req: [[/person-tent|backpacking-tent|cabin-tent|windy|heavy-rain/, /tent/i], [/canopy|shade-tent/, /canopy|shade|pop.?up/i], [/hot-tent/, /stove jack|hot tent/i], [/tent-fan/, /fan/i], [/tarp/, /tarp/i], [/screen-house/, /screen/i], [/truck-bed/, /truck/i], [/1-person/, /1 person|one person|solo|1p/i], [/4-person/, /4 person|4-person|4p/i], [/6-person/, /6 person|6-person|6p/i]] },
  "LT Sleep": { q: qLT(" camping"), must: /sleeping bag|pad|mattress|pillow|cot|quilt|liner|blanket|hammock|airbed/i, ban: /crib|baby|yoga|pool|dog|cat|mattress topper/i, req: [[/sleeping-bag(?!-liner)/, /sleeping bag/i], [/down-sleeping/, /down/i], [/pad/, /pad/i], [/heated/, /heat/i], [/pillow/, /pillow/i], [/air-mattress/, /air mattress|airbed|air bed/i], [/hammock/, /hammock/i], [/cot/, /cot/i], [/quilt/, /quilt/i], [/liner/, /liner/i], [/wool-camping-blanket/, /wool/i], [/double/, /double|2 person|two person|couple/i], [/kids/, /kid|youth|child/i], [/tall/, /tall|xl|long/i], [/wide/, /wide|xl|double/i]] },
  "LT Campsite": { q: qLT(" camping"), must: /wagon|toilet|first aid|hatchet|axe|shower|light|fire pit|fire starter|saw|headlamp|lantern/i, ban: /kids toy|costume|christmas tree/i, req: [[/wagon/, /wagon/i], [/toilet/, /toilet/i], [/first-aid/, /first aid/i], [/hatchet/, /hatchet|axe/i], [/shower/, /shower/i], [/string-light/, /string|light/i], [/fire-pit/, /fire pit/i], [/propane-fire/, /propane/i], [/smokeless/, /smokeless/i], [/fire-starter/, /fire starter|ferro|flint|tinder/i], [/saw/, /saw/i], [/headlamp/, /headlamp/i], [/red-light/, /red/i]] },
  "LT Kitchen": { q: qLT(" camping"), must: /cooler|dutch oven|stove|grill|fridge|refrigerator|pizza oven|jug|container|freezer/i, ban: /wine|lunch box for kids|water cooler dispenser|cpu|indoor/i, req: [[/soft-cooler/, /soft|bag|backpack/i], [/coolers-under/, /cooler/i], [/dutch-oven/, /dutch oven/i], [/cast-iron/, /cast iron/i], [/stove/, /stove/i], [/grill/, /grill/i], [/fridge/, /fridge|refrigerator|freezer/i], [/pizza/, /pizza/i], [/jug/, /jug|container/i]] },
  "LT Clothing": { q: (k) => [k, k.replace(/^best /, "").replace(/ under \d+$/, "") + " men", k.replace(/^best /, "").replace(/ under \d+$/, "") + " women"], must: /jacket|glove|sock|vest|base layer|thermal|hat|beanie|balaclava|pant|gaiter|fleece|coat/i, ban: /kids|toddler|baby|costume|dog/i, req: [[/heated-jacket/, /heated/i], [/heated-glove/, /heated/i], [/glove/, /glove|mitten/i], [/sock/, /sock/i], [/merino/, /merino|wool/i], [/rain-jacket/, /rain|waterproof/i], [/fleece/, /fleece/i], [/down-vest/, /down/i], [/vest/, /vest/i], [/base-layer|thermal/, /base layer|thermal/i], [/women/, /women/i], [/hat/, /hat|beanie/i], [/balaclava/, /balaclava|face mask/i], [/pants/, /pant/i], [/gaiter/, /gaiter/i]] },
  "LT Packs": { q: qLT(" hiking"), must: /hydration|daypack|backpack|pack|filter|purifier/i, ban: /laptop|school|kids|diaper|refrigerator filter|pitcher/i, req: [[/hydration/, /hydration/i], [/daypack/, /daypack|day pack|backpack/i], [/water-filter/, /filter|purif/i]] },
  "LT Furniture": { q: qLT(" camping"), must: /chair|rocker|seat/i, ban: /office|gaming|kids|cushion only|cover only|wheelchair|shower/i, req: [[/rocking/, /rock/i], [/bad-back/, /lumbar|back support|high back/i]] },
  "LT RV": { q: qLT(" rv"), must: /filter|softener|power station|generator/i, ban: /pitcher|refrigerator filter|air filter/i, req: [[/water-filter/, /filter/i], [/power-station/, /power station/i]] },
});
// Batch 7 long-tail clusters (2026-12-12). Per-slug `req` patterns are anchored to the full slug
// so a broad cluster `must` never lets one slug's product type leak into a sibling.
const QX7 = {
  "rv storage ideas for kitchen": ["rv kitchen cabinet organizer", "camper kitchen storage rack"],
  "rv accessories for full time living": ["rv water softener portable", "rv composting toilet", "rv dehumidifier"],
  "travel trailer accessories for beginners": ["rv sewer hose kit", "rv water pressure regulator", "rv leveling blocks"],
  "fifth wheel accessories for beginners": ["fifth wheel lube plate", "fifth wheel hitch grease", "fifth wheel jack pad"],
  "rv accessories for winter": ["rv heated water hose", "rv tank heater pad", "rv skirting kit"],
  "rv accessories for boondocking": ["rv portable solar panel kit", "rv water bladder", "rv waste tank tote"],
  "camping generator under 500": ["portable inverter generator camping", "dual fuel inverter generator"],
};
const qL7 = (extra) => (k) => [...new Set([k, k.replace(/ under \d+$/, ""), k.replace(/ under \d+$/, "").replace(/ (for|with) .*$/, "") + extra, ...(QX7[k] || [])])];
const NOT = (re) => new RegExp("^(?!.*(" + re + ")).*$", "i");
Object.assign(CL, {
  "LT Camp Power": { q: qL7(" camping"), must: /batter|power station|solar|jump starter|generator|power bank|charger/i, ban: /phone case|toy|watch|replacement|cable only|tester only/i, noNum: /under-\d+/, req: [
    [/^best-deep-cycle-battery-for-trolling-motor$/, /batter/i], [/^best-deep-cycle-battery-for-trolling-motor$/, /deep cycle|lifepo4|lithium|agm/i],
    [/^best-power-station-with-solar-panel$/, /power station|solar generator/i], [/^best-power-station-with-solar-panel$/, /solar panel|panel|with solar/i],
    [/^best-portable-battery-for-camping-lights$/, /power bank|portable charger|battery pack|rechargeable batter/i],
    [/^best-lithium-battery-for-ice-fishing$/, /lithium|lifepo4/i], [/^best-lithium-battery-for-ice-fishing$/, /batter/i],
    [/^best-car-jump-starter-for-camping$/, /jump starter|jump box/i],
    [/^best-lifepo4-power-station-/, /power station|solar generator/i], [/^best-lifepo4-power-station-/, /lifepo4|lfp/i],
    [/^best-lifepo4-power-station-1000w$/, /\b1,?[0-8]\d\d ?(w|watt)\b|\b1,?0\d\d ?wh\b/i],
    [/^best-lifepo4-power-station-2000w$/, /\b(2,?\d\d\d|3,?[0-6]\d\d) ?(w|watt)\b|\b(1,?[89]\d\d|2,?[0-2]\d\d) ?wh\b/i],
    [/^best-solar-charger-for-backpacking$/, /solar/i], [/^best-solar-charger-for-backpacking$/, /charger|panel|power bank/i],
    [/^best-camping-generator-under-500$/, /generator/i], [/^best-camping-generator-under-500$/, NOT("solar generator|power station")],
  ] },
  "LT Electrical": { q: qL7(" rv"), must: /booster|amplif|charger|adapter|dogbone|transfer switch|\btv\b|television/i, ban: /antenna only|cable only|mount only|remote only|wall mount|tv stand/i, req: [
    [/^best-rv-cell-booster-for-fifth-wheel$/, /booster|amplif/i],
    [/^best-dc-to-dc-charger-/, /dc.?to.?dc|dc-dc|dcdc|b2b|alternator/i],
    [/^best-30-amp-to-50-amp-adapter$/, /adapter|dogbone/i],
    [/^best-automatic-transfer-switch-for-rv$/, /transfer switch|\bats\b/i],
    [/^best-rv-tv-for-12-volt$/, /\btv\b|television/i],
  ] },
  "LT Water": { q: qL7(" rv camper"), must: /filter|toilet|treatment|chemical|deodor|tank|tote|wand|pod|enzyme/i, ban: /pitcher|refrigerator filter|air filter|kids|training|cat litter|fish tank|gas tank|propane/i, req: [
    [/^best-rv-water-filter-for-full-timers$/, /filter/i],
    [/^best-rv-toilet-for-fifth-wheel$/, /toilet/i], [/^best-rv-toilet-for-fifth-wheel$/, NOT("chemical|treatment|paper|wand|deodor|seat cover|pod")],
    [/^best-rv-toilet-chemicals-for-hot-weather$/, /chemical|treatment|deodor|enzyme|pod|drop.?in/i],
    [/^best-(portable-waste-tank-for-rv|rv-tote-tank-with-wheels)$/, /tote|waste tank|portable tank|holding tank/i], [/^best-rv-tote-tank-with-wheels$/, /wheel/i],
    [/^best-rv-toilet-wand-with-shutoff$/, /wand|flush|rinser/i], [/^best-rv-toilet-wand-with-shutoff$/, /shut.?off|valve/i],
  ] },
  "LT Towing": { q: qL7(" trailer"), must: /hitch|tpms|tire pressure|bike|camera|cover|step|stabiliz|jack|wheel|level|block|chock|mirror|adapter|king ?pin|lock|pad|connector|plug|dolly|spring|air bag|airbag|helper|suspension|tonneau|foot/i, ban: /kids|toy|bicycle seat|phone|dash cam only|seat cover|steering wheel/i, req: [
    [/^best-fifth-wheel-hitch-for-short-bed$/, /hitch/i], [/^best-fifth-wheel-hitch-for-short-bed$/, /short bed|slid|glide|andersen|ultimate|offset|pin box|automatic/i],
    [/^best-rv-tire-pressure-monitoring-system-for-fifth-wheel$/, /tpms|tire pressure/i],
    [/^best-rv-bike-rack-for-fifth-wheel$/, /bike|bicycle/i],
    [/^best-rv-rear-camera-for-fifth-wheel$/, /camera/i],
    [/^best-truck-bed-cover-for-fifth-wheel$/, /tonneau|bed cover/i],
    [/^best-rv-(entry-)?steps-for-/, /step/i],
    [/^best-rv-stabilizer-for-fifth-wheel$/, /stabiliz|jack|tripod|support/i],
    [/^best-rv-wheel-cover-for-motorhome$/, /wheel cover|hubcap|tire cover|simulator|liner/i],
    [/^best-rv-leveling-blocks-for-heavy-trailers$/, /level|block|ramp/i],
    [/^best-rv-wheel-chocks-for-dual-axle$/, /chock|stabiliz/i],
    [/^best-weight-distribution-hitch-for-small-trailer$/, /weight distribut|wd hitch/i],
    [/^best-towing-mirrors-for-ram-2500$/, /mirror/i], [/^best-towing-mirrors-for-ram-2500$/, /\bram\b|dodge/i],
    [/^best-gooseneck-to-fifth-wheel-adapter$/, /gooseneck/i], [/^best-gooseneck-to-fifth-wheel-adapter$/, /fifth|5th|adapter/i],
    [/^best-fifth-wheel-king-pin-lock$/, /lock/i], [/^best-fifth-wheel-king-pin-lock$/, /king ?pin|kingpin|fifth|5th/i],
    [/^best-fifth-wheel-landing-gear-pads$/, /pad|foot|feet|block/i], [/^best-fifth-wheel-landing-gear-pads$/, /landing|jack|fifth|5th|stabiliz/i],
    [/^best-7-pin-trailer-connector$/, /7.?pin|7.?way|seven/i], [/^best-7-pin-trailer-connector$/, /connector|plug|socket|adapter|wiring/i],
    [/^best-tow-dolly-for-rv$/, /dolly/i],
    [/^best-helper-springs-for-towing$/, /spring|sumo|timbren|helper/i],
    [/^best-air-bags-for-towing$/, /air bag|airbag|air spring|air helper|air ?lift/i],
  ] },
  "LT RV Care": { q: qL7(" rv"), must: /cover|brush|pole/i, ban: /seat cover|propane|ac cover|vent cover|steering|mattress|toilet|bottle brush|grill brush|hair/i, req: [
    [/^best-rv-cover-for-fifth-wheel$/, /fifth|5th/i], [/^best-rv-cover-for-class-c$/, /class c/i], [/^best-rv-cover-for-/, NOT("tire|wheel cover")],
    [/^best-rv-tire-covers-for-dual-wheels$/, /tire|wheel/i], [/^best-rv-tire-covers-for-dual-wheels$/, /dual|double|tandem|twin/i],
    [/^best-rv-wash-brush-with-pole$/, /brush/i], [/^best-rv-wash-brush-with-pole$/, /pole|handle|telescop|extension/i],
  ] },
  "LT Interior": { q: qL7(" rv camper"), must: /mattress|sheet|organizer|storage|rack|holder|shelf|bin|basket|container|spice/i, ban: /topper|protector|crib|baby|car seat|truck bed|dog/i, req: [
    [/^best-rv-mattress-for-short-queen$/, /mattress/i], [/short-queen$/, /short queen|60 ?x ?75|60" ?x ?75/i],
    [/^best-rv-sheets-for-short-queen$/, /sheet/i],
  ] },
  "LT Travel": { q: qL7(" rv"), must: /\w/, ban: /kids|toy|costume/i, req: [
    [/^best-rv-awning-for-travel-trailer$/, /awning/i],
    [/^best-portable-air-compressor-for-overlanding$/, /compressor|inflator/i],
    [/^best-recovery-straps-for-overlanding$/, /strap|tow rope|snatch|kinetic/i],
    [/^best-roof-rack-for-overlanding$/, /roof rack|crossbar|cargo basket|platform rack|roof basket/i],
  ] },
  "LT Shelter": { q: qL7(" camping"), must: /tent|awning|shelter|hammock/i, ban: /kids play|toy|dog|cat|stake only|pole only|footprint only|replacement/i, noNum: /under-\d+/, req: [
    [/^best-2-person-tent-under-100$/, /2 person|2-person|two person|\b2p\b|2 man/i],
    [/^best-(2-person-tent|ultralight-tent|tent-with-ac|tent-for-tall|tent-for-cold)/, /tent/i],
    [/^best-ultralight-tent-for-thru-hiking$/, /ultralight|lightweight|backpacking/i],
    [/^best-hammock-tent-for-cold-weather$/, /hammock/i],
    [/^best-tent-with-ac-port$/, /ac port|a\/c port|air condition|cable port|e-port|electrical port|power port|port/i],
    [/^best-tent-for-tall-people$/, /tall|cabin|\d ?ft|height|large|6 person|8 person|10 person/i],
    [/^best-tent-for-cold-weather$/, /4 season|four season|winter|cold|hot tent|stove jack/i],
    [/^best-vehicle-awning-with-walls$/, /awning/i], [/^best-vehicle-awning-with-walls$/, /wall|room|enclosure|screen|side/i],
    [/^best-270-degree-awning$/, /270/i], [/^best-270-degree-awning$/, /awning/i],
    [/^best-teardrop-trailer-tent$/, /teardrop|trailer tent|camper tent|side tent|awning tent|tailgate|suv/i],
  ] },
  "LT Sleep Gear": { q: qL7(" camping"), must: /sleeping bag|pad|mattress|cot|bed|airbed/i, ban: /crib|baby|yoga|pool|dog|cat|topper|kids|sheet/i, req: [
    [/sleeping-bag/, /sleeping bag/i],
    [/under-2-lbs$/, /ultralight|lightweight|down|backpacking|\b1(\.\d+)? ?lb|\b([12]\d|3[01]) ?oz/i],
    [/^best-sleeping-bag-for-hot-weather$/, /summer|warm|hot|lightweight|50|60/i],
    [/^best-sleeping-pad-/, /pad/i], [/^best-sleeping-pad-for-cold-weather$/, /r.?value|insulat|4 season|winter|cold/i],
    [/^best-camping-mattress-for-back-pain$/, /mattress|pad|air bed|airbed/i],
    [/^best-camping-bed-for-truck-bed$/, /truck/i], [/^best-camping-bed-for-truck-bed$/, /mattress|bed|air/i],
    [/^best-40-degree-sleeping-bag$/, /40/i], [/^best-minus-20-sleeping-bag$/, /-\s?20|minus 20|−20/i],
    [/^best-camping-cot-for-two$/, /cot/i], [/^best-camping-cot-for-two$/, /double|two person|2 person|couple|wide|twin/i],
  ] },
  "LT Campsite Gear": { q: qL7(" camping"), must: /\w/, ban: /toy|costume|replacement/i, req: [
    [/^best-dog-car-seat-for-camping$/, /seat|booster/i], [/^best-dog-/, /dog|pet|puppy/i],
    [/^best-cat-litter-box-for-rv$/, /litter/i],
    [/^best-mosquito-net-for-camping$/, /mosquito|bug net|insect net/i],
    [/^best-camping-wagon-for-beach$/, /wagon/i], [/^best-camping-wagon-for-beach$/, /beach|all.?terrain|big wheel|wide wheel|sand/i],
    [/^best-dog-crate-for-rv$/, /crate|kennel/i],
    [/^best-dog-harness-for-hiking$/, /harness/i],
    [/^best-dog-backpack-for-hiking$/, /backpack|saddle|pack/i],
    [/^best-dog-leash-for-hiking$/, /leash/i],
    [/^best-cat-carrier-for-rv$/, /carrier/i], [/^best-cat-carrier-for-rv$/, /cat|pet/i],
    [/^best-fishing-rod-for-camping$/, /rod/i], [/^best-fishing-rod-for-camping$/, /fishing|spinning|telescopic/i],
    [/^best-paddle-board-for-camping$/, /paddle ?board|\bsup\b|stand up paddle/i], [/^best-(paddle-board|kayak)-for-camping$/, NOT("\\bseat\\b|cart|rack|holder|anchor|cover|carrier|dry bag|leash only|pump only|fin only")],
    [/^best-binoculars-for-camping$/, /binocular/i],
    [/^best-kayak-for-camping$/, /kayak/i], [/^best-kayak-for-camping$/, NOT("paddle only|kayak paddle")],
  ] },
  "LT Camp Kitchen": { q: qL7(" camping"), must: /hose|adapter|grill|griddle|skillet|pan|cooler|pour.?over|dripper|coffee|ice maker/i, ban: /indoor|electric griddle|kids|toy|wine/i, req: [
    [/^best-propane-adapter-hose-for-camp-stove$/, /hose|adapter/i], [/^best-propane-adapter-hose-for-camp-stove$/, /propane/i],
    [/^best-flat-top-grill-for-camping$/, /griddle|flat top/i],
    [/^best-cast-iron-skillet-for-camping$/, /skillet|frying pan|fry pan/i], [/^best-cast-iron-skillet-for-camping$/, /cast iron/i],
    [/^best-cooler-with-wheels-for-beach$/, /cooler/i], [/^best-cooler-with-wheels-for-beach$/, /wheel/i],
    [/^best-pour-over-coffee-for-camping$/, /pour.?over|dripper|drip cone/i],
    [/^best-portable-ice-maker-for-rv$/, /ice maker/i],
  ] },
  "LT Camp Furniture": { q: qL7(" camping"), must: /chair/i, ban: /office|gaming|kids|cushion only|cover only|wheelchair|shower/i, req: [
    [/^best-heavy-duty-camping-chair-500-lbs$/, /\b(500|550|600|650|700|800|1000) ?(lb|lbs|pound)/i],
  ] },
  "LT Apparel": { q: qL7(""), must: /jacket|boot|sock|beanie|hat|coat|parka/i, ban: /kids|toddler|baby|costume|dog|girls|boys/i, req: [
    [/^best-insulated-jacket-for-winter-camping$/, /jacket|parka|coat/i], [/^best-insulated-jacket-for-winter-camping$/, /insulat|puffer|down|padded|warm/i],
    [/^best-winter-boots-for-women$/, /boot/i], [/^best-winter-boots-for-women$/, /women/i],
    [/^best-wool-socks-for-winter$/, /sock/i], [/^best-wool-socks-for-winter$/, /wool|merino/i],
    [/^best-beanie-for-winter$/, /beanie|knit hat|skull cap/i],
  ] },
});
const lines = readFileSync(slugsFile, "utf8").split("\n").map((l) => l.trim()).filter(Boolean);
const CEIL = process.env.CEIL_FILE ? JSON.parse(readFileSync(process.env.CEIL_FILE, "utf8")) : {};
const taken = new Set();
for (const line of lines) {
  const [cluster, slug] = line.split("|");
  const cfg = CL[cluster];
  const kw = slug.replace(/^best-/, "").replace(/-/g, " ");
  const bestKw = "best " + kw;
  const raw = [];
  for (const q of cfg.q(kw)) raw.push(...(await search(q)));
  const seen = new Set();
  let cands = raw.filter((i) => i.asin && !seen.has(i.asin) && seen.add(i.asin) && i.price != null && i.title);
  cands = cands.filter((i) => cfg.must.test(i.title) && (cfg.banSkip?.test(slug) || !cfg.ban.test(i.title)));
  for (const [sp, tp] of cfg.req || []) if (sp.test(slug)) cands = cands.filter((i) => tp.test(process.env.LOOSE ? i.title + " " + i.features.join(" ") : i.title));
  const toks = cfg.noNum && cfg.noNum.test(slug) ? [] : numTokens(slug);
  let numOk = cands;
  if (toks.length) numOk = cands.filter((i) => toks.every((tk) => matchesNum(process.env.LOOSE ? i.title + ' ' + i.features.join(' ') : i.title, tk)));
  const usedIn = {};
  if (process.env.ALLOW_USED) for (const f of readdirSync("data/guides")) { if (!f.endsWith(".ts")) continue; for (const m of readFileSync("data/guides/" + f, "utf8").matchAll(/\/dp\/([A-Z0-9]{10})/g)) (usedIn[m[1]] ??= new Set()).add(f); }
  // Budget/tier guides: cut the pool to the slug's ceiling BEFORE the even spread below,
  // otherwise the spread reaches across the whole category and a "budget" guide reviews
  // the same expensive picks as its base guide (CLAUDE.md 17.4).
  const ceil = CEIL[slug];
  if (ceil) {
    const under = numOk.filter((i) => i.price <= ceil);
    if (under.length >= 4) numOk = under;
    else console.error(`  ! ${slug}: only ${under.length} picks under ${ceil}, keeping full pool`);
  }
  // CANDS=1: dump every candidate that survives the must/ban/req/number filters, with no
  // cross-slug exclusivity and no 6-pick selection, so the orchestrator can assign picks
  // globally. Needed once a cluster's unused-ASIN pool is thin: per-slug exclusivity then
  // starves later siblings of a pool they could have shared within the >2-ASIN overlap limit.
  if (process.env.CANDS) {
    writeFileSync(resolve(outDir, slug + ".json"), JSON.stringify({
      slug, cluster, keyword: bestKw, numericClaim: toks.map((t) => `${t.n} ${t.u}`), ceiling: ceil ?? null,
      candidates: numOk.map((p) => ({ asin: p.asin, brand: p.brand, price: p.price, used: used.has(p.asin), img: p.img, title: p.title.slice(0, 170), features: p.features.slice(0, 5).map((f) => f.replace(/\s+/g, " ").slice(0, 200)), ...(prior[p.asin] ? { prior: prior[p.asin] } : {}) })),
    }, null, 1));
    console.log(`cands ${slug}  n=${numOk.length} unused=${numOk.filter((i) => !used.has(i.asin)).length}`);
    continue;
  }
  let pool = numOk.filter((i) => !taken.has(i.asin) && (process.env.ALLOW_USED || !used.has(i.asin)));
  if (process.env.REUSE && !process.env.ALLOW_USED) pool = [...numOk.filter((i) => used.has(i.asin) && prior[i.asin] && !taken.has(i.asin)).slice(0, 2), ...pool];
  const reuse = pool.length < 6 ? numOk.filter((i) => taken.has(i.asin) && !used.has(i.asin)).slice(0, Math.min(2, 6 - pool.length)) : [];
  pool.sort((a, b) => (used.has(a.asin) ? 1 : 0) - (used.has(b.asin) ? 1 : 0));
  // diversify: max 2 per brand, spread over price
  if (!process.env.ALLOW_USED) pool.sort((a, b) => a.price - b.price);
  const picks = [];
  const bc = {};
  const step = process.env.ALLOW_USED ? 1 : Math.max(1, Math.floor(pool.length / 6));
  for (let k = 0; k < pool.length && picks.length < 6; k += 1) {
    const it = pool[(k * step) % pool.length];
    if (picks.includes(it)) continue;
    if (process.env.ALLOW_USED && usedIn[it.asin]) { const cnt = {}; let over = false; for (const p of picks) for (const g of usedIn[p.asin] || []) cnt[g] = (cnt[g] || 0) + 1; for (const g of usedIn[it.asin]) if ((cnt[g] || 0) >= 2) over = true; if (over) continue; }
    const b = (it.brand || "x").toLowerCase();
    if ((bc[b] || 0) >= 2) continue;
    bc[b] = (bc[b] || 0) + 1; picks.push(it);
  }
  for (const it of pool) { if (picks.length >= 6) break; if (!picks.includes(it) && (bc[(it.brand || "x").toLowerCase()] || 0) < 3) { picks.push(it); bc[(it.brand || "x").toLowerCase()] = (bc[(it.brand || "x").toLowerCase()] || 0) + 1; } }
  for (const it of reuse) if (picks.length < 6) picks.push(it);
  picks.sort((a, b) => b.price - a.price);
  picks.forEach((p) => taken.add(p.asin));
  const out = {
    slug, cluster, keyword: bestKw, numericClaim: toks.map((t) => `${t.n} ${t.u}`),
    status: picks.length >= 5 ? "ok" : "THIN",
    candidatesAfterFilter: numOk.length, availableUnused: pool.length,
    gap: gapEntry(slug), clusterFinding: clusterNote(cluster),
    picks: picks.map((p) => ({ asin: p.asin, brand: p.brand, price: p.price, title: p.title.slice(0, 170), features: p.features.slice(0, 5).map((f) => f.replace(/\s+/g, " ").slice(0, 200)), ...(prior[p.asin] ? { prior: prior[p.asin] } : {}) })),
  };
  writeFileSync(resolve(outDir, slug + ".json"), JSON.stringify(out, null, 1));
  console.log(`${out.status.padEnd(4)} ${slug}  picks=${picks.length} filtered=${numOk.length} unused=${pool.length}`);
}
