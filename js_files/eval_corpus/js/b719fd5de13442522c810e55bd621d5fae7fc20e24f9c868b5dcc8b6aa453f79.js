
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -4;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v7 = (a5 >>> a5) > v0;
FuzzerInjectionPoint(5);
    const v8 = v7 || v7;
FuzzerInjectionPoint(6);
    return v8 && v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f2.prototype;
FuzzerInjectionPoint(9);
const v11 = v10.constructor;
FuzzerInjectionPoint(10);
f2(v10, v11(v11, v11, v11, v0), v1);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);