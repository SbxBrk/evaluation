
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
new Uint16Array(1024);
FuzzerInjectionPoint(3);
class C6 {

}
FuzzerInjectionPoint(5);
class C7 extends C6 {

    static ["d"];

}
FuzzerInjectionPoint(8);
function f8(a9, a10) {
FuzzerInjectionPoint(9);
    const v16 = {

        ...a9,

        e: C7,

        ["a"](a12, a13, a14, a15) {
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    const v17 = v16.e;
FuzzerInjectionPoint(16);
    try { new v17(); } catch (e) {}
FuzzerInjectionPoint(17);
    let v19;
FuzzerInjectionPoint(18);
    try { v19 = v17.call(a9, a10, v16, a9); } catch (e) {}
FuzzerInjectionPoint(19);
    v19 ?? v19;
FuzzerInjectionPoint(20);
    new v17();
FuzzerInjectionPoint(21);
    return a9;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f8("a");
FuzzerInjectionPoint(24);
Int8Array.length = Int8Array;
FuzzerInjectionPoint(25);
new Int8Array(4096);
FuzzerInjectionPoint(26);
constructor.b = constructor;
FuzzerInjectionPoint(27);
const v30 = constructor();
FuzzerInjectionPoint(28);
const t27 = v30?.TypeError;
FuzzerInjectionPoint(29);
new t27(constructor);
FuzzerInjectionPoint(30);
const v33 = v30.Intl;
FuzzerInjectionPoint(31);
try { v33.supportedValuesOf(4096); } catch (e) {}
FuzzerInjectionPoint(32);
const v36 = v33.PluralRules?.selectRange;
FuzzerInjectionPoint(33);
try { new v36(f8, f8); } catch (e) {}
FuzzerInjectionPoint(34);
-4294967297n % -4294967297n;
FuzzerInjectionPoint(35);
function f41(a42) {
FuzzerInjectionPoint(36);
    const v43 = {};
FuzzerInjectionPoint(37);
    v43.h = v43;
FuzzerInjectionPoint(38);
    try {
FuzzerInjectionPoint(39);
        v43.o(v43);
FuzzerInjectionPoint(40);
    } catch(e45) {
FuzzerInjectionPoint(41);
        let v46 = 129;
FuzzerInjectionPoint(42);
        v46 - v46;
FuzzerInjectionPoint(43);
        function f50(a51) {
FuzzerInjectionPoint(44);
            function f52(a53, a54) {
FuzzerInjectionPoint(45);
                try { a53.apply("d", a54); } catch (e) {}
FuzzerInjectionPoint(46);
                return a54;
FuzzerInjectionPoint(47);
            }
FuzzerInjectionPoint(48);
            const v57 = new Promise(f52);
FuzzerInjectionPoint(49);
            v57.finally(a51, 16, v57);
FuzzerInjectionPoint(50);
            return f50;
FuzzerInjectionPoint(51);
        }
FuzzerInjectionPoint(52);
        try { f50(4096); } catch (e) {}
FuzzerInjectionPoint(53);
        const v60 = f50(16);
FuzzerInjectionPoint(54);
        try { v60(); } catch (e) {}
FuzzerInjectionPoint(55);
        f50();
FuzzerInjectionPoint(56);
        const v63 = v46++;
FuzzerInjectionPoint(57);
        const v64 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(58);
        try { v64.findLastIndex(a42, e45); } catch (e) {}
FuzzerInjectionPoint(59);
        const v71 = {

            m(a68, a69, a70) {
FuzzerInjectionPoint(61);
            },

        };
FuzzerInjectionPoint(63);
        function f72() {
FuzzerInjectionPoint(64);
            ("63515")?.apply;
FuzzerInjectionPoint(65);
            ("63515").fromCodePoint("63515");
FuzzerInjectionPoint(66);
            const v79 = {

                p(a77) {
FuzzerInjectionPoint(68);
                },

            };
FuzzerInjectionPoint(70);
            const v80 = "63515" ?? "63515";
FuzzerInjectionPoint(71);
            v80 ?? v80;
FuzzerInjectionPoint(72);
            for (let i84 = 0, i85 = -536870912;

                (() => {
FuzzerInjectionPoint(74);
                    const v86 = i84 / v46;
FuzzerInjectionPoint(75);
                    v86 + v86;
FuzzerInjectionPoint(76);
                    return i84;
FuzzerInjectionPoint(77);
                })();

                ) {
FuzzerInjectionPoint(79);
            }
FuzzerInjectionPoint(80);
            return v63;
FuzzerInjectionPoint(81);
        }
FuzzerInjectionPoint(82);
        f72.constructor;
FuzzerInjectionPoint(83);
    }
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
f41(f41);
FuzzerInjectionPoint(86);
%OptimizeFunctionOnNextCall(f41);
FuzzerInjectionPoint(87);
f41();