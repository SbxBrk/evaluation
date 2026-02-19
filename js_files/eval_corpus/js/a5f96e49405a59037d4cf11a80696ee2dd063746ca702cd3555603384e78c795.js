
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
const v2 = v1.getUTCHours();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v6 = new Int8Array(5);
FuzzerInjectionPoint(5);
    const v7 = v6[3];
FuzzerInjectionPoint(6);
    v7 >= v2;
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);