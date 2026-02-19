
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return 10;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [f0];
FuzzerInjectionPoint(5);
const v3 = [f0,f0,f0,f0,f0];
FuzzerInjectionPoint(6);
Object.defineProperty(v3, "toString", { configurable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(7);
v2.includes(v2, v3);
FuzzerInjectionPoint(8);