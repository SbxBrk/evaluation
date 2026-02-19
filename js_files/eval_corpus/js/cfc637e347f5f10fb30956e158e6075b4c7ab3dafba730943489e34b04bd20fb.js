
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = new Float32Array(129);
FuzzerInjectionPoint(3);
    v4[58];
FuzzerInjectionPoint(4);
    class C6 {

    }
FuzzerInjectionPoint(6);
    function f7() {
FuzzerInjectionPoint(7);
        return C6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v4[8] = Uint32Array;
FuzzerInjectionPoint(10);
    return Uint32Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();