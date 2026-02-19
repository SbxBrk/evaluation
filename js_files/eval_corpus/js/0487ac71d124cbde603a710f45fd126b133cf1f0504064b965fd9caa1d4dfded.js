
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    Object.defineProperty(5, "h", { writable: true, set: f2 });
FuzzerInjectionPoint(3);
    return Int32Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(Int32Array, 0, { get: f2 });
FuzzerInjectionPoint(6);
try { new Int32Array(Int32Array); } catch (e) {}
FuzzerInjectionPoint(7);