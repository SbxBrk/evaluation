
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1e-15,-956.9210088209563,2.220446049250313e-16,5.406895398547639e+307,-Infinity];
FuzzerInjectionPoint(2);
const v2 = [-262.5531667800316,-9.777628563864686e+307,-1.7964831032159157e+307,-161.4096495419259,1.0,-Infinity,1000000.0,-508.3568593092578,144.79444606361585,-1000000000.0];
FuzzerInjectionPoint(3);
const v5 = new Float32Array({ ...v0, __proto__: v2 });
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f6();
FuzzerInjectionPoint(8);
function f8() {
FuzzerInjectionPoint(9);
    return f8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f8, Symbol.species, { enumerable: true, value: f6 });
FuzzerInjectionPoint(12);
Object.defineProperty(v7, "constructor", { enumerable: true, value: f8 });
FuzzerInjectionPoint(13);
v7.slice();
FuzzerInjectionPoint(14);