
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2.2250738585072014e-308;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        const v4 = { 65536: f2 };
FuzzerInjectionPoint(5);
        return f2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f2(f2);
FuzzerInjectionPoint(8);
    let v7 = 13;
FuzzerInjectionPoint(9);
    const v8 = v7--;
FuzzerInjectionPoint(10);
    with (5) {
FuzzerInjectionPoint(11);
        v0 -= v7;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);