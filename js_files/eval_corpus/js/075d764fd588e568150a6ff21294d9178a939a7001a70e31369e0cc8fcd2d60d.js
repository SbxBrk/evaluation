
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
        a6 | a6;
FuzzerInjectionPoint(6);
        return arguments;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4(Float64Array, C0);
FuzzerInjectionPoint(9);
    f4(BigInt64Array);
FuzzerInjectionPoint(10);
    return f4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();