
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    a2.set = f1;
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new Proxy(v0, { getOwnPropertyDescriptor: f1 });
FuzzerInjectionPoint(7);
try { v7.splice(); } catch (e) {}
FuzzerInjectionPoint(8);