
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return this.Collator(f1, this, this, this);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    return f4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Uint32Array, 0, { enumerable: true, get: f1, set: f4 });
FuzzerInjectionPoint(8);
try { new BigInt64Array(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(9);