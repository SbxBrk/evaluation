
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        v1 * v1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f3() {
FuzzerInjectionPoint(8);
    ([-298.8704192391332,5.507010338406708,0.22414142035031925,-4.0,0.8602341021784592,1000000000000.0,-1e-15]).forEach(f0);
FuzzerInjectionPoint(9);
    return f3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
const v7 = f3();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(v7);
FuzzerInjectionPoint(14);
v7();
FuzzerInjectionPoint(15);