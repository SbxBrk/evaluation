
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 1073741823;
FuzzerInjectionPoint(2);
class C3 {

    n(a5, a6) {
FuzzerInjectionPoint(4);
        let v4 = this;
FuzzerInjectionPoint(5);
        let v7;
FuzzerInjectionPoint(6);
        try { v7 = ("p").trimRight(); } catch (e) {}
FuzzerInjectionPoint(7);
        [v7,v4] = a5;
FuzzerInjectionPoint(8);
        let v8;
FuzzerInjectionPoint(9);
        try { v8 = new a5("p", v4); } catch (e) {}
FuzzerInjectionPoint(10);
        try { new v7(a5, v8, a6); } catch (e) {}
FuzzerInjectionPoint(11);
        v1 ^= v1;
FuzzerInjectionPoint(12);
        new Proxy(v8, {});
FuzzerInjectionPoint(13);
        return a6;
FuzzerInjectionPoint(14);
    }

    static a;

    static e;

    static #c = 14;

}
FuzzerInjectionPoint(19);
const v13 = new C3();
FuzzerInjectionPoint(20);
v13[7] = C3;
FuzzerInjectionPoint(21);
const v14 = new C3();
FuzzerInjectionPoint(22);
const v15 = new C3();
FuzzerInjectionPoint(23);
v13[257] = v15;
FuzzerInjectionPoint(24);
gc();
FuzzerInjectionPoint(25);
v13[7];
FuzzerInjectionPoint(26);
let v22 = 1.0;
FuzzerInjectionPoint(27);
v22++;
FuzzerInjectionPoint(28);
Math.cosh(-4096);
FuzzerInjectionPoint(29);
Math.log(v1);
FuzzerInjectionPoint(30);
class C32 {

    #m(a34, a35, a36) {
FuzzerInjectionPoint(32);
        const v37 = 4294967296n === this;
FuzzerInjectionPoint(33);
        const v38 = %WasmStruct();
FuzzerInjectionPoint(34);
        function F39(a41, a42) {
FuzzerInjectionPoint(35);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
            this.a = v37;
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        const v43 = new F39(v15, "object");
FuzzerInjectionPoint(39);
        const v44 = new F39(v43, v14);
FuzzerInjectionPoint(40);
        new F39(-1n, v44);
FuzzerInjectionPoint(41);
        return v13;
FuzzerInjectionPoint(42);
    }

    0;

    static 65535 = 4294967296n;

    3554;

    268435456 = v15;

}
FuzzerInjectionPoint(48);
new C32();
FuzzerInjectionPoint(49);
new C32();
FuzzerInjectionPoint(50);
new C32();
FuzzerInjectionPoint(51);
/\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(52);
const v54 = Array();
FuzzerInjectionPoint(53);
function f56() {
FuzzerInjectionPoint(54);
    function f58(a59) {
FuzzerInjectionPoint(55);
        new Uint8Array(8);
FuzzerInjectionPoint(56);
        new Uint8Array(2522);
FuzzerInjectionPoint(57);
        new BigInt64Array(7);
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
    function f69(a70, a71) {
FuzzerInjectionPoint(60);
        class C72 extends f58 {

        }
FuzzerInjectionPoint(62);
        for (let v73 = 0; v73 < 5; v73++) {
FuzzerInjectionPoint(63);
            C72["p" + v73] = v73;
FuzzerInjectionPoint(64);
        }
FuzzerInjectionPoint(65);
        return a70;
FuzzerInjectionPoint(66);
    }
FuzzerInjectionPoint(67);
    f58.toString = f69;
FuzzerInjectionPoint(68);
    function f76(a77, a78, a79) {
FuzzerInjectionPoint(69);
        const v81 = f58 * 23588;
FuzzerInjectionPoint(70);
        v81 ** v81;
FuzzerInjectionPoint(71);
    }
FuzzerInjectionPoint(72);
    f76();
FuzzerInjectionPoint(73);
    try { v54(); } catch (e) {}
FuzzerInjectionPoint(74);
    class C85 {

        constructor(a87, a88) {
FuzzerInjectionPoint(76);
            (this / -15) % -15;
FuzzerInjectionPoint(77);
        }

    }
FuzzerInjectionPoint(79);
    f58();
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
f56();
FuzzerInjectionPoint(82);
f56();
FuzzerInjectionPoint(83);
%OptimizeMaglevOnNextCall(f56);
FuzzerInjectionPoint(84);
f56();