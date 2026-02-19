
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
        return a5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4.d = f4;
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = Symbol.iterator;
FuzzerInjectionPoint(11);
C0[v7] = f1;
FuzzerInjectionPoint(12);
function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(13);
    return C0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v13 = f8(C0, Symbol, f1, f1);
FuzzerInjectionPoint(16);
function f14() {
FuzzerInjectionPoint(17);
    try { Math.exp(-5.918996314904348, ...v13, ...Math); } catch (e) {}
FuzzerInjectionPoint(18);
    return v7;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f14();
FuzzerInjectionPoint(21);
f14();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(23);
f14();