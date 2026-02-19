
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = C0.toString(C0, C0, C0, C0).localeCompare(C0);
FuzzerInjectionPoint(4);
const v4 = new Float32Array();
FuzzerInjectionPoint(5);
const v5 = v4.entries;
FuzzerInjectionPoint(6);
const v6 = new Float32Array(v2, v5, v2);
FuzzerInjectionPoint(7);
const v7 = v6.constructor;
FuzzerInjectionPoint(8);
const v8 = new v7(v2, C0, v7);
FuzzerInjectionPoint(9);
const v9 = v8.entries(v8);
FuzzerInjectionPoint(10);
try { v9.reduce(v5); } catch (e) {}