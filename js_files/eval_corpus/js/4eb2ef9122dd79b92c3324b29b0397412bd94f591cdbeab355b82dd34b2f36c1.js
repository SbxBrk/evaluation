
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C5 {

}
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    try { Array(); } catch (e) {}
FuzzerInjectionPoint(7);
    class C15 {

        [C5] = f9;

        static [Float32Array] = f8;

    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f8();
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(15);
f8();