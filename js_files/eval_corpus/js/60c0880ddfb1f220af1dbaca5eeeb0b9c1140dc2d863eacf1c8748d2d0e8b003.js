
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-62312,10000];
FuzzerInjectionPoint(2);
let v2 = [4294967295,64,65536,52354,12,-1763794037,1143967017];
FuzzerInjectionPoint(3);
const v3 = [54044,-9223372036854775807,-8,2];
FuzzerInjectionPoint(4);
class C4 {

}
FuzzerInjectionPoint(6);
const v5 = new C4();
FuzzerInjectionPoint(7);
v5[0] = 268435441;
FuzzerInjectionPoint(8);
const v7 = new Set();
FuzzerInjectionPoint(9);
function f8() {
FuzzerInjectionPoint(10);
    let [v9] = v7;
FuzzerInjectionPoint(11);
    const v15 = {

        p(a11, a12) {
FuzzerInjectionPoint(13);
            v5[0];
FuzzerInjectionPoint(14);
            let v14 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(15);
            v14.g = v1;
FuzzerInjectionPoint(16);
            return v14;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    let v16;
FuzzerInjectionPoint(20);
    try { v16 = v15.p(); } catch (e) {}
FuzzerInjectionPoint(21);
    let v17;
FuzzerInjectionPoint(22);
    try { v17 = v15.p(); } catch (e) {}
FuzzerInjectionPoint(23);
    v17.g = v17;
FuzzerInjectionPoint(24);
    try { Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(25);
    function f20() {
FuzzerInjectionPoint(26);
        try { v16(1820, 1820, Uint8Array, v5, 1820); } catch (e) {}
FuzzerInjectionPoint(27);
        const v23 = new Set();
FuzzerInjectionPoint(28);
        v23[2152] %= 1820;
FuzzerInjectionPoint(29);
        v2 *= v3;
FuzzerInjectionPoint(30);
        Array(1820).push();
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    f20();
FuzzerInjectionPoint(33);
    f20();
FuzzerInjectionPoint(34);
    return f8;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v29 = f8();
FuzzerInjectionPoint(37);
f8();
FuzzerInjectionPoint(38);
const v31 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(39);
function f32(a33, a34) {
FuzzerInjectionPoint(40);
    %OptimizeFunctionOnNextCall(v29);
FuzzerInjectionPoint(41);
    v29();
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
v31.toString = f32;
FuzzerInjectionPoint(44);
class C36 extends Set {

    [v31] = v31;

}