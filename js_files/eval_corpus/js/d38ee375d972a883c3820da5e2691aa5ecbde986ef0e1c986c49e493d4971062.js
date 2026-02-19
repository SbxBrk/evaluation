
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmStruct();
FuzzerInjectionPoint(2);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f7() {
FuzzerInjectionPoint(5);
        return this.console.trace();
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f7.call();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F1(v0);
FuzzerInjectionPoint(10);