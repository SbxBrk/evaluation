
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f7() {
FuzzerInjectionPoint(3);
        return a4;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const t4 = -1.7976931348623157e+308;
FuzzerInjectionPoint(6);
    [Uint32Array,f7,...BigInt64Array] = t4(-1.7976931348623157e+308, a4, Uint32Array, f7);
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f1(-1.7976931348623157e+308, -1.7976931348623157e+308, f1); } catch (e) {}
FuzzerInjectionPoint(10);