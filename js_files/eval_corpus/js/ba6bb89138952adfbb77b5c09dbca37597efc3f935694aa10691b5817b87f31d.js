
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(3349, 3349, 3349);
FuzzerInjectionPoint(2);
function f6(a7) {
FuzzerInjectionPoint(3);
    const v10 = {

        n(a9) {
FuzzerInjectionPoint(5);
            return Uint8ClampedArray;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    const v14 = [v3["fill"](2.2250738585072014e-308, 3349, -4294967295),"fill"];
FuzzerInjectionPoint(9);
    Reflect.apply(v10.n, Uint8ClampedArray, v14);
FuzzerInjectionPoint(10);
    return v14;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6(f6(f6));
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6();