
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(1368);
FuzzerInjectionPoint(2);
const v4 = new Float32Array(v2);
FuzzerInjectionPoint(3);
const v5 = {};
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    const v9 = new Date(1368);
FuzzerInjectionPoint(6);
    v4.includes(v9.setFullYear());
FuzzerInjectionPoint(7);
    return v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v5, "d", { configurable: true, enumerable: true, set: f6 });
FuzzerInjectionPoint(10);
v5.d = v5;
FuzzerInjectionPoint(11);