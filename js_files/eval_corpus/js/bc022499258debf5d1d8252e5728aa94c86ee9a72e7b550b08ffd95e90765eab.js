
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(1024);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v7 = {

        10: -0.0,

        set h(a6) {
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v2.reduceRight(f3);