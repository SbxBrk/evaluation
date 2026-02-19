
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /i/miy;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3,v4] = "Zsp2";
FuzzerInjectionPoint(4);
    v1[v3];
FuzzerInjectionPoint(5);
    return "Zsp2";
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);