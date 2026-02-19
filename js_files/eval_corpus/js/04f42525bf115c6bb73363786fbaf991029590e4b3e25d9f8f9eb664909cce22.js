
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v4 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    a6.BYTES_PER_ELEMENT = a6;
FuzzerInjectionPoint(6);
    a7[1] = a7;
FuzzerInjectionPoint(7);
    const v9 = [-1.0];
FuzzerInjectionPoint(8);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(9);
        a11.pop();
FuzzerInjectionPoint(10);
        a11.g = Array;
FuzzerInjectionPoint(11);
        return a11;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f10(v4);
FuzzerInjectionPoint(14);
    f10(v9);
FuzzerInjectionPoint(15);
    return a6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f5(v4, -498907112);
FuzzerInjectionPoint(18);
f5(Uint8Array, C2);
FuzzerInjectionPoint(19);
f5(Uint8Array, v4);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(21);
f5(v4, Uint8Array);