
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
const v4 = Symbol.toPrimitive;
FuzzerInjectionPoint(7);
C2[v4] = f1;
FuzzerInjectionPoint(8);
function f5() {
FuzzerInjectionPoint(9);
    const v6 = ++C2;
FuzzerInjectionPoint(10);
    try {
FuzzerInjectionPoint(11);
        DataView();
FuzzerInjectionPoint(12);
    } catch(e9) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    (-2444n).toLocaleString(-2444n, !(!v6));
FuzzerInjectionPoint(15);
    return v4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);
f5();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(20);
f5();