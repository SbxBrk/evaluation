
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(2444);
FuzzerInjectionPoint(2);
function f5(a6) {
FuzzerInjectionPoint(3);
    v2[4] = a6;
FuzzerInjectionPoint(4);
    return 27;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Uint16Array.valueOf = f5;
FuzzerInjectionPoint(7);
class C7 extends Uint16Array {

}
FuzzerInjectionPoint(9);
new Date(("IQpF4").repeat(), C7);