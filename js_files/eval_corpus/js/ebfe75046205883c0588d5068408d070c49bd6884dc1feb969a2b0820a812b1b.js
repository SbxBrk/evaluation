
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.AggregateError;
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return this;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v2.get = f3;
FuzzerInjectionPoint(7);
const v5 = new Proxy(v1, v2);
FuzzerInjectionPoint(8);
try { new v5(); } catch (e) {}
FuzzerInjectionPoint(9);