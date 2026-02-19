
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-Infinity,-1.2677287050728925e+308,0.26674598815677075,2.0];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    v0[7] = 160;
FuzzerInjectionPoint(4);
    const v5 = new ArrayBuffer(160, v0);
FuzzerInjectionPoint(5);
    const v7 = new DataView(v5);
FuzzerInjectionPoint(6);
    let v8;
FuzzerInjectionPoint(7);
    try { v8 = v7.getFloat64(160); } catch (e) {}
FuzzerInjectionPoint(8);
    v8 ?? v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);