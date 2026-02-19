
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v1 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    function f2(a3, a4) {
FuzzerInjectionPoint(4);
        return v1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C5 {

    }
FuzzerInjectionPoint(8);
    C5.style = f2;
FuzzerInjectionPoint(9);
    class C8 {

        constructor(a10, a11) {
FuzzerInjectionPoint(11);
            const v12 = {};
FuzzerInjectionPoint(12);
            function f13() {
FuzzerInjectionPoint(13);
                return ([-209.58378861523784,3.9229025617971978,1.7853477203613435e+308,-1000000000000.0,-Infinity,-528.872283168871]).toLocaleString(2.220446049250313e-16, C5);
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            v12.get = f13;
FuzzerInjectionPoint(16);
            const v17 = new Proxy(a11, v12);
FuzzerInjectionPoint(17);
            try { new v17(); } catch (e) {}
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    new C8(1073741823, C8);
FuzzerInjectionPoint(21);
`;
FuzzerInjectionPoint(22);
eval(v0);