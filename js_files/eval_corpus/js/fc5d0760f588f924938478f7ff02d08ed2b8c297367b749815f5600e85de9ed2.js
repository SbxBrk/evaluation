
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5.790757339878815e+307];
FuzzerInjectionPoint(2);
const v3 = new Float32Array(3354);
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return v3.sort();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f4();
FuzzerInjectionPoint(7);
Object.defineProperty(v0, 129, { configurable: true, enumerable: true, get: f4, set: f4 });
FuzzerInjectionPoint(8);
v6.set(v0);
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);