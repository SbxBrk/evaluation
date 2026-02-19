
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = {};
FuzzerInjectionPoint(5);
Object.defineProperty(v2, "defineProperty", { writable: true, value: f0 });
FuzzerInjectionPoint(6);
const v4 = new Proxy(BigInt64Array, v2);
FuzzerInjectionPoint(7);
try { Object.seal(v4); } catch (e) {}
FuzzerInjectionPoint(8);