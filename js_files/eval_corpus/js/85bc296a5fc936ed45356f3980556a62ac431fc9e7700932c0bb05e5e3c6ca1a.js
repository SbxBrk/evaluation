
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [-865879.4747004735];
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        const v5 = { ...v2 };
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
        class C7 {

        }
FuzzerInjectionPoint(9);
        function f8(a9, a10, a11) {
FuzzerInjectionPoint(10);
            function f12() {
FuzzerInjectionPoint(11);
                const v14 = {

                    get a() {
FuzzerInjectionPoint(13);
                        return a11;
FuzzerInjectionPoint(14);
                    },

                };
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f12();
FuzzerInjectionPoint(18);
            return C7;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        f8();
FuzzerInjectionPoint(21);
        function F17(a19) {
FuzzerInjectionPoint(22);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        const v21 = new Uint8ClampedArray();
FuzzerInjectionPoint(25);
        [0.9600507151686691,NaN,NaN,-302.82465848263416,0.0,1000000000.0,8.072358912471009e+306];
FuzzerInjectionPoint(26);
        function f23(a24, a25, a26) {
FuzzerInjectionPoint(27);
            return ({}).constructor;
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
        f23().isSealed();
FuzzerInjectionPoint(30);
        new Float32Array(F17, v21);
FuzzerInjectionPoint(31);
        function F32(a34, a35, a36) {
FuzzerInjectionPoint(32);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f1();
FuzzerInjectionPoint(37);
f1();
FuzzerInjectionPoint(38);
f1();