
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    valueOf() {
FuzzerInjectionPoint(3);
        this ?? this;
FuzzerInjectionPoint(4);
        let v4 = new WebAssembly.Global({ value: "f64", mutable: false }, -2.220446049250313e-16);
FuzzerInjectionPoint(5);
        this[65537] = null;
FuzzerInjectionPoint(6);
        return null;
FuzzerInjectionPoint(7);
    }

    static o() {
FuzzerInjectionPoint(9);
        let v5 = this;
FuzzerInjectionPoint(10);
        v5 ||= v5;
FuzzerInjectionPoint(11);
        const v6 = %WasmArray();
FuzzerInjectionPoint(12);
        super[v6] = v6;
FuzzerInjectionPoint(13);
        return null;
FuzzerInjectionPoint(14);
    }

    static f;

    static e;

    [null] = null;

}
FuzzerInjectionPoint(19);
const v7 = new C1();
FuzzerInjectionPoint(20);
C1.null = C1;
FuzzerInjectionPoint(21);
const v8 = new C1();
FuzzerInjectionPoint(22);
let v13;
FuzzerInjectionPoint(23);
try { v13 = ("setMonth").fixed(); } catch (e) {}
FuzzerInjectionPoint(24);
("setMonth").normalize();
FuzzerInjectionPoint(25);
const v15 = [null];
FuzzerInjectionPoint(26);
const v16 = [C1,v7,v15,v8,v15];
FuzzerInjectionPoint(27);
[null,null];
FuzzerInjectionPoint(28);
207 >>> 207;
FuzzerInjectionPoint(29);
new Uint8ClampedArray();
FuzzerInjectionPoint(30);
0 - 0;
FuzzerInjectionPoint(31);
new Float64Array();
FuzzerInjectionPoint(32);
let v26 = 3;
FuzzerInjectionPoint(33);
v26--;
FuzzerInjectionPoint(34);
function f29(a30, a31, a32) {
FuzzerInjectionPoint(35);
    return { h: a30, 9: v8 };
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f29(v13);
FuzzerInjectionPoint(38);
f29(207, v13, v16);
FuzzerInjectionPoint(39);
new Uint32Array(v26);
FuzzerInjectionPoint(40);
const v37 = `
FuzzerInjectionPoint(41);
    const v42 = {

        [undefined](a40, a41) {
FuzzerInjectionPoint(43);
        },

    };
FuzzerInjectionPoint(45);
    const v43 = v42?.__lookupGetter__;
FuzzerInjectionPoint(46);
    try { new v43(undefined); } catch (e) {}
FuzzerInjectionPoint(47);
    const v45 = v8 > 207;
FuzzerInjectionPoint(48);
    v45 && v45;
FuzzerInjectionPoint(49);
    function F47(a49, a50) {
FuzzerInjectionPoint(50);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(51);
        this.f = a50;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    new F47(-16, 56654);
FuzzerInjectionPoint(54);
    new F47(207, -14);
FuzzerInjectionPoint(55);
    const v53 = new F47(-14, 56654);
FuzzerInjectionPoint(56);
    v53.a = v53;
FuzzerInjectionPoint(57);
    function f54(a55, a56) {
FuzzerInjectionPoint(58);
        try { a56(); } catch (e) {}
FuzzerInjectionPoint(59);
        gc();
FuzzerInjectionPoint(60);
        for (let v60 = 0; v60 < 100; v60++) {
FuzzerInjectionPoint(61);
        }
FuzzerInjectionPoint(62);
        return undefined;
FuzzerInjectionPoint(63);
    }
FuzzerInjectionPoint(64);
    f54.arguments = f54;
FuzzerInjectionPoint(65);
`;
FuzzerInjectionPoint(66);
const v62 = eval(v37);
FuzzerInjectionPoint(67);
v62 ?? v62;