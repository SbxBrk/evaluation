
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = ([-865879.4747004735]).__proto__;
FuzzerInjectionPoint(2);
t0[0] = -9.669007513562892e+307;
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
const v6 = Array();
FuzzerInjectionPoint(6);
v6[103] = 3;
FuzzerInjectionPoint(7);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    Object.defineProperty(a9, 78, { value: C3 });
FuzzerInjectionPoint(10);
    try { a9.fill(); } catch (e) {}
FuzzerInjectionPoint(11);
    v6.concat(this, a12, 3);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F7(v6);