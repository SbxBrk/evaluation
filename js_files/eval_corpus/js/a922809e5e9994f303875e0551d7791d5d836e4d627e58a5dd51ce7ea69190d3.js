
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(1000);
FuzzerInjectionPoint(2);
const v3 = v2[968];
FuzzerInjectionPoint(3);
function F4(a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(F4, Symbol.hasInstance, { value: v3 });
FuzzerInjectionPoint(7);
function f9() {
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        F4 instanceof F4;
FuzzerInjectionPoint(10);
    } catch(e11) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f9();
FuzzerInjectionPoint(15);
f9();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(17);
f9();
FuzzerInjectionPoint(18);