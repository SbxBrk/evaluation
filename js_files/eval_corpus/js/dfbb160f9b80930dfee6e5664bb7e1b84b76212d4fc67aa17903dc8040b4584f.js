
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(10);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = [536870912,4];
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        const v5 = v4 + v4;
FuzzerInjectionPoint(6);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
            v2[6] |= v6;
FuzzerInjectionPoint(8);
            v2.set(v4, v5);
FuzzerInjectionPoint(9);
            v6--;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    } catch(e9) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);