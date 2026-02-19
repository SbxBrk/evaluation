
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return 1628;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
let v4 = 4294967296;
FuzzerInjectionPoint(7);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    a7.valueOf = f2;
FuzzerInjectionPoint(10);
    const v13 = ("undefined").constructor.fromCharCode(a9, v4);
FuzzerInjectionPoint(11);
    v13.normalize().localeCompare(v13);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v4 = 3953;
FuzzerInjectionPoint(14);
const v16 = new F5(F5);
FuzzerInjectionPoint(15);
const t14 = v16.constructor;
FuzzerInjectionPoint(16);
new t14(C0, F5, F5);