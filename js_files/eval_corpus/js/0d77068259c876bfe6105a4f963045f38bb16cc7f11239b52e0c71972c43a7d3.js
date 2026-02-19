
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = a6;
FuzzerInjectionPoint(4);
    this.e = -12;
FuzzerInjectionPoint(5);
    this.b = a5;
FuzzerInjectionPoint(6);
    this.h = -12;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F3(-5, 1372376800);
FuzzerInjectionPoint(9);
const v8 = new F3(-12, 1372376800);
FuzzerInjectionPoint(10);
const v9 = new F3(-5, -12);
FuzzerInjectionPoint(11);
const v10 = [v8,v8];
FuzzerInjectionPoint(12);
[1372376800,[v10,v10,v10,v9,v9],-12];
FuzzerInjectionPoint(13);
new Float64Array(255);
FuzzerInjectionPoint(14);
new BigUint64Array(2);
FuzzerInjectionPoint(15);
new Int32Array(6);
FuzzerInjectionPoint(16);
function F22() {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
    this.a = 1925779716;
FuzzerInjectionPoint(19);
    this.e = 1925779716;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v25 = new F22();
FuzzerInjectionPoint(22);
new F22();
FuzzerInjectionPoint(23);
new F22();
FuzzerInjectionPoint(24);
new Array(128);
FuzzerInjectionPoint(25);
class C37 extends Array {

    get g() {
FuzzerInjectionPoint(27);
        `Tjn${-2053101372}setMonth${this}4294967295`;
FuzzerInjectionPoint(28);
        delete Array[this];
FuzzerInjectionPoint(29);
        -13 >> -11;
FuzzerInjectionPoint(30);
        Math.atanh(-1.6748142045965508);
FuzzerInjectionPoint(31);
    }

}
FuzzerInjectionPoint(33);
const v47 = new C37();
FuzzerInjectionPoint(34);
function f48() {
FuzzerInjectionPoint(35);
    Array(-2053101372);
FuzzerInjectionPoint(36);
    return -12;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
v47.constructor = f48;
FuzzerInjectionPoint(39);
try { v47.concat(v25); } catch (e) {}
FuzzerInjectionPoint(40);
function f53(a54) {
FuzzerInjectionPoint(41);
    return a54;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
function f55() {
FuzzerInjectionPoint(44);
    return -11;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
function f56(a57) {
FuzzerInjectionPoint(47);
    class C58 {

    }
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
Object.defineProperty(f53, "e", { enumerable: true, get: f55, set: f56 });
FuzzerInjectionPoint(51);
f53.e = f53;
FuzzerInjectionPoint(52);
const v64 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x10,

    0x03, 0x60, 0x01, 0x6F, 0x01, 0x6F, 0x60, 0x00, 0x01, 0x6F,

    0x60, 0x03, 0x7F, 0x7C, 0x7D, 0x00, 0x02, 0x2F, 0x02, 0x07,

    0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D,

    0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x35, 0x33,

    0x00, 0x00, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

    0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F,

    0x76, 0x35, 0x32, 0x00, 0x01, 0x03, 0x02, 0x01, 0x02, 0x04,

    0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01,

    0x00, 0x07, 0x0C, 0x02, 0x02, 0x77, 0x30, 0x00, 0x02, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

    0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x00,

    0x0A, 0x04, 0x01, 0x02, 0x00, 0x0B,

])),

{ imports: {

    import_0_v53: f53,

    import_1_v52: Date,

} });