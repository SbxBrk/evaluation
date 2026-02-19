
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
const v2 = [];
FuzzerInjectionPoint(3);
class C3 {

    c = v2;

    a = v1;

}
FuzzerInjectionPoint(7);
const v4 = new C3();
FuzzerInjectionPoint(8);
const v9 = JSON.stringify(v4, 16, 16)[36];
FuzzerInjectionPoint(9);
try { JSON.parse(v9, Array); } catch (e) {}