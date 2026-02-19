
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-Infinity];
FuzzerInjectionPoint(2);
const v2 = [v1];
FuzzerInjectionPoint(3);
const v3 = [v2,v2,v1];
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    for (let [v5,v6,v7] of v3) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);