
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [315.0552810811721,0.3552314090898976,1.6993914185181006e+308,-4.747817220755503e+307,-4.0262091966218705];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Int32Array.toString = f1;
FuzzerInjectionPoint(6);
const t5 = constructor(v0, Int32Array, Int32Array).Intl.DateTimeFormat;
FuzzerInjectionPoint(7);
const v10 = t5();
FuzzerInjectionPoint(8);
try { v10.formatRange(Int32Array, v0); } catch (e) {}
FuzzerInjectionPoint(9);