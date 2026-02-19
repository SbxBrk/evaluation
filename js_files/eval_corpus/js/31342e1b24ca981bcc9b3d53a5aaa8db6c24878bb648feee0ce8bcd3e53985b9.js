
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new SharedArrayBuffer();
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = new ArrayBuffer();
FuzzerInjectionPoint(4);
    v6.transfer.apply(v1);
FuzzerInjectionPoint(5);
    return SharedArrayBuffer;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f2(f2, v1); } catch (e) {}
FuzzerInjectionPoint(8);