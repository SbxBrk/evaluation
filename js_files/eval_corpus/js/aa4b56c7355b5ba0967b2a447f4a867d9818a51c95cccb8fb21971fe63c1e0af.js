
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v7 = {

        __proto__: v1,

        next() {
FuzzerInjectionPoint(6);
            return this;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f2();
FuzzerInjectionPoint(12);
const v9 = f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(v1, v8, v9);
FuzzerInjectionPoint(15);
gc();