
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static n(a5, a6) {
FuzzerInjectionPoint(3);
        Object.defineProperty("aN", 1158, { configurable: true, value: a5 });
FuzzerInjectionPoint(4);
        const v7 = a5.length;
FuzzerInjectionPoint(5);
        this[-2] = "aN";
FuzzerInjectionPoint(6);
        super.b ^= v7;
FuzzerInjectionPoint(7);
        return v7;
FuzzerInjectionPoint(8);
    }

    #f;

    #e;

    static g = "-635375739";

}
FuzzerInjectionPoint(13);
new C3();
FuzzerInjectionPoint(14);
new C3();
FuzzerInjectionPoint(15);
new C3();
FuzzerInjectionPoint(16);
const v14 = [-Infinity,-107.39089435523158,-3.0];
FuzzerInjectionPoint(17);
[52039,554392456];
FuzzerInjectionPoint(18);
function F16(a18, a19) {
FuzzerInjectionPoint(19);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
    a19.arguments;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v21 = new F16(v14, F16);
FuzzerInjectionPoint(23);
function f22() {
FuzzerInjectionPoint(24);
    return RangeError = 4527n;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
v21.toString = f22;
FuzzerInjectionPoint(27);
const v25 = new BigInt64Array();
FuzzerInjectionPoint(28);
let v26;
FuzzerInjectionPoint(29);
try { v26 = v25.fill(v21); } catch (e) {}
FuzzerInjectionPoint(30);
function f27() {
FuzzerInjectionPoint(31);
    return f27;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
function f28(a29, a30, a31) {
FuzzerInjectionPoint(34);
    return v26;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v33 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

    0x01, 0x70, 0x02, 0x2F, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x5F, 0x30, 0x5F, 0x76, 0x32, 0x38, 0x00, 0x00, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x32, 0x37, 0x00,

    0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

    0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x00,

    0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v28: f28,

    import_1_v27: f27,

} });