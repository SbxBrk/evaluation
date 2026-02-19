
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v2 = v1++;
FuzzerInjectionPoint(4);
        (v2 - v2) * -v2;
FuzzerInjectionPoint(5);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
const t8 = f0();
FuzzerInjectionPoint(11);
t8();
FuzzerInjectionPoint(12);