
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = v2[185];
FuzzerInjectionPoint(4);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(5);
        const v14 = {

            toString(a10, a11, a12, a13) {
FuzzerInjectionPoint(7);
                return a11;
FuzzerInjectionPoint(8);
            },

        };
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return (v7 ^ v7) ^ v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v17 = f3(3916, f3, 3916);
FuzzerInjectionPoint(14);
const v18 = f3();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
f3(v18, BigUint64Array, v17);