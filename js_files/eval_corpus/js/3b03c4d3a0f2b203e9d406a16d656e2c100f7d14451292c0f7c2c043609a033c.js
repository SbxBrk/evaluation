
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 7.92415408289618;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    a5 ?? a5;
FuzzerInjectionPoint(6);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
        a8 >>> a8;
FuzzerInjectionPoint(8);
        const v12 = %WasmStruct();
FuzzerInjectionPoint(9);
        return a8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    try { f7(a4); } catch (e) {}
FuzzerInjectionPoint(12);
    f7(7.92415408289618);
FuzzerInjectionPoint(13);
    const v24 = {

        o(a16, a17) {
FuzzerInjectionPoint(15);
            class C19 extends [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2] {

            }
FuzzerInjectionPoint(17);
        },

        [a3](a21, a22) {
FuzzerInjectionPoint(19);
            a21 ?? a21;
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    try { v24.o(); } catch (e) {}
FuzzerInjectionPoint(23);
    v24.undefined(a3);
FuzzerInjectionPoint(24);
    f1 * 23588;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f2();
FuzzerInjectionPoint(27);
f2();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(29);
f2();