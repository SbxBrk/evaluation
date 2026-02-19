
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v8 = {

        [a1](a4, a5) {
FuzzerInjectionPoint(4);
            eval(a2);
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f0(f0, f0);
FuzzerInjectionPoint(10);
class C10 extends f0 {

}
FuzzerInjectionPoint(12);
v9[1535];
FuzzerInjectionPoint(13);
gc();