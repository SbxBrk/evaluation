
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 809;
FuzzerInjectionPoint(2);
++v0;
FuzzerInjectionPoint(3);
const v4 = new Uint8Array();
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    const v7 = {};
FuzzerInjectionPoint(6);
    v7.c = v7;
FuzzerInjectionPoint(7);
    v7.f = v7;
FuzzerInjectionPoint(8);
    const v8 = v4[v0];
FuzzerInjectionPoint(9);
    try { v8(); } catch (e) {}
FuzzerInjectionPoint(10);
    function f11() {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f12(a13) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    Object.defineProperty(this, 10, { configurable: true, enumerable: true, get: f11, set: f12 });
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(19);
f5();
FuzzerInjectionPoint(20);