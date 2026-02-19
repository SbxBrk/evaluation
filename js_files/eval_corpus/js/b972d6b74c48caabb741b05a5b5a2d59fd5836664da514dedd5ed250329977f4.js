
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
const v3 = %WasmArray();
FuzzerInjectionPoint(7);
const v4 = [-4,-9223372036854775807,65535,-46060,512];
FuzzerInjectionPoint(8);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(9);
    try { a9(C1, 5, v3); } catch (e) {}
FuzzerInjectionPoint(10);
    for (const v11 in a9) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return C1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6(BigUint64Array, v4, f6);