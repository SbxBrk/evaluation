
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new ArrayBuffer();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return 4294967297;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v2, "constructor", { enumerable: true, get: f3 });
FuzzerInjectionPoint(6);
try { v2.slice(); } catch (e) {}
FuzzerInjectionPoint(7);