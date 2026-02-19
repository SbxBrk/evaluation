
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = a1.constructor();
FuzzerInjectionPoint(3);
    v3 / v3;
FuzzerInjectionPoint(4);
    class C5 {

    }
FuzzerInjectionPoint(6);
    C5.bind();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = new Uint8Array(255);
FuzzerInjectionPoint(9);
v9.find(f0);