
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(1024);
FuzzerInjectionPoint(2);
class C7 {

}
FuzzerInjectionPoint(4);
function F8(a10, a11) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a10.length;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F8(C7);
FuzzerInjectionPoint(9);
const v14 = new F8("string");
FuzzerInjectionPoint(10);
const t9 = v14.constructor;
FuzzerInjectionPoint(11);
new t9(Uint8Array);
FuzzerInjectionPoint(12);
const v17 = new F8("-5");
FuzzerInjectionPoint(13);
const t12 = v17.constructor;
FuzzerInjectionPoint(14);
new t12(v17);
FuzzerInjectionPoint(15);
const t14 = v17.constructor;
FuzzerInjectionPoint(16);
new t14(1000);
FuzzerInjectionPoint(17);
const v24 = Array(122);
FuzzerInjectionPoint(18);
v24.fill(v3);
FuzzerInjectionPoint(19);
const v26 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(20);
const v27 = { [v24]: v26 };