
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmArray();
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C3 extends f1 {

    h;

}
FuzzerInjectionPoint(8);
try { new C3(); } catch (e) {}