
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(178088607);
FuzzerInjectionPoint(2);
const t1 = Array(65537);
FuzzerInjectionPoint(3);
t1.length %= ("boolean").length;
FuzzerInjectionPoint(4);