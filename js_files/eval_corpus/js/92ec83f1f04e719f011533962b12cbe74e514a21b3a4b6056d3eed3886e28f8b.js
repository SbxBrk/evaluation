
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends F0 {

}
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(8);
        C3.e |= v9;
FuzzerInjectionPoint(9);
        const v10 = ("55855").repeat();
FuzzerInjectionPoint(10);
        v10.slice(v10);
FuzzerInjectionPoint(11);
        function f12() {
FuzzerInjectionPoint(12);
            return f12;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return C3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);
f5();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(20);
f5();