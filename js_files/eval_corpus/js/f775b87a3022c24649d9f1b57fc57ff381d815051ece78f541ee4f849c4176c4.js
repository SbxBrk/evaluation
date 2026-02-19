
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        ["1000"]: "1000",

        set e(a3) {
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v5 = f0();
FuzzerInjectionPoint(10);
function F6(a8, a9) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    a8.e = a8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F6(f0);
FuzzerInjectionPoint(15);
new F6(v5);