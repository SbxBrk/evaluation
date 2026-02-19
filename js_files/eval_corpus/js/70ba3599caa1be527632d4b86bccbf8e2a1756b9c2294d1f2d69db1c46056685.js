
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.0,1000000.0,889289.1936996041];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = `4294967295${647512162n}1073741824`;
FuzzerInjectionPoint(4);
    for (const v4 of v0) {
FuzzerInjectionPoint(5);
        Array(3297);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v3.sub(v3, 647512162n, v3, v0, f1);
FuzzerInjectionPoint(8);
    return v0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);