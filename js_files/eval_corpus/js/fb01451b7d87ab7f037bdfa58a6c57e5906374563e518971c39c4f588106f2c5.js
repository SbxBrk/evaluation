
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = {};
FuzzerInjectionPoint(3);
    const v5 = {

        get f() {
FuzzerInjectionPoint(5);
            const v4 = {};
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
("bigint").localeCompare(f1, "bigint");