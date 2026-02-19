
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 3;
FuzzerInjectionPoint(2);
const v1 = --v0;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    for (let i5 = 0, i6 = v1;

        i6;

        (() => {
FuzzerInjectionPoint(7);
            const v9 = v0 / i6;
FuzzerInjectionPoint(8);
            const v10 = --i6;
FuzzerInjectionPoint(9);
            v10 | v9;
FuzzerInjectionPoint(10);
            const v13 = new Int32Array(v10, a3, a3);
FuzzerInjectionPoint(11);
            v13[8] = v13;
FuzzerInjectionPoint(12);
        })()) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2(v1);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2(f2);