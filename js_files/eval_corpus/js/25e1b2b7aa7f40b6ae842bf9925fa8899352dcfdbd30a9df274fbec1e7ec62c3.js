
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        return this;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2().unescape(f2);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);