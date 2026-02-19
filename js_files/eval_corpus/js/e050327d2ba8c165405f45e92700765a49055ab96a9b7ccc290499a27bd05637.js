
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
C2.valueOf = f1;
FuzzerInjectionPoint(7);
function f3() {
FuzzerInjectionPoint(8);
    const v6 = !(!(++C2));
FuzzerInjectionPoint(9);
    (-2444n).toLocaleString(-2444n, v6, -2444n, -2444n).substring(v6);
FuzzerInjectionPoint(10);
    return C2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();