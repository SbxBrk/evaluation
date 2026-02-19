
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 10;
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    let v3 = -1;
FuzzerInjectionPoint(4);
    const v4 = v3--;
FuzzerInjectionPoint(5);
    const v5 = v0++;
FuzzerInjectionPoint(6);
    a2 / ((v5 + v5) % v3);
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(v0);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);