
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(3);
const v3 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(4);
v3.parameters = v2;
FuzzerInjectionPoint(5);
let v4 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    const v9 = a8.constructor;
FuzzerInjectionPoint(8);
    try { new v9(v3); } catch (e) {}
FuzzerInjectionPoint(9);
    return a6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f5(f5, f5, v4);
FuzzerInjectionPoint(12);