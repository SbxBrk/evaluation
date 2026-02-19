
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
let v3 = 4294967296;
FuzzerInjectionPoint(4);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    ("undefined").constructor.fromCharCode(a8, v3, F4, a9, v3).normalize();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v14 = new F4(56249, v3 = 3953, v3, 56249);
FuzzerInjectionPoint(9);
const t8 = v14.constructor;
FuzzerInjectionPoint(10);
new t8(C1, F4, F4, 56249);