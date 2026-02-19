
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
    const v3 = f2();
FuzzerInjectionPoint(7);
    v3.unescape(v3.encodeURI(v3));
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F0();
FuzzerInjectionPoint(10);