
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return -6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C3 {

}
FuzzerInjectionPoint(8);
C3.valueOf = f2;
FuzzerInjectionPoint(9);
function f4() {
FuzzerInjectionPoint(10);
    Math.expm1(!(!(++C3)));
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();