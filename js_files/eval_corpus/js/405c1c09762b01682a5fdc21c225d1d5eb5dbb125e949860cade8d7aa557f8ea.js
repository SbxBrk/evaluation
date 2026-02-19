
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    a4.d = a4;
FuzzerInjectionPoint(6);
    return a4[2253];
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(v1);
FuzzerInjectionPoint(9);
f3(C2);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(C2);