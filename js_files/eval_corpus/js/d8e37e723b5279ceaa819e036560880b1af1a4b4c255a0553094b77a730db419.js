
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [32999,-9,-536870912,268435441];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function F8(a10, a11) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        a11[0];
FuzzerInjectionPoint(6);
        this.g = Map;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { F8.call(v0); } catch (e) {}
FuzzerInjectionPoint(9);
    new F8(undefined, "X");
FuzzerInjectionPoint(10);
    return undefined;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
const v16 = f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(v16, v0, f1);
FuzzerInjectionPoint(16);