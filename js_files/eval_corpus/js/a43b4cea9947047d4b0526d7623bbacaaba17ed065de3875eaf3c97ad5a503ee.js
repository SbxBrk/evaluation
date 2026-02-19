
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = f1.toLocaleString(f1);
FuzzerInjectionPoint(4);
        const v3 = /Q0k/ug;
FuzzerInjectionPoint(5);
        const v4 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(6);
        const v5 = /Aa|bc/mdi;
FuzzerInjectionPoint(7);
        v5.$4 = v5;
FuzzerInjectionPoint(8);
        function f6() {
FuzzerInjectionPoint(9);
            return v2;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        Object.defineProperty(v4, "toString", { enumerable: true, value: f6 });
FuzzerInjectionPoint(12);
        v2.replace(v3, v4);
FuzzerInjectionPoint(13);
        return f6;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f1();
FuzzerInjectionPoint(16);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
`;
FuzzerInjectionPoint(18);
eval(v0);
FuzzerInjectionPoint(19);