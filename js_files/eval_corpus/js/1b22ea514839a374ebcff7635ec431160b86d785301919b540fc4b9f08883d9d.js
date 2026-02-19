
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6, a7) {
FuzzerInjectionPoint(2);
    ("63515").constructor.fromCodePoint("63515", -1142694955n);
FuzzerInjectionPoint(3);
    new Int32Array();
FuzzerInjectionPoint(4);
    return f5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
try { f5(); } catch (e) {}
FuzzerInjectionPoint(7);
class C16 {

    constructor(a18, a19) {
FuzzerInjectionPoint(9);
        const v20 = this.e;
FuzzerInjectionPoint(10);
        try { v20(); } catch (e) {}
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
    }

    e = f5;

}
FuzzerInjectionPoint(15);
new C16();
FuzzerInjectionPoint(16);
new C16();
FuzzerInjectionPoint(17);
function F25(a27, a28) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    this.b = -1142694955n;
FuzzerInjectionPoint(20);
    this.c = -64252n;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v29 = new F25(-1157189, -64252n);
FuzzerInjectionPoint(23);
const v30 = new F25(v29, 11450n);
FuzzerInjectionPoint(24);
const v31 = new F25(F25, 11450n);
FuzzerInjectionPoint(25);
function F32(a34, a35, a36, a37) {
FuzzerInjectionPoint(26);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
    this.e = a35;
FuzzerInjectionPoint(28);
    this.g = a37;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
new F32(11450n, v30, v31, -1293407920);
FuzzerInjectionPoint(31);
new F32(-64252n, v31, v31, -1293407920);
FuzzerInjectionPoint(32);
new F32(-1142694955n, v31, v31, 65536);
FuzzerInjectionPoint(33);
const v41 = {};
FuzzerInjectionPoint(34);
function f42() {
FuzzerInjectionPoint(35);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    const v44 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(38);
    const v45 = v44.call(v41);
FuzzerInjectionPoint(39);
    const v46 = [f42];
FuzzerInjectionPoint(40);
    const v47 = v46.push(v45);
FuzzerInjectionPoint(41);
    const v52 = {

        valueOf(a49) {
FuzzerInjectionPoint(43);
            %VerifyType(v46);
FuzzerInjectionPoint(44);
            return v44;
FuzzerInjectionPoint(45);
        },

        ...v30,

        __proto__: -1142694955n,

        maxByteLength: v47,

        set a(a51) {
FuzzerInjectionPoint(50);
            super[a51] = this;
FuzzerInjectionPoint(51);
        },

    };
FuzzerInjectionPoint(53);
    return v41;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f42();
FuzzerInjectionPoint(56);
f42();
FuzzerInjectionPoint(57);
%OptimizeMaglevOnNextCall(f42);
FuzzerInjectionPoint(58);
f42();