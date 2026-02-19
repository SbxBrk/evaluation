
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
[-9223372036854775808,5,[f5,f5,5,-128,10],5,65535];
FuzzerInjectionPoint(4);
({})[105];
FuzzerInjectionPoint(5);
function f12(a13) {
FuzzerInjectionPoint(6);
    const v15 = JSON.stringify();
FuzzerInjectionPoint(7);
    function f16() {
FuzzerInjectionPoint(8);
        const v18 = {

            c: v15,

            __proto__: v15,

            10: v15,

            e: v15,

            n() {
FuzzerInjectionPoint(14);
            },

            1: v15,

            8: v15,

        };
FuzzerInjectionPoint(18);
        return v15;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v19 = f16();
FuzzerInjectionPoint(21);
    const v20 = f16();
FuzzerInjectionPoint(22);
    const v21 = f16();
FuzzerInjectionPoint(23);
    const v22 = [374451.9178056903,3.0,1e-15,-790.4997648547017,-0.0];
FuzzerInjectionPoint(24);
    const v23 = [-1.0,-2.0,-2.220446049250313e-16,9.051022942437477,-Infinity,-1e-15,641.1713811742568,Infinity];
FuzzerInjectionPoint(25);
    const v24 = [526.1902450844309,566015.3628763617,1.3032920271163518e+308,-0.0,-1.0,-9.827728833275025,121.60601986521351];
FuzzerInjectionPoint(26);
    class C25 {

    }
FuzzerInjectionPoint(28);
    const v26 = new C25();
FuzzerInjectionPoint(29);
    v26.d = v26;
FuzzerInjectionPoint(30);
    const v27 = new C25();
FuzzerInjectionPoint(31);
    const v28 = new C25();
FuzzerInjectionPoint(32);
    function f29(a30, a31) {
FuzzerInjectionPoint(33);
        const v37 = {

            268435441: v26,

            h: v28,

            c: v19,

            d: v21,

            [v21](a33, a34, a35, a36) {
FuzzerInjectionPoint(39);
            },

            ...v23,

            ...v20,

            [v28]: v22,

            1484970479: v26,

            e: a30,

            __proto__: v27,

            2433: v24,

            f: v28,

            ...a30,

            [v26]: C25,

            3480: a31,

            7: a31,

        };
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    f29(v24);
FuzzerInjectionPoint(55);
    class C39 {

    }
FuzzerInjectionPoint(57);
    C39.bind();
FuzzerInjectionPoint(58);
    try { ("function").reduce(); } catch (e) {}
FuzzerInjectionPoint(59);
    ("function").toString();
FuzzerInjectionPoint(60);
    const v44 = Map.name;
FuzzerInjectionPoint(61);
    v44.replaceAll(v44, v26, v44, v44);
FuzzerInjectionPoint(62);
    const v46 = new Map();
FuzzerInjectionPoint(63);
    v46.get();
FuzzerInjectionPoint(64);
    const v48 = [65536];
FuzzerInjectionPoint(65);
    v48 < "function";
FuzzerInjectionPoint(66);
    v48.pop();
FuzzerInjectionPoint(67);
}
FuzzerInjectionPoint(68);
const v51 = f12("function");
FuzzerInjectionPoint(69);
const v52 = [-773.041602262257,1000.0,-0.15768322599961593,-1000000000.0,-8.105915971358863,NaN,6.456553127049116,1000000000000.0];
FuzzerInjectionPoint(70);
const v54 = Math.acosh(Math);
FuzzerInjectionPoint(71);
function f57(a58, a59, a60) {
FuzzerInjectionPoint(72);
    for (let v61 = 0; v61 < 5; v61++) {
FuzzerInjectionPoint(73);
        try { ("55855").repeat(v54); } catch (e) {}
FuzzerInjectionPoint(74);
    }
FuzzerInjectionPoint(75);
    return a59;
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
const v63 = f57(1, f57);
FuzzerInjectionPoint(78);
const v64 = v63(v52, 1, v52);
FuzzerInjectionPoint(79);
%OptimizeFunctionOnNextCall(f57);
FuzzerInjectionPoint(80);
f57(v64, f57, v63);
FuzzerInjectionPoint(81);
f12(f12);
FuzzerInjectionPoint(82);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(83);
f12(v51);