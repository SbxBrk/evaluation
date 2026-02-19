
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v5 = [,];
FuzzerInjectionPoint(4);
    v5[0] = 12;
FuzzerInjectionPoint(5);
    const v11 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(6);
    const v12 = new Float32Array(v11);
FuzzerInjectionPoint(7);
    v12.set(v5);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v2, "set", { configurable: true, get: f3 });
FuzzerInjectionPoint(10);
const v15 = new Proxy(Int32Array, v2);
FuzzerInjectionPoint(11);
v15[12] = 12;
FuzzerInjectionPoint(12);