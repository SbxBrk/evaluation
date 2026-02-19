
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    let v3 = undefined;
FuzzerInjectionPoint(5);
    v3 = 13;
FuzzerInjectionPoint(6);
    const v5 = new ArrayBuffer();
FuzzerInjectionPoint(7);
    const v7 = new DataView(v5);
FuzzerInjectionPoint(8);
    try { v7.getInt32(); } catch (e) {}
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
FuzzerInjectionPoint(14);