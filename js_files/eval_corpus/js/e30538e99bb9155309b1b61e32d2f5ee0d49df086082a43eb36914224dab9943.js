
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741824,-1,-2147483649];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v5 = new Uint32Array(268435456);
FuzzerInjectionPoint(4);
    for (const v6 in v5) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(Math, Symbol.iterator, { configurable: true, value: f3 });
FuzzerInjectionPoint(9);
try { Math.exp(-5.918996314904348, ...v0, ...Math); } catch (e) {}
FuzzerInjectionPoint(10);