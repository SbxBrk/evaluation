
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    Number.isFinite(Infinity);
FuzzerInjectionPoint(3);
    const v11 = {

        [41803]: Infinity,

        a: "execution",

        c: Infinity,

        e: Infinity,

        f: "execution",

        g: 41803,

        257: f0,

        d: 41803,

        b: Infinity,

        4: "execution",

        __proto__: "execution",

        ["execution"]: "execution",

        o(a7, a8) {
FuzzerInjectionPoint(17);
            a7 = this;
FuzzerInjectionPoint(18);
            a7[127] = Infinity;
FuzzerInjectionPoint(19);
            try { new a8(); } catch (e) {}
FuzzerInjectionPoint(20);
            return 41803;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    v11[257];
FuzzerInjectionPoint(24);
    return v11;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
const v14 = f0();
FuzzerInjectionPoint(28);
const v15 = f0();
FuzzerInjectionPoint(29);
v15[41803] = v15;
FuzzerInjectionPoint(30);
function f16() {
FuzzerInjectionPoint(31);
    return v14;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f16.caller = f16;
FuzzerInjectionPoint(34);
~512;
FuzzerInjectionPoint(35);
new Uint8ClampedArray(512);
FuzzerInjectionPoint(36);
new Uint8Array(4);
FuzzerInjectionPoint(37);
let v27 = 16;
FuzzerInjectionPoint(38);
v27--;
FuzzerInjectionPoint(39);
new Uint8Array(v27);

function f31() {
FuzzerInjectionPoint(41);
    function f34(a35, a36, a37, a38) {
FuzzerInjectionPoint(42);
        a36[41803] = a36;
FuzzerInjectionPoint(43);
        [-163530867,-4294967295,a36,a37];
FuzzerInjectionPoint(44);
        return -4294967295;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    const v40 = f34(-2.0, v15, 512, -7.934380451229542e+307);
FuzzerInjectionPoint(47);
    v40 >>> v40;
FuzzerInjectionPoint(48);
    function f42(a43) {
FuzzerInjectionPoint(49);
        a43 >> a43;
FuzzerInjectionPoint(50);
        const v45 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(51);
        v45.a;
FuzzerInjectionPoint(52);
        const v47 = [536870912,4];
FuzzerInjectionPoint(53);
        Math.log2(v47 >> 45324);
FuzzerInjectionPoint(54);
        v45.a;
FuzzerInjectionPoint(55);
        try {
FuzzerInjectionPoint(56);
            new f16();
FuzzerInjectionPoint(57);
        } catch(e54) {
FuzzerInjectionPoint(58);
        }
FuzzerInjectionPoint(59);
        v45.b = -163530867;
FuzzerInjectionPoint(60);
        return v47;
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    f42(-4294967295);
FuzzerInjectionPoint(63);
    return f31;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
f31();
FuzzerInjectionPoint(66);
f31();
FuzzerInjectionPoint(67);
%OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(68);
f31();