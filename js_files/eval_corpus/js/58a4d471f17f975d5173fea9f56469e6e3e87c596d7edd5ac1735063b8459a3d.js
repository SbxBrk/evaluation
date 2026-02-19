
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {

        set e(a2) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = f0();
FuzzerInjectionPoint(9);
const v5 = f0();
FuzzerInjectionPoint(10);
const v6 = f0();
FuzzerInjectionPoint(11);
v6.c;
FuzzerInjectionPoint(12);
const v8 = [v6];
FuzzerInjectionPoint(13);
const v9 = v8.values;
FuzzerInjectionPoint(14);
try { v9(); } catch (e) {}
FuzzerInjectionPoint(15);
[v4,v6,v5];
FuzzerInjectionPoint(16);
const v12 = [v8,f0,v5,v4];
FuzzerInjectionPoint(17);
function f13() {
FuzzerInjectionPoint(18);
    return v12;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
function f14() {
FuzzerInjectionPoint(21);
    return f14;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
9223372036854775807 >> 9223372036854775807;
FuzzerInjectionPoint(24);
const v18 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(30);
let {"exports":v19,} = v18;
FuzzerInjectionPoint(31);
v19.b = v19;
FuzzerInjectionPoint(32);
try { v19(v19, v19, v18, 687n); } catch (e) {}
FuzzerInjectionPoint(33);
`e`;