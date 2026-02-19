
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        eval(239);
FuzzerInjectionPoint(4);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(5);
        const v6 = (v2 & v2) >>> 239;
FuzzerInjectionPoint(6);
        v6 - v6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
const t9 = f1();
FuzzerInjectionPoint(12);
t9();
FuzzerInjectionPoint(13);