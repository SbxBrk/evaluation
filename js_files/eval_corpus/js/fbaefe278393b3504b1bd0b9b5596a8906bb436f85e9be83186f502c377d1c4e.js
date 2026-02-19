
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array(Int32Array, Int32Array, Int32Array);
FuzzerInjectionPoint(2);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    a5[2147483647] = a5;
FuzzerInjectionPoint(7);
    const v7 = a6[16];
FuzzerInjectionPoint(8);
    const v8 = v7 ?? v7;
FuzzerInjectionPoint(9);
    a6[16] = a6;
FuzzerInjectionPoint(10);
    a5[16] = a5;
FuzzerInjectionPoint(11);
    const v11 = {

        set e(a10) {
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    -3115n + -3115n;
FuzzerInjectionPoint(16);
    const v15 = [1815640915,-1024,-16,268435439,129,0,1763139665,-940820939,-128,5];
FuzzerInjectionPoint(17);
    try {
FuzzerInjectionPoint(18);
        const v17 = Math.asin(Math);
FuzzerInjectionPoint(19);
        v17 ^ v17;
FuzzerInjectionPoint(20);
    } catch(e19) {
FuzzerInjectionPoint(21);
        let e = v15;
FuzzerInjectionPoint(22);
    } finally {
FuzzerInjectionPoint(23);
        try {
FuzzerInjectionPoint(24);
        const t0 = "MIN_VALUE";
FuzzerInjectionPoint(25);
        t0(f4, Int32Array, -3115n, v1, v8);
FuzzerInjectionPoint(26);
        } catch (e) {}
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    v11.h = v11;
FuzzerInjectionPoint(29);
    function f22() {
FuzzerInjectionPoint(30);
        return f22;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    class C23 extends f22 {

        #d = f22;

    }
FuzzerInjectionPoint(35);
    C23.d = C23;
FuzzerInjectionPoint(36);
    const v24 = new C23();
FuzzerInjectionPoint(37);
    const v25 = { ...v24 };
FuzzerInjectionPoint(38);
    return v11;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
let v26;
FuzzerInjectionPoint(41);
try { v26 = f4(Int32Array, v2); } catch (e) {}
FuzzerInjectionPoint(42);
f4(C3, C3);
FuzzerInjectionPoint(43);
f4(C3, C3);
FuzzerInjectionPoint(44);
const v29 = f4(C3, C3);
FuzzerInjectionPoint(45);
class C30 {

    constructor(a32, a33) {
FuzzerInjectionPoint(47);
        const t46 = this.e;
FuzzerInjectionPoint(48);
        t46(v29, this);
FuzzerInjectionPoint(49);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(50);
    }

    e = f4;

}
FuzzerInjectionPoint(53);
new C30(v2, v26);
FuzzerInjectionPoint(54);
new C30();
FuzzerInjectionPoint(55);
new C30(C30, v2);