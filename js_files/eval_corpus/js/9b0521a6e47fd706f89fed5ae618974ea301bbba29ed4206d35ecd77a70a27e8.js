
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {};
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function F10(a12, a13) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        this.g = a13;
FuzzerInjectionPoint(8);
        this.b = Map;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    new F10(32027, 32027);
FuzzerInjectionPoint(11);
    new F10(a7, 4294967296);
FuzzerInjectionPoint(12);
    v4.d = a8;
FuzzerInjectionPoint(13);
    return a7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const t14 = f5.prototype.constructor;
FuzzerInjectionPoint(16);
t14();
FuzzerInjectionPoint(17);
const v19 = f5(Uint32Array, v4, f5);
FuzzerInjectionPoint(18);
const t17 = v19.d;
FuzzerInjectionPoint(19);
t17(v19);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(21);
f5(Uint32Array, 32027, Map);
FuzzerInjectionPoint(22);