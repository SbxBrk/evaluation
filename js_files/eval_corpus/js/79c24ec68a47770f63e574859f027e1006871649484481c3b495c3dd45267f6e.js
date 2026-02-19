
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
class C2 extends C1 {

}
FuzzerInjectionPoint(7);
function f3() {
FuzzerInjectionPoint(8);
    const v5 = C2 && 4;
FuzzerInjectionPoint(9);
    v5 & v5;
FuzzerInjectionPoint(10);
    ++C2;
FuzzerInjectionPoint(11);
    return f3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%PrepareFunctionForOptimization(f3);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();