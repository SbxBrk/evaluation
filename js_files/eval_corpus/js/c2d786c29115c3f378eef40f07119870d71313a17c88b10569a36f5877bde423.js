
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array();
FuzzerInjectionPoint(2);
new BigUint64Array();
FuzzerInjectionPoint(3);
new Int16Array();
FuzzerInjectionPoint(4);
new Int16Array(1024);
FuzzerInjectionPoint(5);
const v14 = { 8: -2147483649, ..."5vs9K", ..."5vs9K" };
FuzzerInjectionPoint(6);
function f16() {
FuzzerInjectionPoint(7);
    return f16;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v17 = [-865879.4747004735];
FuzzerInjectionPoint(10);
function f18() {
FuzzerInjectionPoint(11);
    for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(12);
        Int32Array.toString = f16;
FuzzerInjectionPoint(13);
        v17.__proto__;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
function f22() {
FuzzerInjectionPoint(17);
    function f23() {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    function f25(a26, a27, a28) {
FuzzerInjectionPoint(20);
        class C29 {

        }
FuzzerInjectionPoint(22);
        const v31 = Math.log10(Math);
FuzzerInjectionPoint(23);
        const v32 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(24);
        const v34 = [-1000000.0];
FuzzerInjectionPoint(25);
        function f35(a36, a37, a38) {
FuzzerInjectionPoint(26);
            try { a36(a37, a37, 1000000.0); } catch (e) {}
FuzzerInjectionPoint(27);
            a38 | a38;
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
        f35(f35, C29, v31);
FuzzerInjectionPoint(30);
        f35(v32, v34, -4);
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    f25();
FuzzerInjectionPoint(33);
    f25();
FuzzerInjectionPoint(34);
    function f47(a48) {
FuzzerInjectionPoint(35);
        const v55 = {

            __proto__: f23,

            b: a48,

            set e(a50) {
FuzzerInjectionPoint(39);
            },

            valueOf(a52, a53) {
FuzzerInjectionPoint(41);
                super.a;
FuzzerInjectionPoint(42);
                return a52;
FuzzerInjectionPoint(43);
            },

        };
FuzzerInjectionPoint(45);
        new Date(Date);
FuzzerInjectionPoint(46);
        function f59() {
FuzzerInjectionPoint(47);
            let v60 = -663532.7850352083;
FuzzerInjectionPoint(48);
            class C61 {

            }
FuzzerInjectionPoint(50);
            for (let [i65, i66] = (() => {
FuzzerInjectionPoint(51);
                    let v63 = 10;
FuzzerInjectionPoint(52);
                    v63--;
FuzzerInjectionPoint(53);
                    return [0, v63];
FuzzerInjectionPoint(54);
                })();

                i65;

                ) {
FuzzerInjectionPoint(57);
            }
FuzzerInjectionPoint(58);
            v60++;
FuzzerInjectionPoint(59);
            class C72 {

            }
FuzzerInjectionPoint(61);
            class C73 {

            }
FuzzerInjectionPoint(63);
            with (/\11/msgiy) {
FuzzerInjectionPoint(64);
                for (let v75 = 0; v75 < 5; v75++) {
FuzzerInjectionPoint(65);
                    try { C73["m"](); } catch (e) {}
FuzzerInjectionPoint(66);
                }
FuzzerInjectionPoint(67);
            }
FuzzerInjectionPoint(68);
            try { C72(Uint16Array); } catch (e) {}
FuzzerInjectionPoint(69);
            const v84 = {

                3735770665: v60,

                n(a80, a81, a82, a83) {
FuzzerInjectionPoint(72);
                    return C72;
FuzzerInjectionPoint(73);
                },

            };
FuzzerInjectionPoint(75);
            return f59;
FuzzerInjectionPoint(76);
        }
FuzzerInjectionPoint(77);
        return v55;
FuzzerInjectionPoint(78);
    }
FuzzerInjectionPoint(79);
    /ja??/usgi.dotAll;
FuzzerInjectionPoint(80);
    const v88 = { __proto__: Date };
FuzzerInjectionPoint(81);
    f47(0.0);
FuzzerInjectionPoint(82);
    f47(Infinity);
FuzzerInjectionPoint(83);
    const t79 = 7;
FuzzerInjectionPoint(84);
    t79.numeric = 7;
FuzzerInjectionPoint(85);
    ("R1").localeCompare("symbol", "symbol", 7);
FuzzerInjectionPoint(86);
    return f22;
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
const v94 = f22();
FuzzerInjectionPoint(89);
const v95 = f22();
FuzzerInjectionPoint(90);
%OptimizeMaglevOnNextCall(v94);
FuzzerInjectionPoint(91);
v95();