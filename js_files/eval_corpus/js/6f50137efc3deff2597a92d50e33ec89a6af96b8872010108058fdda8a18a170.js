
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = BigUint64Array.length;
FuzzerInjectionPoint(3);
    v2 >> v2;
FuzzerInjectionPoint(4);
    const v6 = new SharedArrayBuffer(512);
FuzzerInjectionPoint(5);
    const v8 = new DataView(v6);
FuzzerInjectionPoint(6);
    v8.setInt16();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1.constructor;
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);