
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v3 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    a6[1] = a6;
FuzzerInjectionPoint(6);
    const v8 = [-1.0];
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
        a10.pop(a7);
FuzzerInjectionPoint(9);
        a10.g = Array;
FuzzerInjectionPoint(10);
        return Array;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f9(v3);
FuzzerInjectionPoint(13);
    f9(v8);
FuzzerInjectionPoint(14);
    return v3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4(Uint8Array, C1);
FuzzerInjectionPoint(17);
f4(Uint8Array, v3);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(19);
f4(v3, Uint8Array);