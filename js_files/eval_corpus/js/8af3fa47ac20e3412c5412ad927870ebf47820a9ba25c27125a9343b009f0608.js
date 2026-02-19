
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = new Proxy(F1, Reflect);
FuzzerInjectionPoint(4);
    function f8() {
FuzzerInjectionPoint(5);
        return Reflect;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(v7, "h", { enumerable: true, get: f8, set: F1 });
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = new F1(F1, Reflect, Reflect);
FuzzerInjectionPoint(10);
const v10 = v9.constructor;
FuzzerInjectionPoint(11);
try { new v10(); } catch (e) {}
FuzzerInjectionPoint(12);