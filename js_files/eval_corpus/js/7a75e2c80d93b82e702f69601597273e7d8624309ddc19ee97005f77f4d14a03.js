
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f3(a4) {
FuzzerInjectionPoint(7);
        return f2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(this, "e", { configurable: true, enumerable: true, get: f2, set: f3 });
FuzzerInjectionPoint(10);
    this.f = -65536;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f6(a7, a8) {
FuzzerInjectionPoint(13);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(14);
        new F0();
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f6;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v11 = f6(F0, F0);
FuzzerInjectionPoint(19);
const v12 = f6();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(21);
f6(v12, v11);
FuzzerInjectionPoint(22);