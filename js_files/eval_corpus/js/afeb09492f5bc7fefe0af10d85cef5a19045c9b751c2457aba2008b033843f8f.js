
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { __proto__: null };
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return f4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const t4 = this.Number;
FuzzerInjectionPoint(6);
t4(BigUint64Array).toPrecision(7);
FuzzerInjectionPoint(7);
const v10 = new Date();
FuzzerInjectionPoint(8);
try { v10.setUTCFullYear(f4, f4, v1); } catch (e) {}
FuzzerInjectionPoint(9);