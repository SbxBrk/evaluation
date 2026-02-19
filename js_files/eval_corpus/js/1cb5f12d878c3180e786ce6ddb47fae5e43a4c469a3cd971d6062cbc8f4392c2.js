
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Yabc|def|ghio*/mdgi;
FuzzerInjectionPoint(2);
const v1 = /US3f(\1a)/sgi;
FuzzerInjectionPoint(3);
const v5 = {

    set g(a4) {
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v5.a = -268435456n;
FuzzerInjectionPoint(8);
v5.c = v0;
FuzzerInjectionPoint(9);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(10);
    let {...v10} = v5;
FuzzerInjectionPoint(11);
    v10[Symbol.toStringTag] = v1;
FuzzerInjectionPoint(12);
    Object.defineProperty(v10, "e", { writable: true, configurable: true, enumerable: true, value: v10 });
FuzzerInjectionPoint(13);
    return v10;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(18);
f6(v5, f6, v0);