
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v1, "constructor", { enumerable: true, get: f2 });
FuzzerInjectionPoint(6);
try { v1.resize(); } catch (e) {}
FuzzerInjectionPoint(7);