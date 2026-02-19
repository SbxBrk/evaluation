
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = delete f1.f;
FuzzerInjectionPoint(3);
    370092184 in v2;
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    return Int32Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(Int32Array, "raw", { configurable: true, get: f1, set: f5 });
FuzzerInjectionPoint(10);
const v8 = ("63515").constructor;
FuzzerInjectionPoint(11);
try { v8.raw(Int32Array); } catch (e) {}
FuzzerInjectionPoint(12);