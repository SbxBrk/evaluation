
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C1 {

    #n() {
FuzzerInjectionPoint(4);
        const v3 = v0[this];
FuzzerInjectionPoint(5);
        let v4;
FuzzerInjectionPoint(6);
        try { v4 = new v3(this, v3, v0, v0); } catch (e) {}
FuzzerInjectionPoint(7);
        try { this.o(this, v0, v4, v0, this); } catch (e) {}
FuzzerInjectionPoint(8);
        let v7 = "toJSON";
FuzzerInjectionPoint(9);
        try { v0.toString(); } catch (e) {}
FuzzerInjectionPoint(10);
        this >>> -2;
FuzzerInjectionPoint(11);
        -(-2);
FuzzerInjectionPoint(12);
        Math.abs(-2);
FuzzerInjectionPoint(13);
        ++v7;
FuzzerInjectionPoint(14);
        return v0;
FuzzerInjectionPoint(15);
    }

    [v0] = v0;

    static [v0] = v0;

    g;

    static 665 = v0;

    static h = v0;

    static d;

}
FuzzerInjectionPoint(23);
new C1();
FuzzerInjectionPoint(24);
new C1();
FuzzerInjectionPoint(25);
const v19 = new C1();
FuzzerInjectionPoint(26);
const v20 = /[zr]/udsgiy;
FuzzerInjectionPoint(27);
/LZ(x)(x)(x)\4*/y;
FuzzerInjectionPoint(28);
v19[268435440];
FuzzerInjectionPoint(29);
try { C1.shift(v20, v0); } catch (e) {}
FuzzerInjectionPoint(30);
C1.__proto__;
FuzzerInjectionPoint(31);
new Uint32Array(402);
FuzzerInjectionPoint(32);
new Int8Array(12);
FuzzerInjectionPoint(33);
new Uint8Array(129);
FuzzerInjectionPoint(34);
/j(ab|cde)\1/mvgiy;
FuzzerInjectionPoint(35);
[-1699195788,-8,-427340632];
FuzzerInjectionPoint(36);
[-1388506210,536870888,-61898];
FuzzerInjectionPoint(37);
[-58430,577953843,0,9007199254740990,4096,-4096,257,55713,34129];
FuzzerInjectionPoint(38);
class C40 extends Set {

    m(a42, a43) {
FuzzerInjectionPoint(40);
        const v51 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x06,

            0x01, 0x60, 0x01, 0x7C, 0x01, 0x7F, 0x03, 0x02, 0x01, 0x00,

            0x04, 0x01, 0x00, 0x05, 0x03, 0x01, 0x04, 0x02, 0x06, 0x01,

            0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00, 0x09,

            0x01, 0x00, 0x0A, 0x22, 0x01, 0x20, 0x04, 0x01, 0x7E, 0x01,

            0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x42, 0x0A, 0x21, 0x01, 0x20,

            0x01, 0x35, 0x00, 0x07, 0x21, 0x02, 0x42, 0x06, 0x21, 0x03,

            0x20, 0x03, 0x31, 0x00, 0x02, 0x21, 0x04, 0x0B,

        ])));
FuzzerInjectionPoint(50);
    }

}
FuzzerInjectionPoint(52);
const v52 = new C40();
FuzzerInjectionPoint(53);
function F53(a55, a56) {
FuzzerInjectionPoint(54);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(55);
    try { a55.m(C40, this, v52); } catch (e) {}
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
new F53(v52);