
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1243080700,56586,62998,65537,-1907339381,8,1515872192];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v5 = new Float32Array();
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1[Symbol.species] = f1;
FuzzerInjectionPoint(7);
v0.constructor = f1;
FuzzerInjectionPoint(8);
try { v0.flat(); } catch (e) {}
FuzzerInjectionPoint(9);