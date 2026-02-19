
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        let v3 = -(v1++);
FuzzerInjectionPoint(4);
        v3--;
FuzzerInjectionPoint(5);
        v3 * v3;
FuzzerInjectionPoint(6);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const t9 = f0();
FuzzerInjectionPoint(12);
t9();
FuzzerInjectionPoint(13);