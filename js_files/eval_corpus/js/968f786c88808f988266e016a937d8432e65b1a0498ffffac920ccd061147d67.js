
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static n(a4, a5) {
FuzzerInjectionPoint(3);
        new a5(a5);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
function F7(a9, a10) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    try { this.constructor(); } catch (e) {}
FuzzerInjectionPoint(9);
    a9[5];
FuzzerInjectionPoint(10);
    const t8 = a9.split.constructor;
FuzzerInjectionPoint(11);
    new t8(a9);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
try { new F7(C2); } catch (e) {}
FuzzerInjectionPoint(14);
new F7("string");
FuzzerInjectionPoint(15);
new F7("-5");
FuzzerInjectionPoint(16);
const v21 = new Float32Array(118);
FuzzerInjectionPoint(17);
v21[45];
FuzzerInjectionPoint(18);
C2.n("-5", Int32Array);
FuzzerInjectionPoint(19);
let v26 = 122;
FuzzerInjectionPoint(20);
v26--;
FuzzerInjectionPoint(21);
const v28 = Array(v26);
FuzzerInjectionPoint(22);
const v29 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(23);
const v30 = { [v28]: v29 };