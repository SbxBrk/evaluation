
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new F0(F0);
FuzzerInjectionPoint(5);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    function f10(a11) {
FuzzerInjectionPoint(8);
        let v14;
FuzzerInjectionPoint(9);
        try { v14 = Reflect.construct(v3, arguments); } catch (e) {}
FuzzerInjectionPoint(10);
        return v14;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f10(f10);
FuzzerInjectionPoint(13);
    f10();
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(15);
    f10();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F4(F0, F0, v3, v3);
FuzzerInjectionPoint(18);