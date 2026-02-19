
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
const t1 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(3);
let v7 = t1().formatRange(v1, v1);
FuzzerInjectionPoint(4);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
    v7 ??= Uint8ClampedArray;
FuzzerInjectionPoint(6);
    return constructor;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f8();
FuzzerInjectionPoint(9);
f8();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(11);
f8();
FuzzerInjectionPoint(12);