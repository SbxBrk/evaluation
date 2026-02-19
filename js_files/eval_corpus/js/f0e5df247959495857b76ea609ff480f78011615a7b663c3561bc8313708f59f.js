
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 64;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
let v2 = -9n;
FuzzerInjectionPoint(4);
v2++;
FuzzerInjectionPoint(5);
class C4 {

}
FuzzerInjectionPoint(7);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
    const v10 = a9 ?? a9;
FuzzerInjectionPoint(9);
    const v12 = Symbol.name;
FuzzerInjectionPoint(10);
    const v13 = v12.valueOf(a9, a9, v12);
FuzzerInjectionPoint(11);
    const v15 = v13[2].strike();
FuzzerInjectionPoint(12);
    const v16 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(13);
    v16 ^ v16;
FuzzerInjectionPoint(14);
    const v18 = v16.flat(a9);
FuzzerInjectionPoint(15);
    function f19(a20, a21, a22, a23) {
FuzzerInjectionPoint(16);
        const v24 = a23 + a23;
FuzzerInjectionPoint(17);
        let v25 = v24 & v24;
FuzzerInjectionPoint(18);
        v25++;
FuzzerInjectionPoint(19);
        -(v25--);
FuzzerInjectionPoint(20);
        const v33 = {

            [v18]: v0,

            set a(a30) {
FuzzerInjectionPoint(23);
                eval(a30);
FuzzerInjectionPoint(24);
            },

            f: v12,

            __proto__: v10,

        };
FuzzerInjectionPoint(28);
        return WeakMap;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    f19();
FuzzerInjectionPoint(31);
    const v35 = f19(v13, WeakMap, v2, v18);
FuzzerInjectionPoint(32);
    try { v35(); } catch (e) {}
FuzzerInjectionPoint(33);
    const v37 = f19(C4, v35, a8);
FuzzerInjectionPoint(34);
    const v38 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(35);
    const v45 = {

        flatMap(a40, a41, a42, a43) {
FuzzerInjectionPoint(37);
            v38.splice();
FuzzerInjectionPoint(38);
            return a42;
FuzzerInjectionPoint(39);
        },

    };
FuzzerInjectionPoint(41);
    v37.length;
FuzzerInjectionPoint(42);
    return v15;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f6(f6(), v2, v1);
FuzzerInjectionPoint(45);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(46);
f6();