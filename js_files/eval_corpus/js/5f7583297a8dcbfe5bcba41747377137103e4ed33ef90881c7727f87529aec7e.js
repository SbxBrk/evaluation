
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        try { a2.getInt8(); } catch (e) {}
FuzzerInjectionPoint(4);
        const v6 = Array(122);
FuzzerInjectionPoint(5);
        const v9 = [0.3404125515056595,-801.8990533487378,a2];
FuzzerInjectionPoint(6);
        v6.fill(f1);
FuzzerInjectionPoint(7);
        ({ __proto__: v6 }).toLocaleString().replace(v9);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f1(f1);
FuzzerInjectionPoint(10);
    /h\ud808\udf45*/mdy;
FuzzerInjectionPoint(11);
`;
FuzzerInjectionPoint(12);
eval(v0);
FuzzerInjectionPoint(13);