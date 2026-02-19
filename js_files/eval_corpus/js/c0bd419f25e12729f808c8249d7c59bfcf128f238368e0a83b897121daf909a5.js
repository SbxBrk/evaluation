
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-575935.947790924,-479150.0767148038,-1000000000000.0,0.0];
FuzzerInjectionPoint(2);
([-1.7976931348623157e+308])[0];
FuzzerInjectionPoint(3);
const v6 = [-789.4473265784499,-615747.683827002,0.45147470778125365];
FuzzerInjectionPoint(4);
class C7 {

    static #g = 2147483649;

    valueOf(a9, a10) {
FuzzerInjectionPoint(7);
        function f11() {
FuzzerInjectionPoint(8);
            return a9;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        try {
FuzzerInjectionPoint(11);
            v6.#g;
FuzzerInjectionPoint(12);
        } catch(e13) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        v3.__proto__;
FuzzerInjectionPoint(15);
        const v19 = new SharedArrayBuffer(3290, { maxByteLength: 3290 });
FuzzerInjectionPoint(16);
        new Int16Array(v19);
FuzzerInjectionPoint(17);
        return 9223372036854775807;
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
const v22 = new C7();
FuzzerInjectionPoint(21);
const v23 = v22?.constructor;
FuzzerInjectionPoint(22);
try { new v23(); } catch (e) {}
FuzzerInjectionPoint(23);
new C7();
FuzzerInjectionPoint(24);
const v29 = %WasmStruct();
FuzzerInjectionPoint(25);
delete v6[15];
FuzzerInjectionPoint(26);
const v31 = new C7();
FuzzerInjectionPoint(27);
const v32 = v31?.constructor;
FuzzerInjectionPoint(28);
try { new v32(); } catch (e) {}
FuzzerInjectionPoint(29);
let v35 = ("caller").length;
FuzzerInjectionPoint(30);
v35--;
FuzzerInjectionPoint(31);
const t29 = "ORa";
FuzzerInjectionPoint(32);
t29[1] = "ORa";
FuzzerInjectionPoint(33);
("ORa")?.trimLeft.name;
FuzzerInjectionPoint(34);
new BigInt64Array(172);
FuzzerInjectionPoint(35);
const v46 = new Uint32Array(512);
FuzzerInjectionPoint(36);
const v49 = new Uint8Array(256);
FuzzerInjectionPoint(37);
try { v49.toString(); } catch (e) {}
FuzzerInjectionPoint(38);
Int32Array.prototype;
FuzzerInjectionPoint(39);
new Int32Array(2746);
FuzzerInjectionPoint(40);
const v56 = new Date();
FuzzerInjectionPoint(41);
let v57;
FuzzerInjectionPoint(42);
try { v57 = v56.toLocaleTimeString(); } catch (e) {}
FuzzerInjectionPoint(43);
try { v57.replace(v46, v57); } catch (e) {}
FuzzerInjectionPoint(44);
const v59 = [-4352,64,6,17379,6,1998747641,10,65535,-9881,3];
FuzzerInjectionPoint(45);
const v60 = [1472373649,-31955821,1856386430,268435441,-332199485,-14,4294967297,-2147483648,0];
FuzzerInjectionPoint(46);
let v61;
FuzzerInjectionPoint(47);
try { v61 = v60.lastIndexOf(v46); } catch (e) {}
FuzzerInjectionPoint(48);
v61 + v61;
FuzzerInjectionPoint(49);
const v63 = [-22404,268435439,-22617,0,-1,-63483];
FuzzerInjectionPoint(50);
v63[5];
FuzzerInjectionPoint(51);
class C66 {

    [65536] = 65536;

}
FuzzerInjectionPoint(54);
try { C66.apply(Date, v63); } catch (e) {}
FuzzerInjectionPoint(55);
const v68 = {};
FuzzerInjectionPoint(56);
const v70 = new ArrayBuffer();
FuzzerInjectionPoint(57);
const v72 = new DataView(v70);
FuzzerInjectionPoint(58);
function f73(a74, a75, a76) {
FuzzerInjectionPoint(59);
    const v78 = ({ value: v72 }).value;
FuzzerInjectionPoint(60);
    try { v78.getBigUint64(v59); } catch (e) {}
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f73(f73(v70, f73, DataView), f73, ArrayBuffer);
FuzzerInjectionPoint(63);
%OptimizeFunctionOnNextCall(f73);
FuzzerInjectionPoint(64);
f73();