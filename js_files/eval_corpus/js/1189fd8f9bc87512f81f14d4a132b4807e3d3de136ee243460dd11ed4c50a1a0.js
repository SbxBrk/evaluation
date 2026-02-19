
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Proxy.revocable(Uint8Array, Uint32Array);
FuzzerInjectionPoint(2);
v3.revoke();
FuzzerInjectionPoint(3);
const v5 = v3.proxy;
FuzzerInjectionPoint(4);
function F6(a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a9.caller = a9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { new F6(v5, v5); } catch (e) {}
FuzzerInjectionPoint(9);