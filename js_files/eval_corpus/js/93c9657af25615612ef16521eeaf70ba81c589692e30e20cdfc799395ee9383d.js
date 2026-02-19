
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v4 = constructor(WeakSet, f2, f2, WeakSet, constructor);
FuzzerInjectionPoint(3);
    v4.parseInt(undefined, WeakSet);
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
const v8 = f2();
FuzzerInjectionPoint(10);
try { v8.createExternalizableString(); } catch (e) {}
FuzzerInjectionPoint(11);