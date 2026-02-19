
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(2335);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    let v4 = -2147483649;
FuzzerInjectionPoint(4);
    const v9 = {

        m(a7, a8) {
FuzzerInjectionPoint(6);
            [v4,,a8] = 512;
FuzzerInjectionPoint(7);
            return a8;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return f3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
new Int32Array(1486);
FuzzerInjectionPoint(14);
const v15 = new Uint32Array(2175);
FuzzerInjectionPoint(15);
let v16 = -1000.0;
FuzzerInjectionPoint(16);
class C19 {

    static {
FuzzerInjectionPoint(18);
        this.f = f3;
FuzzerInjectionPoint(19);
        try { this(2335, this, C19, C19); } catch (e) {}
FuzzerInjectionPoint(20);
        const v22 = [-5,4,-40171];
FuzzerInjectionPoint(21);
        function f23(a24, a25, a26, a27) {
FuzzerInjectionPoint(22);
            const v33 = {

                [-2.0](a29, a30, a31, a32) {
FuzzerInjectionPoint(24);
                },

            };
FuzzerInjectionPoint(26);
            return v33;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        f23.prototype = f23;
FuzzerInjectionPoint(29);
        f23(v22);
FuzzerInjectionPoint(30);
        let v36;
FuzzerInjectionPoint(31);
        try {
FuzzerInjectionPoint(32);
        const t0 = "a";
FuzzerInjectionPoint(33);
        v36 = t0(false, -2.0, -2.0, "a");
FuzzerInjectionPoint(34);
        } catch (e) {}
FuzzerInjectionPoint(35);
        v36 ?? v36;
FuzzerInjectionPoint(36);
        super.f = this;
FuzzerInjectionPoint(37);
    }

    set e(a39) {
FuzzerInjectionPoint(39);
        Object.defineProperty(this, "h", { configurable: true, value: "a" });
FuzzerInjectionPoint(40);
        const v40 = %WasmArray();
FuzzerInjectionPoint(41);
        const v42 = Uint32Array();
FuzzerInjectionPoint(42);
        ArrayBuffer(a39, {});
FuzzerInjectionPoint(43);
        class C46 {

            valueOf(a48) {
FuzzerInjectionPoint(45);
            }

            static 536870887 = WeakMap;

        }
FuzzerInjectionPoint(48);
        function f49() {
FuzzerInjectionPoint(49);
            return v42;
FuzzerInjectionPoint(50);
        }
FuzzerInjectionPoint(51);
    }

}
FuzzerInjectionPoint(53);
C19[3300] = Uint32Array;
FuzzerInjectionPoint(54);
const v52 = Array(11);
FuzzerInjectionPoint(55);
v16 = C19[3300];
FuzzerInjectionPoint(56);
const v54 = new C19();
FuzzerInjectionPoint(57);
function f55(a56) {
FuzzerInjectionPoint(58);
    try { a56(v52); } catch (e) {}
FuzzerInjectionPoint(59);
    return C19;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
Object.defineProperty(v54, 8, { configurable: true, enumerable: true, set: f55 });
FuzzerInjectionPoint(62);
new C19();
FuzzerInjectionPoint(63);
new C19();
FuzzerInjectionPoint(64);
for (let v61 = 0; v61 < 5; v61++) {
FuzzerInjectionPoint(65);
    new WeakSet();
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
[1486,C19,2335,v54,f55];
FuzzerInjectionPoint(68);
[v15,v54];
FuzzerInjectionPoint(69);
[v15,-0.0];
FuzzerInjectionPoint(70);
Float32Array.prototype = Float32Array;
FuzzerInjectionPoint(71);
const v69 = new Float32Array(129);
FuzzerInjectionPoint(72);
const v70 = Array.prototype;
FuzzerInjectionPoint(73);
try { v70.p(v70); } catch (e) {}
FuzzerInjectionPoint(74);
v54[8] = Array(v16);
FuzzerInjectionPoint(75);
v69[58];
FuzzerInjectionPoint(76);
const v76 = new Uint16Array(6);
FuzzerInjectionPoint(77);
v76[3];
FuzzerInjectionPoint(78);
let v79;
FuzzerInjectionPoint(79);
try { v79 = Float32Array.from(-2.0); } catch (e) {}
FuzzerInjectionPoint(80);
const v80 = new Float32Array(3834);
FuzzerInjectionPoint(81);
class C82 {

}
FuzzerInjectionPoint(83);
try { C82(); } catch (e) {}
FuzzerInjectionPoint(84);
class C84 extends C82 {

}
FuzzerInjectionPoint(86);
function f87(a88) {
FuzzerInjectionPoint(87);
    const v91 = {

        set h(a90) {
FuzzerInjectionPoint(89);
        },

    };
FuzzerInjectionPoint(91);
    return "a";
FuzzerInjectionPoint(92);
}
FuzzerInjectionPoint(93);
f87("63515");
FuzzerInjectionPoint(94);
f87("undefined");
FuzzerInjectionPoint(95);
let v94;
FuzzerInjectionPoint(96);
try { v94 = C84(); } catch (e) {}
FuzzerInjectionPoint(97);
const v95 = {

    c: C84,

    f: -2.0,

    e: v94,

    ...v80,

    g: 129,

    ...v79,

    __proto__: C82,

    ["268435456"]: C82,

};
FuzzerInjectionPoint(107);
class C96 {

    1189984680;

    ["268435456"] = "268435456";

}
FuzzerInjectionPoint(111);
new C96();
FuzzerInjectionPoint(112);
class C98 extends C96 {

}