
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.get = f2;
FuzzerInjectionPoint(6);
const v5 = new Proxy(Int16Array, v1);
FuzzerInjectionPoint(7);
try { new v5(f2, f2, v5, v5); } catch (e) {}
FuzzerInjectionPoint(8);