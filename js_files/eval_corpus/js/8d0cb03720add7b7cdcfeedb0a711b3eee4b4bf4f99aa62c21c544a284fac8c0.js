
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-65535,-65536,15,-4096,-9223372036854775808,1073741823,-39861,8,-50702,39914];
FuzzerInjectionPoint(2);
function f5(a6, a7) {
FuzzerInjectionPoint(3);
    return Reflect.construct(WeakSet, [1e-15], BigInt64Array);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(BigInt64Array, Symbol.iterator, { configurable: true, value: f5 });
FuzzerInjectionPoint(6);
try { v3.map(-1000000000000.0, ...BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(7);