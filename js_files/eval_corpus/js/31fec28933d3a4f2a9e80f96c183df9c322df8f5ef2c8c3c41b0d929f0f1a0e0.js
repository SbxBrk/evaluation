
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v2 = -v1;
FuzzerInjectionPoint(4);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(5);
        const v3 = [v2,v2,v2,v2];
FuzzerInjectionPoint(6);
        try { v3(v2); } catch (e) {}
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