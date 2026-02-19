
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return SharedArrayBuffer;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.get = f2;
FuzzerInjectionPoint(6);
const v4 = new Proxy(SharedArrayBuffer, v1);
FuzzerInjectionPoint(7);
try { new v4(); } catch (e) {}
FuzzerInjectionPoint(8);