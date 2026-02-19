
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.9015264965654203,-2.922221640678111,0.407464917657572,-766.3158356757958,1.6094815176820513e+308,5.0,405.8531102702484];
FuzzerInjectionPoint(2);
const v4 = constructor.caller;
FuzzerInjectionPoint(3);
const t0 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(4);
const v9 = t0().formatRangeToParts(8, v4);
FuzzerInjectionPoint(5);
JSON.stringify({ type: v0, ["name"]: v9 });
FuzzerInjectionPoint(6);