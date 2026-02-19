
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(178088607);
FuzzerInjectionPoint(2);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v9 = this.constructor;
FuzzerInjectionPoint(5);
    function f10() {
FuzzerInjectionPoint(6);
        return Int8Array;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f10();
FuzzerInjectionPoint(9);
    try { new v9(); } catch (e) {}
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F3(v2, F3, Int8Array, Int8Array);
FuzzerInjectionPoint(12);