
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a4;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = f0(f0, f0, f0, f0);
FuzzerInjectionPoint(5);
const v6 = {};
FuzzerInjectionPoint(6);
v6.c = v5;
FuzzerInjectionPoint(7);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
    let {...v11} = v6;
FuzzerInjectionPoint(9);
    return v11.c;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f7(f0, f7(), v6);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);