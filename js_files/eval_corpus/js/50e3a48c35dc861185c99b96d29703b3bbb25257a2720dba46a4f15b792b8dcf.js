
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = ~/W/dsgi;
FuzzerInjectionPoint(3);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(4);
    const v6 = v3 * (undefined & undefined);
FuzzerInjectionPoint(5);
    class C7 {

    }
FuzzerInjectionPoint(7);
    15 / v6;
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