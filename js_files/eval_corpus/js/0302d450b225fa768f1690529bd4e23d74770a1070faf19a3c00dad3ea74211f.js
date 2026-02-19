
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = Symbol();
FuzzerInjectionPoint(3);
    const t2 = ("toTimeString").constructor;
FuzzerInjectionPoint(4);
    t2(v3);
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f7(a8) {
FuzzerInjectionPoint(8);
    return Uint32Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(Uint32Array, Symbol.toPrimitive, { configurable: true, get: f1, set: f7 });
FuzzerInjectionPoint(11);
try { (4294967296).toString(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(12);