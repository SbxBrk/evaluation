
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    Int16Array.e = Int16Array;
FuzzerInjectionPoint(3);
    const v5 = new Int16Array(7);
FuzzerInjectionPoint(4);
    v5[6];
FuzzerInjectionPoint(5);
    const v7 = new BigUint64Array();
FuzzerInjectionPoint(6);
    v7.some(Float32Array);
FuzzerInjectionPoint(7);
    let v9;
FuzzerInjectionPoint(8);
    try { v9 = v7.copyWithin(); } catch (e) {}
FuzzerInjectionPoint(9);
    v9.entries();
FuzzerInjectionPoint(10);
    try { v9.findIndex(); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);