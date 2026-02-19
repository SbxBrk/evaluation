
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-256,-65535,10000,-59064,-57438,1497300954,-5,-9223372036854775808];
FuzzerInjectionPoint(2);
Object.defineProperty(Math, "maximumSignificantDigits", { writable: true, configurable: true, enumerable: true, value: ([536870912,4])[1] });
FuzzerInjectionPoint(3);
v0.toLocaleString(undefined, Math);
FuzzerInjectionPoint(4);