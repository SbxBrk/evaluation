
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #a = "symbol";

    static 6;

    ["symbol"] = 2.4749643264609624e+307;

    h;

    static {
FuzzerInjectionPoint(7);
        %VerifyType(this);
FuzzerInjectionPoint(8);
        let f = -146.7273171781029;
FuzzerInjectionPoint(9);
        const v7 = super[f];
FuzzerInjectionPoint(10);
        try { v7(this, v7, this, v7); } catch (e) {}
FuzzerInjectionPoint(11);
    }

    static #d = "symbol";

    4294967296;

    #e;

    static #f = -146.7273171781029;

}
FuzzerInjectionPoint(17);
const v9 = new C3();
FuzzerInjectionPoint(18);
const v10 = new C3();
FuzzerInjectionPoint(19);
const v11 = new C3();
FuzzerInjectionPoint(20);
const v12 = [-2.220446049250313e-16,521326.9472924608,0.028142355080807646,275517.97037366475,4.940529643753553,1.7976931348623157e+308,2.9549944736796263];
FuzzerInjectionPoint(21);
[-407.93751109418565,58.2581357458771];
FuzzerInjectionPoint(22);
[1.0,2.2250738585072014e-308,-1000000000000.0,1000000000.0,-2.029997600504787,257.11901645965804];
FuzzerInjectionPoint(23);
[-4294967297,536870887,-53814];
FuzzerInjectionPoint(24);
[-9007199254740990,2147483649,1073741825,-1987992850,-37076];
FuzzerInjectionPoint(25);
let v17 = [4096,512,2,54689,-28003,-5];
FuzzerInjectionPoint(26);
const v18 = [-29217,-12,294445344,536870887,268435440,-268435456,-50412,41926,4096,615240294];
FuzzerInjectionPoint(27);
[-5];
FuzzerInjectionPoint(28);
[-1819514575,8,10000,-1916229349,2147483647];
FuzzerInjectionPoint(29);
C3 & v11;
FuzzerInjectionPoint(30);
v10.__proto__ = "symbol";
FuzzerInjectionPoint(31);
const v25 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x08,

    0x01, 0x60, 0x04, 0x7F, 0x7F, 0x7C, 0x7C, 0x00, 0x03, 0x01,

    0x00, 0x04, 0x01, 0x00, 0x05, 0x03, 0x01, 0x04, 0x08, 0x0D,

    0x03, 0x01, 0x00, 0x00, 0x06, 0x08, 0x01, 0x7F, 0x00, 0x41,

    0xAA, 0x87, 0x7E, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77, 0x67,

    0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(39);
const v26 = v25.exports;
FuzzerInjectionPoint(40);
v17 = v18;
FuzzerInjectionPoint(41);
try { v9.setUint8(v26, v12); } catch (e) {}