
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-262.5531667800316,-9.777628563864686e+307,-1.7964831032159157e+307,-161.4096495419259,1.0,-Infinity,1000000.0,-508.3568593092578,144.79444606361585,-1000000000.0];
FuzzerInjectionPoint(2);
const v3 = new Float32Array({ __proto__: v0 });
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f4();
FuzzerInjectionPoint(7);
function f6() {
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f6, Symbol.species, { enumerable: true, value: f4 });
FuzzerInjectionPoint(11);
Object.defineProperty(v5, "constructor", { enumerable: true, value: f6 });
FuzzerInjectionPoint(12);
v5.slice();
FuzzerInjectionPoint(13);