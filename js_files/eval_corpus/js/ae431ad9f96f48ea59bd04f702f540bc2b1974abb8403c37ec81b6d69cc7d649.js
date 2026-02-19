
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    new Date(41803, 41803, a5, a5, -2.0, -2.0);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F3(-490757.93259586574);
FuzzerInjectionPoint(6);