
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 64;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
let v3 = -9n;
FuzzerInjectionPoint(4);
const v4 = v3++;
FuzzerInjectionPoint(5);
class C5 {

}
FuzzerInjectionPoint(7);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
    const v11 = a10 ?? a10;
FuzzerInjectionPoint(9);
    const v13 = Symbol.name;
FuzzerInjectionPoint(10);
    try { v13.trimEnd(); } catch (e) {}
FuzzerInjectionPoint(11);
    const v15 = v13.valueOf(v11, v4, WeakMap, f7);
FuzzerInjectionPoint(12);
    v15[1] = v15;
FuzzerInjectionPoint(13);
    try { v15.isWellFormed(); } catch (e) {}
FuzzerInjectionPoint(14);
    v15[2].strike();
FuzzerInjectionPoint(15);
    const v19 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(16);
    let v20 = v19[0];
FuzzerInjectionPoint(17);
    v20--;
FuzzerInjectionPoint(18);
    const v22 = v19.flat();
FuzzerInjectionPoint(19);
    v22[6] = v22;
FuzzerInjectionPoint(20);
    Int32Array[3] = v22;
FuzzerInjectionPoint(21);
    function f23(a24, a25, a26, a27) {
FuzzerInjectionPoint(22);
        const v28 = a27 + a27;
FuzzerInjectionPoint(23);
        let v29 = v28 & v28;
FuzzerInjectionPoint(24);
        v29--;
FuzzerInjectionPoint(25);
        const v35 = {

            [v22]: v0,

            set a(a32) {
FuzzerInjectionPoint(28);
                eval();
FuzzerInjectionPoint(29);
            },

            f: v13,

            __proto__: v11,

        };
FuzzerInjectionPoint(33);
        return WeakMap;
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    f23.arguments;
FuzzerInjectionPoint(36);
    f23();
FuzzerInjectionPoint(37);
    const v39 = f23(C5, f23(v15, WeakMap, v3, v22), a9);
FuzzerInjectionPoint(38);
    const v40 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(39);
    const v47 = {

        n(a42, a43, a44, a45) {
FuzzerInjectionPoint(41);
            v40.splice();
FuzzerInjectionPoint(42);
        },

    };
FuzzerInjectionPoint(44);
    v39.length;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f7();
FuzzerInjectionPoint(47);
f7();
FuzzerInjectionPoint(48);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(49);
f7();