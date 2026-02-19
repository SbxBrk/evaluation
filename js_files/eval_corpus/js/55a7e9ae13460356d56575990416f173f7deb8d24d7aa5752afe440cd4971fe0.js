
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.WebAssembly;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    Object.defineProperty(Float32Array, "h", { writable: true, configurable: true, enumerable: true, get: f3 });
FuzzerInjectionPoint(4);
    return this;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f4(a5) {
FuzzerInjectionPoint(7);
    return a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v2, "parameters", { get: f3, set: f4 });
FuzzerInjectionPoint(10);
const v6 = v2.Function;
FuzzerInjectionPoint(11);
try { new v6(v2); } catch (e) {}
FuzzerInjectionPoint(12);