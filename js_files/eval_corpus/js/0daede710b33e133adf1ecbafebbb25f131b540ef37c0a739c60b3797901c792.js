
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 306.2718264872601;
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    if (a3) {
FuzzerInjectionPoint(6);
        v0 = C1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v6 = f2();
FuzzerInjectionPoint(11);
const v7 = f2();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2(v7, v6, f2);