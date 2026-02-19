
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(2014);
FuzzerInjectionPoint(2);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f9() {
FuzzerInjectionPoint(5);
        this.Atomics.notify(v2);
FuzzerInjectionPoint(6);
        return this;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f9();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F3(v2, BigInt64Array, v2, F3);
FuzzerInjectionPoint(11);