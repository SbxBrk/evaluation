
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(127, { maxByteLength: 1326810309 });
FuzzerInjectionPoint(2);
function f7(a8) {
FuzzerInjectionPoint(3);
    return Infinity;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Proxy.valueOf = f7;
FuzzerInjectionPoint(6);
const v10 = new Float32Array(v4);
FuzzerInjectionPoint(7);
Proxy--;
FuzzerInjectionPoint(8);
v10.lastIndexOf(Proxy);
FuzzerInjectionPoint(9);