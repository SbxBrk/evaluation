
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v5 = this.constructor;
FuzzerInjectionPoint(4);
    v5.g = v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
    for (const v11 in a10) {
FuzzerInjectionPoint(9);
        a10.hasOwnProperty(v11);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v13 = f7(F0, F0, F0);
FuzzerInjectionPoint(14);
f7(v13, v13, f7);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);