
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    #o(a4, a5, a6) {
FuzzerInjectionPoint(3);
    }

    b = 16;

}
FuzzerInjectionPoint(6);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
    new C2();
FuzzerInjectionPoint(8);
    return Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f7();
FuzzerInjectionPoint(11);
f7(v12, v12, 16);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(13);
f7();