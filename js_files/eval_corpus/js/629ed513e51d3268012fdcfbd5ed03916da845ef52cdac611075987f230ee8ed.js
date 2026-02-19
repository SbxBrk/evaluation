
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = v2.length;
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        (4)[65535][Symbol];
FuzzerInjectionPoint(6);
    } catch(e8) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return -v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3.call(f3, 4, f3, v2, f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);