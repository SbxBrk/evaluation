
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
    const v6 = C2 && 4;
FuzzerInjectionPoint(9);
    Math.random();
FuzzerInjectionPoint(10);
    ++C2;
FuzzerInjectionPoint(11);
    Math.log2(v6);
FuzzerInjectionPoint(12);
    Math.expm1(C2);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%PrepareFunctionForOptimization(f3);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();