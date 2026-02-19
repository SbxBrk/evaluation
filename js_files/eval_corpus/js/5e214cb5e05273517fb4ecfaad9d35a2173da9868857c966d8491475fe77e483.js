
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v2 = 10000;
FuzzerInjectionPoint(4);
    const v4 = -65537 / v2;
FuzzerInjectionPoint(5);
    ++v2;
FuzzerInjectionPoint(6);
    v4 || v0;
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);