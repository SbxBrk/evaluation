
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 0;
FuzzerInjectionPoint(3);
    let v2 = v1 >> v1;
FuzzerInjectionPoint(4);
    while (v1 < 2) {
FuzzerInjectionPoint(5);
        v1++;
FuzzerInjectionPoint(6);
        v2--;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);