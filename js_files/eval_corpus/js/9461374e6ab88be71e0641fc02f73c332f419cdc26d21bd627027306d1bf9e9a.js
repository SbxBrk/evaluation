
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(2);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
const v5 = `
FuzzerInjectionPoint(5);
    C3 = C3;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v7 = JSON.stringify(v2, 2, v5);
FuzzerInjectionPoint(8);
const v9 = Uint8Array.constructor;
FuzzerInjectionPoint(9);
try { v9(v7, C3); } catch (e) {}