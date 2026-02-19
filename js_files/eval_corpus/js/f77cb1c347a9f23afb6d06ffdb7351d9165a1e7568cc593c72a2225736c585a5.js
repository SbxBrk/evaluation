
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    v2.length = 2052097803;
FuzzerInjectionPoint(6);
    return 2052097803;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v2.constructor = f3;
FuzzerInjectionPoint(9);
const t8 = v2.constructor;
FuzzerInjectionPoint(10);
t8();
FuzzerInjectionPoint(11);
try { new BigUint64Array(v2); } catch (e) {}