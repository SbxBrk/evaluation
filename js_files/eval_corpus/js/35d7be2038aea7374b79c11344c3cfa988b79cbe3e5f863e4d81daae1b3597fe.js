
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    #a = 3;

}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v6 = new C2(f3);
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(f3, f3);
FuzzerInjectionPoint(9);
const v8 = f3(3, C2);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(v8, f3);