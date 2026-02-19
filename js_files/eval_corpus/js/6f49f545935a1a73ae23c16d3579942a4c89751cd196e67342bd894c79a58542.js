
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = [536870912,4];
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        v3.c = delete v3[v3];
FuzzerInjectionPoint(6);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
            v1[6] |= v5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    } catch(e6) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);