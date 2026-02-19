
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    function f3(a4) {
FuzzerInjectionPoint(6);
        v1.__proto__ = {};
FuzzerInjectionPoint(7);
        return C0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3.e = C0;
FuzzerInjectionPoint(10);
    return f3(C0);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2.prototype.constructor();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();