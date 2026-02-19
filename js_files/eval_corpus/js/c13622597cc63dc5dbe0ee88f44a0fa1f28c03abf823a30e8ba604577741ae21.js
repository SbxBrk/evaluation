
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v6 = {

        set g(a5) {
FuzzerInjectionPoint(4);
        },

        h: a3,

    };
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = f2(2147483648);
FuzzerInjectionPoint(10);
const v10 = [2147483648,-14,2147483648,[f2(-14),v7]];
FuzzerInjectionPoint(11);
JSON.parse(JSON.stringify({ a: v10 }));