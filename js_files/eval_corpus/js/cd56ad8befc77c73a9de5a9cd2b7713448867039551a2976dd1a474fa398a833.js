
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return a1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f5(a6) {
FuzzerInjectionPoint(6);
        return f5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(a1, Symbol, { writable: true, get: f4, set: f5 });
FuzzerInjectionPoint(9);
    return a3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
v8.next(v8).catch(f0);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);