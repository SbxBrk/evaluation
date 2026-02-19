
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
let [v3,,v4] = v1;
FuzzerInjectionPoint(5);
C2.prototype;
FuzzerInjectionPoint(6);
try { v4(); } catch (e) {}
FuzzerInjectionPoint(7);
const v11 = {

    [C2](a8, a9, a10) {
FuzzerInjectionPoint(9);
    },

};