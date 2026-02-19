
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,0.11092728968980459,-2.0];
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v10 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(4);
    v10 | v10;
FuzzerInjectionPoint(5);
    let v12 = a4 ?? a4;
FuzzerInjectionPoint(6);
    v12--;
FuzzerInjectionPoint(7);
    const v17 = {

        [a4](a15, a16) {
FuzzerInjectionPoint(9);
        },

        b: v0,

        108: Uint16Array,

        e: v10,

    };
FuzzerInjectionPoint(14);
    return v0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
const v19 = f3();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(19);
f3(f3, v19, v0);