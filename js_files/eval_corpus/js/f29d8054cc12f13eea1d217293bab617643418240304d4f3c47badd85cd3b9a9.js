
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
const v5 = new Set();
FuzzerInjectionPoint(3);
let v6 = [0.8906286275430941,-1000000000.0,v5,-1000000000.0,0.8906286275430941];
FuzzerInjectionPoint(4);
const v7 = [-1000000000000.0,v5,-1000000000000.0,Set,Set];
FuzzerInjectionPoint(5);
[Set,0.8906286275430941,-1000000000000.0,0.8906286275430941,v6];
FuzzerInjectionPoint(6);
class C9 {

    [Set] = -1000000000000.0;

    p(a11, a12) {
FuzzerInjectionPoint(9);
        const t8 = {};
FuzzerInjectionPoint(10);
        t8.h = this;
FuzzerInjectionPoint(11);
        const v14 = {};
FuzzerInjectionPoint(12);
        v14.h = this;
FuzzerInjectionPoint(13);
        v14.c = this;
FuzzerInjectionPoint(14);
        const v15 = {};
FuzzerInjectionPoint(15);
        v15.h = this;
FuzzerInjectionPoint(16);
        v15.c = this;
FuzzerInjectionPoint(17);
        v15.a = a12;
FuzzerInjectionPoint(18);
        const v16 = {};
FuzzerInjectionPoint(19);
        v16.h = this;
FuzzerInjectionPoint(20);
        v16.c = this;
FuzzerInjectionPoint(21);
        v16.d = this;
FuzzerInjectionPoint(22);
        return v5;
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
const v17 = new C9();
FuzzerInjectionPoint(26);
new C9();
FuzzerInjectionPoint(27);
new C9();
FuzzerInjectionPoint(28);
v6 = v7;
FuzzerInjectionPoint(29);
const v24 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

    0x01, 0x60, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01,

    0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x0D, 0x03, 0x01, 0x00,

    0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74,

    0x30, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(36);
try { C9(); } catch (e) {}
FuzzerInjectionPoint(37);
Object.defineProperty(v17, 10, { value: v5 });
FuzzerInjectionPoint(38);
const t43 = {};
FuzzerInjectionPoint(39);
t43.e = Set;
FuzzerInjectionPoint(40);
const v27 = {};
FuzzerInjectionPoint(41);
v27.e = Set;
FuzzerInjectionPoint(42);
v27.a = v17;
FuzzerInjectionPoint(43);
const v28 = {};
FuzzerInjectionPoint(44);
v28.e = Set;
FuzzerInjectionPoint(45);
v28.a = v17;
FuzzerInjectionPoint(46);
v28.b = v7;
FuzzerInjectionPoint(47);
const v29 = {};
FuzzerInjectionPoint(48);
v29.e = Set;
FuzzerInjectionPoint(49);
v29.a = v17;
FuzzerInjectionPoint(50);
v29.b = -1000000000000.0;