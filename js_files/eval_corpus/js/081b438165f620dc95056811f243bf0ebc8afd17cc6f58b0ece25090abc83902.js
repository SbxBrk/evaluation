
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with (/\11/msgiy) {
FuzzerInjectionPoint(2);
    let v2;
FuzzerInjectionPoint(3);
    try { v2 = source(source); } catch (e) {}
FuzzerInjectionPoint(4);
    v2 ?? v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C5 {

    valueOf(a7, a8) {
FuzzerInjectionPoint(8);
        this.hasOwnProperty(this);
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v10 = new C5();
FuzzerInjectionPoint(12);
const v11 = new C5();
FuzzerInjectionPoint(13);
v10[v11] = -45021n;
FuzzerInjectionPoint(14);
const v14 = new Proxy(v10, {});
FuzzerInjectionPoint(15);
v14.valueOf();
FuzzerInjectionPoint(16);
function F17(a19) {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v22 = new Uint8ClampedArray(54109);
FuzzerInjectionPoint(20);
new F17(F17, ...v22, 4096);