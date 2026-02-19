
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = 9007199254740992n;
FuzzerInjectionPoint(4);
    this.f = 7n;
FuzzerInjectionPoint(5);
    const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(11);
    const v10 = ({}).__defineSetter__;
FuzzerInjectionPoint(12);
    try { v10.apply("6r"); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = new F3(2n, 2n);
FuzzerInjectionPoint(15);
v12.console;
FuzzerInjectionPoint(16);
[536870912,4] >> 45324;
FuzzerInjectionPoint(17);
const v20 = new Int16Array([Date]);
FuzzerInjectionPoint(18);
v20.reverse();
FuzzerInjectionPoint(19);
v12.c = v12;
FuzzerInjectionPoint(20);
const v22 = new F3(2n, 9007199254740992n);
FuzzerInjectionPoint(21);
const v23 = new F3(7n, 7n);
FuzzerInjectionPoint(22);
let v26 = 9;
FuzzerInjectionPoint(23);
v26--;
FuzzerInjectionPoint(24);
const v28 = [-796585868,-350758548,2147483647,536870887,64,2147483648];
FuzzerInjectionPoint(25);
v28[2] = v28;
FuzzerInjectionPoint(26);
[0,-27198,8,32003,1081403386];
FuzzerInjectionPoint(27);
const v31 = [1073741825];
FuzzerInjectionPoint(28);
const v34 = Math.round(268435441);
FuzzerInjectionPoint(29);
const t32 = {};
FuzzerInjectionPoint(30);
t32.b = v34;
FuzzerInjectionPoint(31);
function f36(a37, a38) {
FuzzerInjectionPoint(32);
    a37 ?? a37;
FuzzerInjectionPoint(33);
    a38 ?? a38;
FuzzerInjectionPoint(34);
    const v42 = gc();
FuzzerInjectionPoint(35);
    v42 ?? v42;
FuzzerInjectionPoint(36);
    return 1073741825;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
v31.valueOf = f36;
FuzzerInjectionPoint(39);
v31.splice(1073741825, v31);
FuzzerInjectionPoint(40);
const v45 = [13,-16928,-60143,6,3,4294967296,-64745,64748,7,-11];
FuzzerInjectionPoint(41);
function f46(a47, a48, a49, a50) {
FuzzerInjectionPoint(42);
    a47 | a47;
FuzzerInjectionPoint(43);
    a48.b = a48;
FuzzerInjectionPoint(44);
    a50[5];
FuzzerInjectionPoint(45);
    const v57 = {

        536870887: F3,

        f: a50,

        get d() {
FuzzerInjectionPoint(49);
            super.f ??= a50;
FuzzerInjectionPoint(50);
            return v23;
FuzzerInjectionPoint(51);
        },

        c: a47,

        get b() {
FuzzerInjectionPoint(54);
            v28.length ||= a49;
FuzzerInjectionPoint(55);
            this.length = 1;
FuzzerInjectionPoint(56);
            return v45;
FuzzerInjectionPoint(57);
        },

    };
FuzzerInjectionPoint(59);
    return v57;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
const v58 = f46(9007199254740992n, v22, v26, v45);
FuzzerInjectionPoint(62);
v58.b;
FuzzerInjectionPoint(63);
f46(7n, v58, 65535, F3);
FuzzerInjectionPoint(64);
f46(9007199254740992n, v23, 65535, v28);
FuzzerInjectionPoint(65);
let v62 = 1401;
FuzzerInjectionPoint(66);
v62++;
FuzzerInjectionPoint(67);
const v65 = new Int16Array(v62);
FuzzerInjectionPoint(68);
v65[936] = v65;