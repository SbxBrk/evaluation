
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -6;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
C2[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    (-2444n).toLocaleString(-2444n, !(!(++C2)));
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(13);
f5();