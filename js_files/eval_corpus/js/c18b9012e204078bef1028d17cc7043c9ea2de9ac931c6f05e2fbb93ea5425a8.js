
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v1 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(3);
v1.parameters = v0;
FuzzerInjectionPoint(4);
let v2 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(5);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(6);
    const v7 = a6.constructor;
FuzzerInjectionPoint(7);
    try { new v7(v1); } catch (e) {}
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(f3, f3, v2);
FuzzerInjectionPoint(11);