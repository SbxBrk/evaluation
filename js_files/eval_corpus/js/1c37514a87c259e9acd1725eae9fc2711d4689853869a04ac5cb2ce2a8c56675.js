
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
C4.valueOf = Array;
FuzzerInjectionPoint(6);
const v10 = new Uint16Array(140);
FuzzerInjectionPoint(7);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(8);
    a12[134] = a12;
FuzzerInjectionPoint(9);
    for (const v15 in a13) {
FuzzerInjectionPoint(10);
        C4[1];
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f17() {
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f11(v10, v10);
FuzzerInjectionPoint(16);
f11(C4, 8n, C4);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(18);
f11(WeakSet, -2147483649, 8n);