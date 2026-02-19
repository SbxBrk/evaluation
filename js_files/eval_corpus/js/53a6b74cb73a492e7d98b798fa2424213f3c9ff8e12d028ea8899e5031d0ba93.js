
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = ("63515").constructor.fromCodePoint("63515");
FuzzerInjectionPoint(3);
    return v3.match(v3);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0.call();
FuzzerInjectionPoint(6);