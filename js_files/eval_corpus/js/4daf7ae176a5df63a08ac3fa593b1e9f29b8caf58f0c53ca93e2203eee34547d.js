
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [-4294967295n];
FuzzerInjectionPoint(2);
const v5 = [];
FuzzerInjectionPoint(3);
v5[0];
FuzzerInjectionPoint(4);
const v7 = [-4294967295n,v5,v5,22389n,v4];
FuzzerInjectionPoint(5);
function F9(a11, a12, a13) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    const v14 = this?.constructor;
FuzzerInjectionPoint(8);
    try { new v14(a11); } catch (e) {}
FuzzerInjectionPoint(9);
    a13 === a13;
FuzzerInjectionPoint(10);
    this.d = v5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v17 = new F9(v4, v4, -4294967295n);
FuzzerInjectionPoint(13);
v17.b = v17;
FuzzerInjectionPoint(14);
new F9(v4, v7, F9);
FuzzerInjectionPoint(15);
class C19 {

}
FuzzerInjectionPoint(17);
function f21(a22, a23) {
FuzzerInjectionPoint(18);
    a22--;
FuzzerInjectionPoint(19);
    let v25 = a22 ?? a22;
FuzzerInjectionPoint(20);
    v25++;
FuzzerInjectionPoint(21);
    const v27 = a23 ?? a23;
FuzzerInjectionPoint(22);
    v27 - v27;
FuzzerInjectionPoint(23);
    const v29 = { [a22]: a22, [a23]: WeakSet };
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v32 = new Uint8Array();
FuzzerInjectionPoint(26);
v32.find(f21);