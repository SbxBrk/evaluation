
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends F0 {

}
FuzzerInjectionPoint(6);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(7);
    const v8 = { __proto__: C2 };
FuzzerInjectionPoint(8);
    return a6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
gc();
FuzzerInjectionPoint(12);
const v12 = %WasmStruct();