
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends f1 {

    #e = BigUint64Array;

}
FuzzerInjectionPoint(7);
new C2();
FuzzerInjectionPoint(8);
try { new C2(); } catch (e) {}