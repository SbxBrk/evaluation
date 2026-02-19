
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -1;
FuzzerInjectionPoint(2);
const v4 = new Float32Array(129);
FuzzerInjectionPoint(3);
new BigInt64Array(1453);
FuzzerInjectionPoint(4);
const v10 = new Uint8Array(2);
FuzzerInjectionPoint(5);
function f11() {
FuzzerInjectionPoint(6);
    const v43 = {

        set b(a14) {
FuzzerInjectionPoint(8);
            super[a14] = this;
FuzzerInjectionPoint(9);
            for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(10);
                class C17 {

                    static b = "XcI6";

                    constructor(a19, a20) {
FuzzerInjectionPoint(13);
                    }

                }
FuzzerInjectionPoint(15);
                const v21 = C17();
FuzzerInjectionPoint(16);
                const v22 = new C17();
FuzzerInjectionPoint(17);
                const v23 = v22.__lookupGetter__;
FuzzerInjectionPoint(18);
                try { v23(v21); } catch (e) {}
FuzzerInjectionPoint(19);
                const v26 = new Date();
FuzzerInjectionPoint(20);
                const v27 = [Date,v26];
FuzzerInjectionPoint(21);
                try { ("-5").valueOf("-5", this, "-5"); } catch (e) {}
FuzzerInjectionPoint(22);
                const v31 = gc();
FuzzerInjectionPoint(23);
                v31 ?? v31;
FuzzerInjectionPoint(24);
                v27.pop();
FuzzerInjectionPoint(25);
                const v34 = %WasmStruct();
FuzzerInjectionPoint(26);
                function f35() {
FuzzerInjectionPoint(27);
                    return this;
FuzzerInjectionPoint(28);
                }
FuzzerInjectionPoint(29);
                class C36 extends f35 {

                }
FuzzerInjectionPoint(31);
                const v37 = [-1.158936777539946,-2.2250738585072014e-308,-1.0,6.134299388218427e+307,-169983.6292139975,-1.7976931348623157e+308,-487.91918319626836,-1.0,-525.5677785932337,-2.2912408544758627];
FuzzerInjectionPoint(32);
                const v38 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(33);
                v38[5] = v38;
FuzzerInjectionPoint(34);
                for (let v39 = 0; v39 < 5; v39++) {
FuzzerInjectionPoint(35);
                    const v40 = v39.__proto__;
FuzzerInjectionPoint(36);
                    try { v40.toExponential(v37); } catch (e) {}
FuzzerInjectionPoint(37);
                }
FuzzerInjectionPoint(38);
                v1 %= 30899;
FuzzerInjectionPoint(39);
                try { this.forEach(BigInt64Array, 10, Uint8Array, v4, v38); } catch (e) {}
FuzzerInjectionPoint(40);
            }
FuzzerInjectionPoint(41);
        },

    };
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
const v44 = f11();
FuzzerInjectionPoint(45);
const v45 = f11();
FuzzerInjectionPoint(46);
const v46 = f11();
FuzzerInjectionPoint(47);
v10[10];
FuzzerInjectionPoint(48);
new Uint8Array(Float32Array);
FuzzerInjectionPoint(49);
new Float32Array(512);
FuzzerInjectionPoint(50);
new Float64Array(122);
FuzzerInjectionPoint(51);
/W5(a)\1/mugiy;
FuzzerInjectionPoint(52);
const v55 = /a.N(?:ab|cde)abc|def|ghi+/musy;
FuzzerInjectionPoint(53);
const v56 = /([^123]*)/vsgy;
FuzzerInjectionPoint(54);
let [,v58,v59,v60] = v4;
FuzzerInjectionPoint(55);
try { v59(); } catch (e) {}
FuzzerInjectionPoint(56);
const v62 = new Map();
FuzzerInjectionPoint(57);
const v64 = [[v44,Map],v62,v45,f11];
FuzzerInjectionPoint(58);
[v55,v55,v46];
FuzzerInjectionPoint(59);
class C66 {

    static {
FuzzerInjectionPoint(61);
        super.a = v64;
FuzzerInjectionPoint(62);
    }

    static #o(a69, a70, a71) {
FuzzerInjectionPoint(64);
        return v56;
FuzzerInjectionPoint(65);
    }

}