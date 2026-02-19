
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a2 ^ a2;
FuzzerInjectionPoint(3);
    a3 * a3;
FuzzerInjectionPoint(4);
    class C6 {

    }
FuzzerInjectionPoint(6);
    C6.bind();
FuzzerInjectionPoint(7);
    return a2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v9.find(f1);