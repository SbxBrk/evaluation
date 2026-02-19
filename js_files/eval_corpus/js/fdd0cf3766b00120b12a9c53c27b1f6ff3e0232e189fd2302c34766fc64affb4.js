
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v3 = new BigUint64Array();
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    a6[2253];
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5(v1);
FuzzerInjectionPoint(10);
f5(v3);
FuzzerInjectionPoint(11);
f5(C4);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(13);
f5(C4);