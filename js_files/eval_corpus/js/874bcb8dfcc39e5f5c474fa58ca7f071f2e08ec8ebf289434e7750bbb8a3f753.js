
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = `
FuzzerInjectionPoint(4);
    with (Uint16Array) {
FuzzerInjectionPoint(5);
        new C0();
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const t7 = eval.bind();
FuzzerInjectionPoint(9);
t7(v1);