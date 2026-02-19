
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = {};
FuzzerInjectionPoint(4);
    v4.ownKeys = "NEGATIVE_INFINITY";
FuzzerInjectionPoint(5);
    const v6 = new Proxy(BigInt64Array, v4);
FuzzerInjectionPoint(6);
    Object.entries(v6);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { new F1(); } catch (e) {}
FuzzerInjectionPoint(9);