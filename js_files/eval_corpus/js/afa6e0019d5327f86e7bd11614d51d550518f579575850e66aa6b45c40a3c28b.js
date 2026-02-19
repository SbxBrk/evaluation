
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v11 = (1e-15).constructor;
FuzzerInjectionPoint(2);
let v12;
FuzzerInjectionPoint(3);
try { v12 = v11(v11); } catch (e) {}
FuzzerInjectionPoint(4);
with (/\11/msgiy) {
FuzzerInjectionPoint(5);
    v12++;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);