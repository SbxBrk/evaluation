
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v4 = new ArrayBuffer();
FuzzerInjectionPoint(5);
    const v6 = new DataView(v4);
FuzzerInjectionPoint(6);
    try { v6.getInt8(C0); } catch (e) {}
FuzzerInjectionPoint(7);
    const v8 = (4294967296).toPrecision();
FuzzerInjectionPoint(8);
    return v8 ?? v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();