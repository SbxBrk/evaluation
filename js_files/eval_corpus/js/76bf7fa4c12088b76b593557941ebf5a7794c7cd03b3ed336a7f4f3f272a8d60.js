
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        /h\ud808\udf45*/mdy;
FuzzerInjectionPoint(4);
        return v0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    ("function").localeCompare(f1, "function");
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
eval(v0);
FuzzerInjectionPoint(9);