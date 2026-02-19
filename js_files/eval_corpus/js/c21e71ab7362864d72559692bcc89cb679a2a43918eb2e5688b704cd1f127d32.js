
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10,-1497247036,4294967296,1073741825];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
const v3 = [3.4111406004687126,-1.0,612866.0866333849,1000000000.0,-5.0,-1.7976931348623157e+308];
FuzzerInjectionPoint(4);
const v4 = [694.775448265065,227601.28646720923,1.582284624580829e+308,-753055.2014305949,1e-15,-2.2250738585072014e-308];
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    const v17 = {

        ..."dxEGB",

        set f(a8) {
FuzzerInjectionPoint(9);
            f5();
FuzzerInjectionPoint(10);
            %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
            const v10 = f5();
FuzzerInjectionPoint(12);
            const v16 = {

                p(a12, a13) {
FuzzerInjectionPoint(14);
                    eval(v10);
FuzzerInjectionPoint(15);
                    return "dxEGB";
FuzzerInjectionPoint(16);
                },

            };
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    v17[1];
FuzzerInjectionPoint(21);
    [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(22);
    function f20(a21) {
FuzzerInjectionPoint(23);
        function f23(a24, a25, a26) {
FuzzerInjectionPoint(24);
            const t23 = 13;
FuzzerInjectionPoint(25);
            t23.b = (4.0 / (4096 & a24)) << a24;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f23();
FuzzerInjectionPoint(28);
        const v33 = f23();
FuzzerInjectionPoint(29);
        const v34 = f23();
FuzzerInjectionPoint(30);
        function f35(a36, a37) {
FuzzerInjectionPoint(31);
            let v38;
FuzzerInjectionPoint(32);
            try { v38 = v0.reverse(); } catch (e) {}
FuzzerInjectionPoint(33);
            const t32 = {};
FuzzerInjectionPoint(34);
            t32.e = Uint8ClampedArray;
FuzzerInjectionPoint(35);
            const v40 = {};
FuzzerInjectionPoint(36);
            v40.e = Uint8ClampedArray;
FuzzerInjectionPoint(37);
            v40.a = v3;
FuzzerInjectionPoint(38);
            const v41 = {};
FuzzerInjectionPoint(39);
            v41.e = Uint8ClampedArray;
FuzzerInjectionPoint(40);
            v41.a = v3;
FuzzerInjectionPoint(41);
            v41.f = v38;
FuzzerInjectionPoint(42);
            const v42 = {};
FuzzerInjectionPoint(43);
            v42.e = Uint8ClampedArray;
FuzzerInjectionPoint(44);
            v42.a = v3;
FuzzerInjectionPoint(45);
            v42.c = v33;
FuzzerInjectionPoint(46);
            return v38;
FuzzerInjectionPoint(47);
        }
FuzzerInjectionPoint(48);
        f35(v1, v4);
FuzzerInjectionPoint(49);
        return v34;
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    f20("dxEGB");
FuzzerInjectionPoint(52);
    return v17;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
const v45 = f5();
FuzzerInjectionPoint(55);
v45.f = v45;