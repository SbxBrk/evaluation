
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array(Uint32Array, Uint32Array, Uint32Array);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    ({"byteOffset":Int16Array,"f":C3,"length":C3,} = v1);
FuzzerInjectionPoint(6);
    const v6 = !(!C3);
FuzzerInjectionPoint(7);
    v6 && v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
f4();