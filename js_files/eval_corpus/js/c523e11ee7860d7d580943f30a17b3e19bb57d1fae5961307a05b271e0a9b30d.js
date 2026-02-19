
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [1435715923,1435715923,1435715923,1435715923];
FuzzerInjectionPoint(2);
v2[5] = 1435715923;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        const v5 = v2[v4];
FuzzerInjectionPoint(6);
        v5 ?? v5;
FuzzerInjectionPoint(7);
        v5 << (undefined == v5);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);