
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    JSON.toJSON = -571.8939672710521;
FuzzerInjectionPoint(4);
    JSON.parse(JSON.stringify(JSON));
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0(F0, F0, F0);
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);