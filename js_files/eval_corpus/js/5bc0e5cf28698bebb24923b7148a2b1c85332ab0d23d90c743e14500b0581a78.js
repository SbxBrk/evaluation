
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    C4["p" + "p"] = -4294967295;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = new Uint8Array(255);
FuzzerInjectionPoint(7);
v9.find(f1);