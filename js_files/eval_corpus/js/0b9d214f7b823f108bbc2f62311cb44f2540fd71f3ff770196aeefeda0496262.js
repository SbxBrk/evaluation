
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v2 = [1];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C5 extends f4 {

    [1073741825] = v2;

}
FuzzerInjectionPoint(8);
const v6 = new C5();
FuzzerInjectionPoint(9);
const v8 = ({}).constructor;
FuzzerInjectionPoint(10);
try { v8.defineProperties(v1, v6); } catch (e) {}