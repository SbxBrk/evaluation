
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    JSON.toJSON = -571.8939672710521;
FuzzerInjectionPoint(4);
    JSON.parse(JSON.stringify(JSON), Array);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F1();
FuzzerInjectionPoint(7);