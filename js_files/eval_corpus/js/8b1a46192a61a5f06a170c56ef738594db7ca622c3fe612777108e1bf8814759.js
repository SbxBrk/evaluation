
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = new Uint32Array(250);
FuzzerInjectionPoint(3);
v3[221];
FuzzerInjectionPoint(4);
v3[54] = v3;
FuzzerInjectionPoint(5);
2 - 2;
FuzzerInjectionPoint(6);
Int8Array.f = Int8Array;
FuzzerInjectionPoint(7);
new Int8Array(Int8Array);
FuzzerInjectionPoint(8);
try { new BigInt64Array(Uint32Array, Uint32Array, 250); } catch (e) {}
FuzzerInjectionPoint(9);
const v12 = new Uint32Array(0);
FuzzerInjectionPoint(10);
const v14 = Map?.constructor;
FuzzerInjectionPoint(11);
try { v14.bind(v14); } catch (e) {}
FuzzerInjectionPoint(12);
try { new v14(v12); } catch (e) {}
FuzzerInjectionPoint(13);
new Map();
FuzzerInjectionPoint(14);
class C18 {

    static h = 2;

    static a = v12;

    static 536870888;

    h = 250;

    constructor(a20, a21, a22, a23) {
FuzzerInjectionPoint(20);
        this[250] = this;
FuzzerInjectionPoint(21);
        a20--;
FuzzerInjectionPoint(22);
        a21 >> a21;
FuzzerInjectionPoint(23);
        a23--;
FuzzerInjectionPoint(24);
        -(a21 << a21);
FuzzerInjectionPoint(25);
        const v29 = a22 ^ a22;
FuzzerInjectionPoint(26);
        v29 >>> v29;
FuzzerInjectionPoint(27);
        a22.h;
FuzzerInjectionPoint(28);
        const v32 = typeof this;
FuzzerInjectionPoint(29);
        try { ("object").codePointAt(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(30);
        v32 === "object";
FuzzerInjectionPoint(31);
        const v36 = %WasmArray();
FuzzerInjectionPoint(32);
        a23.length;
FuzzerInjectionPoint(33);
    }

    e;

    [v0];

    [250];

}
FuzzerInjectionPoint(38);
C18[536870888] = C18;
FuzzerInjectionPoint(39);
const v38 = new C18(250, 250, 0, 0);
FuzzerInjectionPoint(40);
v38[250] = v38;
FuzzerInjectionPoint(41);
const v39 = new C18(0, 250, 2, 250);
FuzzerInjectionPoint(42);
v39[250] = v39;
FuzzerInjectionPoint(43);
new C18(0, 2, 2, 2);
FuzzerInjectionPoint(44);
function F41() {
FuzzerInjectionPoint(45);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(46);
}