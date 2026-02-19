
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [3.0];
FuzzerInjectionPoint(5);
({}).constructor.freeze(v2);
FuzzerInjectionPoint(6);
const v8 = new Proxy(v2, { deleteProperty: f0 });
FuzzerInjectionPoint(7);
try { v8.splice(Proxy); } catch (e) {}
FuzzerInjectionPoint(8);