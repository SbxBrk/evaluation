
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -1000.0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = {};
FuzzerInjectionPoint(5);
v2.defineProperty = f1;
FuzzerInjectionPoint(6);
const v4 = new Proxy(f1, v2);
FuzzerInjectionPoint(7);
Object.defineProperty(v4, "f", { configurable: true, enumerable: true, set: f1 });
FuzzerInjectionPoint(8);