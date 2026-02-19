
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-6.420247851520364]).toLocaleString();
FuzzerInjectionPoint(2);
try { ("b").localeCompare("padEnd", v1); } catch (e) {}
FuzzerInjectionPoint(3);