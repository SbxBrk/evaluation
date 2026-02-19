
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
const v2 = [70489053,-9007199254740990,4294967295,9,4294967297,64];
FuzzerInjectionPoint(3);
function F4() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    a7.toString(a8, Uint32Array, 934, a8);
FuzzerInjectionPoint(8);
    return a8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const t9 = f6(F4, f6);
FuzzerInjectionPoint(11);
t9(v1);
FuzzerInjectionPoint(12);
f6(v2);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6(934);
FuzzerInjectionPoint(15);