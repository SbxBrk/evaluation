
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

    constructor(a4) {
FuzzerInjectionPoint(6);
        const v7 = new Proxy(a4, {});
FuzzerInjectionPoint(7);
        v7.hasOwnProperty(Proxy, C2);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C2(F0);
FuzzerInjectionPoint(11);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(12);
    ({}).constructor.is(a12, a13);
FuzzerInjectionPoint(13);
    return a13;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f10();
FuzzerInjectionPoint(16);
f10();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(18);
f10();