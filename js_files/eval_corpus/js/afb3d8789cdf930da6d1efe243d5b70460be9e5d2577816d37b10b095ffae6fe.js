
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 2; i3; --i3) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f9() {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
    } catch(e10) {
FuzzerInjectionPoint(6);
        class C11 {

        }
FuzzerInjectionPoint(8);
        return C11;
FuzzerInjectionPoint(9);
    } finally {
FuzzerInjectionPoint(10);
        const v12 = {};
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f9;
FuzzerInjectionPoint(13);
}