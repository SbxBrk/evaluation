
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new WeakMap();
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        return this.console.trace();
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f6(-4294967297);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4.call(-2972n);
FuzzerInjectionPoint(9);
f4(v3);
FuzzerInjectionPoint(10);