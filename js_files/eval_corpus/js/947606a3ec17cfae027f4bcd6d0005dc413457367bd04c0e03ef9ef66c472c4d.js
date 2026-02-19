
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { ..."match" };
FuzzerInjectionPoint(2);
function F3(a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f7(a8) {
FuzzerInjectionPoint(5);
        return a8;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(a6, 4, { set: f7 });
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F3(-9223372036854775807, v1);
FuzzerInjectionPoint(10);