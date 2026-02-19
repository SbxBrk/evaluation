
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    return f6;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = {};
FuzzerInjectionPoint(6);
v7.get = f6;
FuzzerInjectionPoint(7);
const v9 = new Proxy(Uint32Array, v7);
FuzzerInjectionPoint(8);
try { new v9(v4); } catch (e) {}
FuzzerInjectionPoint(9);