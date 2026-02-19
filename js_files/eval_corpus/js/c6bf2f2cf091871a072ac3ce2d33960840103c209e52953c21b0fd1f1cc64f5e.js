
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2031549644,-65535,16,664384876,-8,1073741823,-729796373];
FuzzerInjectionPoint(2);
const v1 = [5,7,7,-60489,-15157];
FuzzerInjectionPoint(3);
const v3 = [v1,v1,v0,[-8,-1250294339,2147483649,1139073511,65535]];
FuzzerInjectionPoint(4);
const v4 = [v3,v3,v0,v0,v1];
FuzzerInjectionPoint(5);
const v5 = [v0,v3];
FuzzerInjectionPoint(6);
v5[1] = v5;
FuzzerInjectionPoint(7);
class C6 {

    static #m(a8, a9, a10) {
FuzzerInjectionPoint(9);
        const v13 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

            0x05, 0x03, 0x01, 0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x07,

            0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x01, 0x00,

            0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(16);
        v13.exports;
FuzzerInjectionPoint(17);
        try { new a9(v1); } catch (e) {}
FuzzerInjectionPoint(18);
        const v18 = %WasmStruct();
FuzzerInjectionPoint(19);
        let {"length":v19,} = v4;
FuzzerInjectionPoint(20);
        return v0;
FuzzerInjectionPoint(21);
    }

    8;

    158 = v0;

    static a;

    f;

    9;

}
FuzzerInjectionPoint(28);
const v24 = new C6();
FuzzerInjectionPoint(29);
const v25 = new C6();
FuzzerInjectionPoint(30);
v25[158];
FuzzerInjectionPoint(31);
new C6();
FuzzerInjectionPoint(32);
[v24];
FuzzerInjectionPoint(33);
[v1];
FuzzerInjectionPoint(34);
[v5,v3];
FuzzerInjectionPoint(35);
class C32 {

}
FuzzerInjectionPoint(37);
const v45 = {

    [536870912n]: C32,

    toString(a34, a35, a36, a37) {
FuzzerInjectionPoint(40);
        a37 & -2.0;
FuzzerInjectionPoint(41);
        const v42 = 10000 - C6;
FuzzerInjectionPoint(42);
        -10000;
FuzzerInjectionPoint(43);
        Math.round(v42);
FuzzerInjectionPoint(44);
        return a36;
FuzzerInjectionPoint(45);
    },

};
FuzzerInjectionPoint(47);
gc();
FuzzerInjectionPoint(48);
for (const v48 in v45) {
FuzzerInjectionPoint(49);
}