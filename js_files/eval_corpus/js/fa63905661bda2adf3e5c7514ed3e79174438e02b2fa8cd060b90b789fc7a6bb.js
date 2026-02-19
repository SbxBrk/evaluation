
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v9 = Proxy.revocable(Uint8Array, Uint32Array);
FuzzerInjectionPoint(5);
v9.revoke(Uint32Array);
FuzzerInjectionPoint(6);
const v11 = v9.proxy;
FuzzerInjectionPoint(7);
function F12(a14, a15) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    Object.defineProperty(a15, 17, { enumerable: true, set: f1 });
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { new F12(undefined, v11); } catch (e) {}
FuzzerInjectionPoint(12);