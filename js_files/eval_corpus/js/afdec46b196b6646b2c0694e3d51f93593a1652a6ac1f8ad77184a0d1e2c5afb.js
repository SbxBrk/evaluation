
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new F0();
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C8 extends f7 {

}
FuzzerInjectionPoint(10);
function f9() {
FuzzerInjectionPoint(11);
    C8.__proto__ = v6;
FuzzerInjectionPoint(12);
    return F0 instanceof C8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f9();
FuzzerInjectionPoint(15);
f9();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(17);
f9();