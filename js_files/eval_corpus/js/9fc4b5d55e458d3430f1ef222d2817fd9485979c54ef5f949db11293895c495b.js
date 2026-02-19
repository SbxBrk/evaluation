
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
v1.length = 65537n;
FuzzerInjectionPoint(3);
const v2 = /\p{Changes_When_NFKC_Casefolded}Np9(a)?/mdvgy;
FuzzerInjectionPoint(4);
v2.parameters = v1;
FuzzerInjectionPoint(5);
let v3 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(6);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
    const v8 = a7.constructor;
FuzzerInjectionPoint(8);
    try { new v8(v2); } catch (e) {}
FuzzerInjectionPoint(9);
    return a7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4(f4, f4, v3);
FuzzerInjectionPoint(12);