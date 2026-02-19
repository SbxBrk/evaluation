
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(Date, "toString", { configurable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(5);
try { JSON.rawJSON(Date); } catch (e) {}
FuzzerInjectionPoint(6);