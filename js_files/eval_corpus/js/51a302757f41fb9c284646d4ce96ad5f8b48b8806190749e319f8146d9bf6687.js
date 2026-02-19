
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v16 = {

        a: "p",

        m(a5, a6) {
FuzzerInjectionPoint(5);
            try {
FuzzerInjectionPoint(6);
                super.o(-1.7976931348623157e+308, a5, a5, 255, "p", a6);
FuzzerInjectionPoint(7);
            } catch(e8) {
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return this;
FuzzerInjectionPoint(10);
        },

        [-1.7976931348623157e+308](a10) {
FuzzerInjectionPoint(12);
            const v13 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

                0x01, 0x60, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

                0x05, 0x03, 0x01, 0x00, 0x08, 0x0D, 0x03, 0x01, 0x00, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(19);
            v13.exports;
FuzzerInjectionPoint(20);
            delete v13["p"];
FuzzerInjectionPoint(21);
            return 255;
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    v16.a;
FuzzerInjectionPoint(25);
    return v16;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v18 = f0();
FuzzerInjectionPoint(28);
const v19 = f0();
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
try { ("-8").replaceAll("maxByteLength", v19); } catch (e) {}
FuzzerInjectionPoint(31);
try { ("-8").codePointAt(v18); } catch (e) {}
FuzzerInjectionPoint(32);
-9223372036854775808n | -9223372036854775808n;
FuzzerInjectionPoint(33);
let v28 = 1073741825n;
FuzzerInjectionPoint(34);
v28--;
FuzzerInjectionPoint(35);
-7n & -7n;
FuzzerInjectionPoint(36);
const v32 = [268435439,14,-6,9];
FuzzerInjectionPoint(37);
try { v32.toString(); } catch (e) {}
FuzzerInjectionPoint(38);
const v34 = [-1,512,9007199254740991,-128,7,-7,-4,-1055393345,1073741825,-9491];
FuzzerInjectionPoint(39);
[38896,10];
FuzzerInjectionPoint(40);
function f36() {
FuzzerInjectionPoint(41);
    const v38 = d8.getExtrasBindingObject(d8, d8, f36, d8, d8);
FuzzerInjectionPoint(42);
    let v39;
FuzzerInjectionPoint(43);
    try { v39 = v38.trace(v38, "-8", v34, "maxByteLength", "-8"); } catch (e) {}
FuzzerInjectionPoint(44);
    !v39;
FuzzerInjectionPoint(45);
    const v41 = v38.getContinuationPreservedEmbedderData(v38, f36, f36, f36, d8);
FuzzerInjectionPoint(46);
    v41 ?? v41;
FuzzerInjectionPoint(47);
    eval.name = eval;
FuzzerInjectionPoint(48);
    const v44 = eval(v38);
FuzzerInjectionPoint(49);
    try { v44.getContinuationPreservedEmbedderData(); } catch (e) {}
FuzzerInjectionPoint(50);
    let v46;
FuzzerInjectionPoint(51);
    try { v46 = v44.isTraceCategoryEnabled(-9223372036854775808n); } catch (e) {}
FuzzerInjectionPoint(52);
    v46 && v46;
FuzzerInjectionPoint(53);
    return f36;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f36.name;
FuzzerInjectionPoint(56);
const t60 = f36();
FuzzerInjectionPoint(57);
const v50 = t60();
FuzzerInjectionPoint(58);
try { v50(); } catch (e) {}
FuzzerInjectionPoint(59);
%OptimizeMaglevOnNextCall(v50);
FuzzerInjectionPoint(60);
const v52 = f36();
FuzzerInjectionPoint(61);
try { v52(); } catch (e) {}