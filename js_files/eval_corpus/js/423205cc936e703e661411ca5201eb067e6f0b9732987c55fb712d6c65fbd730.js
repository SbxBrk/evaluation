
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = typeof f0;
FuzzerInjectionPoint(4);
        const v4 = v2 === "v8sx";
FuzzerInjectionPoint(5);
        v4 || v4;
FuzzerInjectionPoint(6);
        v2[-2];
FuzzerInjectionPoint(7);
        return f0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const t12 = f0();
FuzzerInjectionPoint(14);
t12();
FuzzerInjectionPoint(15);