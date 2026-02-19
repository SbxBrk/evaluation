
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        v3++;
FuzzerInjectionPoint(5);
        const v5 = [-2.220446049250313e-16,3.0,2.0,-984769.681807458,-679183.3514550518,9.651937411315693,-2.2250738585072014e-308];
FuzzerInjectionPoint(6);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
            Array.findIndex(f6);
FuzzerInjectionPoint(8);
            return f1;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        for (let [i18, i19] = (() => {
FuzzerInjectionPoint(11);
                function f14(a15, a16, a17) {
FuzzerInjectionPoint(12);
                    return v2;
FuzzerInjectionPoint(13);
                }
FuzzerInjectionPoint(14);
                return [0, 10];
FuzzerInjectionPoint(15);
            })();

            i18;

            ) {
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        const v24 = {};
FuzzerInjectionPoint(20);
        const v25 = [334860249,16,131357597,20541,-5,-65535,257,-2147483647,-128];
FuzzerInjectionPoint(21);
        const v26 = { d: v3, ...v5, ...v25 };
FuzzerInjectionPoint(22);
        new Int32Array(v24);
FuzzerInjectionPoint(23);
        v2[v3];
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return Int32Array;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f1();
FuzzerInjectionPoint(28);
f1();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(30);
f1();