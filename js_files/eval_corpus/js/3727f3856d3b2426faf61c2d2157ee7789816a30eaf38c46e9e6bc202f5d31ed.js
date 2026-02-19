
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Float32Array.toString = f1;
FuzzerInjectionPoint(6);
function f4() {
FuzzerInjectionPoint(7);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C9 {

        [C0] = f5;

        static [Float32Array] = f4;

    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(17);
f4();