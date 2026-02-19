
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    ({"byteOffset":Int32Array,"length":a5,} = v1);
FuzzerInjectionPoint(6);
    C3.a;
FuzzerInjectionPoint(7);
    return Int32Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = f4();
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
f4(v7);