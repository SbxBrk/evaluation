
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("63515").constructor.fromCodePoint("63515").padStart("63515");
FuzzerInjectionPoint(2);
try { JSON.parse(v3); } catch (e) {}
FuzzerInjectionPoint(3);