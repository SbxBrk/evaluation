
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16];
FuzzerInjectionPoint(2);
v0.length = 3698;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return 0.09745226094200876;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    a7 ?? a7;
FuzzerInjectionPoint(8);
    a8 ?? a8;
FuzzerInjectionPoint(9);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(10);
        a12 >>> a12;
FuzzerInjectionPoint(11);
        const v16 = %WasmStruct();
FuzzerInjectionPoint(12);
        return v16;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    try { f11(a7); } catch (e) {}
FuzzerInjectionPoint(15);
    f11();
FuzzerInjectionPoint(16);
    const v31 = {

        o(a20, a21) {
FuzzerInjectionPoint(18);
            this.undefined(-41769, -41769);
FuzzerInjectionPoint(19);
            try { a20.flatMap(a20); } catch (e) {}
FuzzerInjectionPoint(20);
            a21 - a21;
FuzzerInjectionPoint(21);
            const v25 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(22);
            try { v25.toReversed(); } catch (e) {}
FuzzerInjectionPoint(23);
            class C27 extends v25 {

            }
FuzzerInjectionPoint(25);
            return a21;
FuzzerInjectionPoint(26);
        },

        [a6](a29, a30) {
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    try { v31.o(-41769, -41769); } catch (e) {}
FuzzerInjectionPoint(31);
    try { v31.o(v0, 0.09745226094200876); } catch (e) {}
FuzzerInjectionPoint(32);
    const v34 = v31.undefined();
FuzzerInjectionPoint(33);
    f4 * 23588;
FuzzerInjectionPoint(34);
    return v34;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f5();
FuzzerInjectionPoint(37);
f5();
FuzzerInjectionPoint(38);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(39);
f5();