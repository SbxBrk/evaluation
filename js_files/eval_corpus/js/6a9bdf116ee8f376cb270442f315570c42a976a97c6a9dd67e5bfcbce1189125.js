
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
            const v7 = f6.toLocaleString(f6, f6, this, f6, v0);
FuzzerInjectionPoint(7);
            const v8 = /Q0k/ug;
FuzzerInjectionPoint(8);
            v8.$7;
FuzzerInjectionPoint(9);
            const v10 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(10);
            function f11() {
FuzzerInjectionPoint(11);
                return v7;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            Object.defineProperty(v10, "toString", { enumerable: true, value: f11 });
FuzzerInjectionPoint(14);
            v7.replace(v8, v10);
FuzzerInjectionPoint(15);
            return f11;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f6();
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    new F2(v0, v0);
FuzzerInjectionPoint(20);
`;
FuzzerInjectionPoint(21);
eval(v0);
FuzzerInjectionPoint(22);