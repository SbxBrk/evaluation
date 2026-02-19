
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /U\ud808\udf45*Nq/mugiy;
FuzzerInjectionPoint(3);
    function F2(a4, a5) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            const v7 = f6.toLocaleString();
FuzzerInjectionPoint(7);
            const v8 = /Q0k/ug;
FuzzerInjectionPoint(8);
            const v9 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(9);
            /Q0k/ug;
FuzzerInjectionPoint(10);
            v7.replace(v8, v9);
FuzzerInjectionPoint(11);
            return a5;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f6();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    new F2(v0, F2);
FuzzerInjectionPoint(16);
`;
FuzzerInjectionPoint(17);
eval(v0);
FuzzerInjectionPoint(18);