
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f6(a7) {
FuzzerInjectionPoint(3);
        a7.g = a7;
FuzzerInjectionPoint(4);
        return a4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f6(f1);
FuzzerInjectionPoint(7);
    Array(BigInt64Array).map(f6);
FuzzerInjectionPoint(8);
    return BigInt64Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C11 extends f1 {

}
FuzzerInjectionPoint(12);
const v12 = new C11();
FuzzerInjectionPoint(13);
const v13 = new C11();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(v12, v13, f1);