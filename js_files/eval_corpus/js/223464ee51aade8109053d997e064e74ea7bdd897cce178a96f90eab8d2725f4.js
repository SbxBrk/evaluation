
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a3[16];
FuzzerInjectionPoint(5);
    const v5 = {};
FuzzerInjectionPoint(6);
    function f6(a7, a8) {
FuzzerInjectionPoint(7);
        const v9 = v5 != v5;
FuzzerInjectionPoint(8);
        v9 || v9;
FuzzerInjectionPoint(9);
        function f11(a12, a13, a14) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v17 = new SharedArrayBuffer(1024);
FuzzerInjectionPoint(12);
        function f18(a19, a20, a21, a22) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f18();
FuzzerInjectionPoint(15);
        const v28 = new ArrayBuffer(("pop").__proto__, ArrayBuffer);
FuzzerInjectionPoint(16);
        const v30 = new DataView(v28);
FuzzerInjectionPoint(17);
        let v31;
FuzzerInjectionPoint(18);
        try { v31 = v30.getBigUint64(); } catch (e) {}
FuzzerInjectionPoint(19);
        return v31;
FuzzerInjectionPoint(20);
        const v32 = new Uint32Array(v17);
FuzzerInjectionPoint(21);
        v32[79];
FuzzerInjectionPoint(22);
        let v36 = 1e-15;
FuzzerInjectionPoint(23);
        function* f38(a39, a40, a41, a42) {
FuzzerInjectionPoint(24);
            v36 = 0.1448691127490499;
FuzzerInjectionPoint(25);
            return C0;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        const t26 = -7631;
FuzzerInjectionPoint(28);
        t26[5] <<= -46553;
FuzzerInjectionPoint(29);
        function f43() {
FuzzerInjectionPoint(30);
            return eval();
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        function f46(a47, a48, a49) {
FuzzerInjectionPoint(33);
            return a48;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        return -46553;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    f6(f6, f6);
FuzzerInjectionPoint(38);
    f6();
FuzzerInjectionPoint(39);
    return v5;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
const v52 = f1(C0, C0);
FuzzerInjectionPoint(42);
class C53 {

    constructor(a55, a56) {
FuzzerInjectionPoint(44);
        f1(this, v52);
FuzzerInjectionPoint(45);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(46);
        f1(this, v52);
FuzzerInjectionPoint(47);
    }

}
FuzzerInjectionPoint(49);
new C53();