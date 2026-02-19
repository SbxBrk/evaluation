
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
Object.defineProperty(WeakSet, "getOwnPropertyDescriptor", { writable: true, configurable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(4);
const v4 = new Proxy(BigInt64Array, WeakSet);
FuzzerInjectionPoint(5);
try { Object.getOwnPropertyDescriptors(v4); } catch (e) {}
FuzzerInjectionPoint(6);