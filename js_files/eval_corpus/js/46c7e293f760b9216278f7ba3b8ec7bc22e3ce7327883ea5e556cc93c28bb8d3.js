
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5;
FuzzerInjectionPoint(3);
    try { v5 = Uint8Array(a3, a4, a2); } catch (e) {}
FuzzerInjectionPoint(4);
    const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
    const v7 = [-1000000.0];
FuzzerInjectionPoint(6);
    const v8 = [536870912,4];
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
        a10.g = v5;
FuzzerInjectionPoint(9);
        const v14 = new Int32Array(a10, a11, a3);
FuzzerInjectionPoint(10);
        function f15(a16, a17, a18) {
FuzzerInjectionPoint(11);
            const v23 = {

                9: v8,

                __proto__: v14,

                68: v14,

                set a(a20) {
FuzzerInjectionPoint(16);
                    eval(a20);
FuzzerInjectionPoint(17);
                },

            };
FuzzerInjectionPoint(19);
            return a16;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f15();
FuzzerInjectionPoint(22);
        const v25 = { h: v7 };
FuzzerInjectionPoint(23);
        return f15;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    function f26() {
FuzzerInjectionPoint(26);
        return Uint8Array;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    function f27() {
FuzzerInjectionPoint(29);
        return Uint8Array;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    function f28(a29) {
FuzzerInjectionPoint(32);
        return f1;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    const v32 = new BigUint64Array();
FuzzerInjectionPoint(35);
    function f33(a34) {
FuzzerInjectionPoint(36);
        function f35(a36, a37) {
FuzzerInjectionPoint(37);
            v32[arguments] &= -1e-15;
FuzzerInjectionPoint(38);
            return a34;
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        new Promise(f35);
FuzzerInjectionPoint(41);
        return Uint8Array;
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    f33(v32);
FuzzerInjectionPoint(44);
    f9(f9);
FuzzerInjectionPoint(45);
    f9(v6);
FuzzerInjectionPoint(46);
    return v32;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f1();
FuzzerInjectionPoint(49);
f1();
FuzzerInjectionPoint(50);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(51);
f1();