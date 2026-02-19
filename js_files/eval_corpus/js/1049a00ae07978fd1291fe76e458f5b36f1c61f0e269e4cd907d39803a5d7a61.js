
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
        return a4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f9(a10) {
FuzzerInjectionPoint(8);
        return a10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    Object.defineProperty(v7, "h", { enumerable: true, get: f8, set: f9 });
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = new F1();
FuzzerInjectionPoint(13);
const v12 = v11.constructor;
FuzzerInjectionPoint(14);
try { new v12(F1, F1, Reflect, v12); } catch (e) {}
FuzzerInjectionPoint(15);