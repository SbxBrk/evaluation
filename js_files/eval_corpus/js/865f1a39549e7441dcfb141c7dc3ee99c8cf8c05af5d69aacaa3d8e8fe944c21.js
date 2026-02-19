
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(F2, Symbol.hasInstance, { value: 1477018915 });
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        Int8Array instanceof F2;
FuzzerInjectionPoint(8);
    } catch(e9) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return 1477018915;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(15);
f7();
FuzzerInjectionPoint(16);