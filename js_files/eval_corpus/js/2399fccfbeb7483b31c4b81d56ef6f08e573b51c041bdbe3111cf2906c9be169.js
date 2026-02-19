
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float32Array.toString = Symbol;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    class C3 {

        static [Float32Array] = f2;

    }
FuzzerInjectionPoint(6);
    return Float32Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();