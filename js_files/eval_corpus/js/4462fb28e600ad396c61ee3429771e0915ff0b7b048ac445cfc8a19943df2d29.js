
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(38178);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v8 = {

        p(a5, a6) {
FuzzerInjectionPoint(5);
            return [536870912,4];
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v8.p().constructor.from(v2).shift();
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();