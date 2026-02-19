
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v1 = /U\ud808\udf45*Nq/mugiy;
FuzzerInjectionPoint(3);
    function F2(a4, a5) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            const v7 = f6.toLocaleString(a5, F2, this, v1, f6);
FuzzerInjectionPoint(7);
            const v8 = /Q0k/ug;
FuzzerInjectionPoint(8);
            const v9 = v8.constructor;
FuzzerInjectionPoint(9);
            v9.$1 = v9;
FuzzerInjectionPoint(10);
            const v10 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(11);
            function f11() {
FuzzerInjectionPoint(12);
                return v7;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            Object.defineProperty(v10, "toString", { enumerable: true, value: f11 });
FuzzerInjectionPoint(15);
            v7.replace(v8, v10);
FuzzerInjectionPoint(16);
            return v0;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f6();
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    new F2();
FuzzerInjectionPoint(21);
`;
FuzzerInjectionPoint(22);
eval(v0);
FuzzerInjectionPoint(23);