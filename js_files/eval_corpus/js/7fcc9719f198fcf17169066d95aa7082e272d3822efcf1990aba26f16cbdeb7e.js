
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v3 = f2.toLocaleString(f2, "number", f2, f2);
FuzzerInjectionPoint(4);
        const v4 = /Q0k/ug;
FuzzerInjectionPoint(5);
        const v5 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(6);
        function f6() {
FuzzerInjectionPoint(7);
            return v3;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        Object.defineProperty(v5, "toString", { enumerable: true, value: f6 });
FuzzerInjectionPoint(10);
        return ("number").replace(v4, v5);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f2();
FuzzerInjectionPoint(13);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
`;
FuzzerInjectionPoint(15);
eval(v1);
FuzzerInjectionPoint(16);