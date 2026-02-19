
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    const t1 = (-2147483647n)[-4294967296n];
FuzzerInjectionPoint(3);
    t1.length = 9;
FuzzerInjectionPoint(4);
    return -4294967296n;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7) {
FuzzerInjectionPoint(7);
    return a7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(Float32Array, 1, { configurable: true, enumerable: true, get: f3, set: f6 });
FuzzerInjectionPoint(10);
try { new Float32Array(Float32Array); } catch (e) {}
FuzzerInjectionPoint(11);