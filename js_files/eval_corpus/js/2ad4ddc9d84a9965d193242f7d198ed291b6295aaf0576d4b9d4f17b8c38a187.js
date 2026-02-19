
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(3272, 3272);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    ([3272,3272,3272]).push(3272);
FuzzerInjectionPoint(4);
    v2.byteOffset |= 3272;
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C6 extends f3 {

}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
new C6();