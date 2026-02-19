
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(3);
FuzzerInjectionPoint(2);
new BigInt64Array(10);
FuzzerInjectionPoint(3);
new Uint8ClampedArray(2572);
FuzzerInjectionPoint(4);
new Int16Array(136);
FuzzerInjectionPoint(5);
new Uint32Array(14);
FuzzerInjectionPoint(6);
new Int16Array(189);
FuzzerInjectionPoint(7);
[10000];
FuzzerInjectionPoint(8);
const v20 = [8,1024,23499,268435441,268435439,54851];
FuzzerInjectionPoint(9);
class C24 {

    c = "exp";

    static {
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v29 = new C24();
FuzzerInjectionPoint(15);
delete v29.c;
FuzzerInjectionPoint(16);
[-3.0,1.0,-199.14121431626938];
FuzzerInjectionPoint(17);
const v33 = { ...v29 };
FuzzerInjectionPoint(18);
gc();
FuzzerInjectionPoint(19);
const v44 = %WasmStruct();
FuzzerInjectionPoint(20);
class C45 {

    static [1.5554632819502635e+308] = 1.5554632819502635e+308;

}
FuzzerInjectionPoint(23);
function f46() {
FuzzerInjectionPoint(24);
    return 3.0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
function f47(a48) {
FuzzerInjectionPoint(27);
    new Int8Array(Int8Array);
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
Object.defineProperty(C45, "d", { get: f46, set: f47 });
FuzzerInjectionPoint(30);
[-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(31);
247 == 247;
FuzzerInjectionPoint(32);
C45.d = C45;
FuzzerInjectionPoint(33);
try { new BigInt64Array(Uint8ClampedArray, BigInt64Array, 9007199254740991); } catch (e) {}
FuzzerInjectionPoint(34);
const v60 = [];
FuzzerInjectionPoint(35);
function f61() {
FuzzerInjectionPoint(36);
    const v66 = {

        a: BigInt64Array,

        [v60]: 3.0,

        ...v20,

        9: 3,

        d: Uint16Array,

        g: v20,

        ...v33,

        h: 9007199254740991,

        ...C45,

        __proto__: v60,

        valueOf() {
FuzzerInjectionPoint(48);
            try { this.reverse(); } catch (e) {}
FuzzerInjectionPoint(49);
            try { ("dNd").small(); } catch (e) {}
FuzzerInjectionPoint(50);
            const t2 = "dNd";
FuzzerInjectionPoint(51);
            t2[2699094064] -= v60;
FuzzerInjectionPoint(52);
            return this;
FuzzerInjectionPoint(53);
        },

    };
FuzzerInjectionPoint(55);
    try { v66.reduce(64); } catch (e) {}
FuzzerInjectionPoint(56);
    const v68 = v66.valueOf(v66, v20, 64, v66, v66);
FuzzerInjectionPoint(57);
    try { v68.entries(); } catch (e) {}
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
f61 ?? f61;
FuzzerInjectionPoint(60);
for (let v71 = 0; v71 < 100; v71++) {
FuzzerInjectionPoint(61);
    const v72 = f61();
FuzzerInjectionPoint(62);
    const v73 = v72 ?? v72;
FuzzerInjectionPoint(63);
    v73 ?? v73;
FuzzerInjectionPoint(64);
}