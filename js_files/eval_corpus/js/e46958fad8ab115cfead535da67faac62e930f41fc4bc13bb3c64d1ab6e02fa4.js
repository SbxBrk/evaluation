
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = C0.length;
FuzzerInjectionPoint(4);
const v2 = [15,1073741823];
FuzzerInjectionPoint(5);
v2[0] = v2;
FuzzerInjectionPoint(6);
const v4 = new Uint8Array();
FuzzerInjectionPoint(7);
const t6 = v4.constructor;
FuzzerInjectionPoint(8);
const v6 = new t6(v2);
FuzzerInjectionPoint(9);
v6.includes(v1);