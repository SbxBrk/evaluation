
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = f0.bind;
FuzzerInjectionPoint(5);
const v6 = {};
FuzzerInjectionPoint(6);
v6.preventExtensions = v4;
FuzzerInjectionPoint(7);
const v8 = new Proxy(BigInt64Array, v6);
FuzzerInjectionPoint(8);
try { Object.seal(v8); } catch (e) {}
FuzzerInjectionPoint(9);