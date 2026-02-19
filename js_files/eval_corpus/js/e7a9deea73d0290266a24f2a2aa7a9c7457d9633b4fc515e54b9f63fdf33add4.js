
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3;
FuzzerInjectionPoint(2);
try { v3 = ("n").substring(9007199254740990, 9007199254740990); } catch (e) {}
FuzzerInjectionPoint(3);
let v5;
FuzzerInjectionPoint(4);
try { v5 = v3["setHours"]("n"); } catch (e) {}
FuzzerInjectionPoint(5);
const v7 = [v5];
FuzzerInjectionPoint(6);
Reflect.apply(("n").startsWith, "n", v7);
FuzzerInjectionPoint(7);
class C10 {

    ["n"];

    d;

    static get e() {
FuzzerInjectionPoint(11);
        function f13() {
FuzzerInjectionPoint(12);
            return Int16Array();
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        new BigUint64Array();
FuzzerInjectionPoint(15);
        const v18 = new Uint8ClampedArray("n");
FuzzerInjectionPoint(16);
        const v19 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(22);
        new Float64Array(this, C10, 9007199254740990);
FuzzerInjectionPoint(23);
        return v18;
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
const v22 = new C10();
FuzzerInjectionPoint(27);
const v23 = v22 & 9007199254740990;
FuzzerInjectionPoint(28);
let v24 = C10.e;
FuzzerInjectionPoint(29);
v24.__proto__;
FuzzerInjectionPoint(30);
const v26 = new C10();
FuzzerInjectionPoint(31);
{ maxByteLength: 257 } - Math;
FuzzerInjectionPoint(32);
[-573805.233431864,v26];
FuzzerInjectionPoint(33);
v24 = v23;