
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static 65536;

}
FuzzerInjectionPoint(4);
function f1(a2) {
FuzzerInjectionPoint(5);
    const v3 = { __proto__: a2 };
FuzzerInjectionPoint(6);
    v3[255] = v3;
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(C0);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();