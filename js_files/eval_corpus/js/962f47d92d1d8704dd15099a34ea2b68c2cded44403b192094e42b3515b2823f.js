
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = "slice";
FuzzerInjectionPoint(2);
const v1 = delete t0[8];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2[Symbol.iterator] = v1;
FuzzerInjectionPoint(7);
const v5 = [-1000000000.0,5.0,1.0,-Infinity,0.0,0.32442801593851056];
FuzzerInjectionPoint(8);
function f6(a7, a8) {
FuzzerInjectionPoint(9);
    let v9;
FuzzerInjectionPoint(10);
    try { v9 = f2(a7, ...v5, ...f2); } catch (e) {}
FuzzerInjectionPoint(11);
    return v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6(f6, "slice");
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);