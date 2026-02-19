
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = {};
FuzzerInjectionPoint(5);
v1.ownKeys = f0;
FuzzerInjectionPoint(6);
const v3 = new Proxy(v1, v1);
FuzzerInjectionPoint(7);
try { Object.seal(v3); } catch (e) {}
FuzzerInjectionPoint(8);