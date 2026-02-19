
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = f0.bind(f0, f0);
FuzzerInjectionPoint(5);
("63515").constructor.fromCodePoint("63515").localeCompare(v1);
FuzzerInjectionPoint(6);