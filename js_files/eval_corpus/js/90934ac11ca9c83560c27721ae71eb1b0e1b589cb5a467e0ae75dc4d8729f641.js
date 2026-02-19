
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { ..."23697" };
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        const v4 = v1[v3];
FuzzerInjectionPoint(5);
        v4 + v4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return "23697";
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);