
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Array, {});
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    for (const v5 in v3) {
FuzzerInjectionPoint(4);
        /1abc|def/mui;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);