
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v10 = Array(4096);
FuzzerInjectionPoint(7);
    v10.fill(v1);
FuzzerInjectionPoint(8);
    JSON.stringify([3567,3567,v10]);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F3();