
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new Int32Array(C0, -9894, -9894);
FuzzerInjectionPoint(4);
class C4 {

}
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    const v8 = a7[1];
FuzzerInjectionPoint(8);
    a6[2147483647] = a6;
FuzzerInjectionPoint(9);
    const v9 = a7 ?? a7;
FuzzerInjectionPoint(10);
    a7[16] = a7;
FuzzerInjectionPoint(11);
    a6[16] = a6;
FuzzerInjectionPoint(12);
    const v12 = {

        set e(a11) {
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    let v13;
FuzzerInjectionPoint(17);
    try { v13 = C4(-9894, v12, v8); } catch (e) {}
FuzzerInjectionPoint(18);
    a7 = Int32Array;
FuzzerInjectionPoint(19);
    new Uint8Array(189);
FuzzerInjectionPoint(20);
    new Int32Array(3082);
FuzzerInjectionPoint(21);
    new Float64Array(239);
FuzzerInjectionPoint(22);
    -3115n + -3115n;
FuzzerInjectionPoint(23);
    try { ("MIN_VALUE").lastIndexOf(C0); } catch (e) {}
FuzzerInjectionPoint(24);
    const v26 = [1815640915,-1024,-16,268435439,129,0,1763139665,-940820939,-128,5];
FuzzerInjectionPoint(25);
    v26[2] = v26;
FuzzerInjectionPoint(26);
    try {
FuzzerInjectionPoint(27);
        const v28 = Math.asin(Math);
FuzzerInjectionPoint(28);
        const v29 = v28 ^ v28;
FuzzerInjectionPoint(29);
        const v33 = {

            valueOf() {
FuzzerInjectionPoint(31);
                v13[Symbol];
FuzzerInjectionPoint(32);
                return v29;
FuzzerInjectionPoint(33);
            },

        };
FuzzerInjectionPoint(35);
    } catch(e34) {
FuzzerInjectionPoint(36);
        let e = v26;
FuzzerInjectionPoint(37);
    } finally {
FuzzerInjectionPoint(38);
        try {
FuzzerInjectionPoint(39);
        const t0 = "MIN_VALUE";
FuzzerInjectionPoint(40);
        t0(f5, Int32Array, -3115n, v3, v9);
FuzzerInjectionPoint(41);
        } catch (e) {}
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    v12.h = v12;
FuzzerInjectionPoint(44);
    function f37() {
FuzzerInjectionPoint(45);
        return "MIN_VALUE";
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    try { new f37(); } catch (e) {}
FuzzerInjectionPoint(48);
    class C39 extends f37 {

        #d = f37;

    }
FuzzerInjectionPoint(51);
    const v40 = new C39();
FuzzerInjectionPoint(52);
    try { v40(); } catch (e) {}
FuzzerInjectionPoint(53);
    const v42 = { ...v40 };
FuzzerInjectionPoint(54);
    v42.d = v42;
FuzzerInjectionPoint(55);
    return v12;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
f5(C4, C4);
FuzzerInjectionPoint(58);
f5(C4, C4);
FuzzerInjectionPoint(59);
const v45 = f5(C4, C4);
FuzzerInjectionPoint(60);
class C46 {

    constructor(a48, a49) {
FuzzerInjectionPoint(62);
        const t61 = this.e;
FuzzerInjectionPoint(63);
        t61(v45, this);
FuzzerInjectionPoint(64);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(65);
    }

    e = f5;

}
FuzzerInjectionPoint(68);
new C46(C4, f5);
FuzzerInjectionPoint(69);
new C46();
FuzzerInjectionPoint(70);
new C46();