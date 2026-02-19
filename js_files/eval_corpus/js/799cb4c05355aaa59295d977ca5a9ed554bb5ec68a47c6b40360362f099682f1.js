
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v4 = JSON.stringify();
FuzzerInjectionPoint(3);
    const v5 = [v4,v4];
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        const v8 = {

            c: v5,

            __proto__: v5,

            10: v5,

            e: v5,

            g: v5,

            n() {
FuzzerInjectionPoint(12);
                return this;
FuzzerInjectionPoint(13);
            },

            1: v5,

            8: v5,

            f: v5,

        };
FuzzerInjectionPoint(18);
        return v5;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v9 = f6();
FuzzerInjectionPoint(21);
    const v10 = f6();
FuzzerInjectionPoint(22);
    const v11 = f6();
FuzzerInjectionPoint(23);
    const v12 = [374451.9178056903,3.0,1e-15,-790.4997648547017,-0.0];
FuzzerInjectionPoint(24);
    const v13 = [-1.0,-2.0,-2.220446049250313e-16,9.051022942437477,-Infinity,-1e-15,641.1713811742568,Infinity];
FuzzerInjectionPoint(25);
    const v14 = [526.1902450844309,566015.3628763617,1.3032920271163518e+308,-0.0,-1.0,-9.827728833275025,121.60601986521351];
FuzzerInjectionPoint(26);
    class C15 {

    }
FuzzerInjectionPoint(28);
    const v16 = new C15();
FuzzerInjectionPoint(29);
    v16.d = v16;
FuzzerInjectionPoint(30);
    const v17 = new C15();
FuzzerInjectionPoint(31);
    const v18 = new C15();
FuzzerInjectionPoint(32);
    function f19(a20, a21) {
FuzzerInjectionPoint(33);
        const v27 = {

            268435441: v16,

            h: v18,

            c: v9,

            d: v11,

            a: f6,

            [v11](a23, a24, a25, a26) {
FuzzerInjectionPoint(40);
            },

            ...v13,

            ...v10,

            [v18]: v12,

            1484970479: v16,

            e: a20,

            __proto__: v17,

            [-2]: v17,

            2433: v14,

            f: v10,

            ...a20,

            [v16]: C15,

            3480: a21,

            f: a21,

            e: v17,

            f: v5,

            7: a21,

        };
FuzzerInjectionPoint(58);
        return v27[2433];
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    f19(v14);
FuzzerInjectionPoint(61);
    class C30 {

    }
FuzzerInjectionPoint(63);
    C30.bind();
FuzzerInjectionPoint(64);
    const v32 = ["function"];
FuzzerInjectionPoint(65);
    try { v32.reduce(); } catch (e) {}
FuzzerInjectionPoint(66);
    v32.toString().trimEnd();
FuzzerInjectionPoint(67);
    const v37 = Map.name;
FuzzerInjectionPoint(68);
    v37.replaceAll(v37, v16, v37, v37);
FuzzerInjectionPoint(69);
    const v39 = new Map();
FuzzerInjectionPoint(70);
    const v40 = v39.get();
FuzzerInjectionPoint(71);
    const v41 = [65536];
FuzzerInjectionPoint(72);
    v41 < "function";
FuzzerInjectionPoint(73);
    try { v41.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(74);
    v41.pop();
FuzzerInjectionPoint(75);
    return v40;
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
const v45 = f1("function");
FuzzerInjectionPoint(78);
f1(f1);
FuzzerInjectionPoint(79);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(80);
f1(v45);