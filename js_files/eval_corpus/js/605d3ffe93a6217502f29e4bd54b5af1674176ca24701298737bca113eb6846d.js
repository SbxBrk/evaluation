
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function F10(a12, a13, a14, a15) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
gc();
FuzzerInjectionPoint(10);
[1e-15,0.8046759881276907,1.7976931348623157e+308,0.5007935518916211,2.0495276141827913e+307,-2.0,-4.0];
FuzzerInjectionPoint(11);
[-406657516,-1580802474,1,-9007199254740992,1073741824,-727491690,-45659,7,2147483647];
FuzzerInjectionPoint(12);
[-894110444,-4096,-4294967297,1852954029];
FuzzerInjectionPoint(13);
[-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];
FuzzerInjectionPoint(14);
function f25() {
FuzzerInjectionPoint(15);
    [536870912,4];
FuzzerInjectionPoint(16);
    function f27(a28) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const t17 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(19);
    t17[Symbol] = f27;
FuzzerInjectionPoint(20);
    /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(21);
    const v39 = {

        m(a32, a33, a34) {
FuzzerInjectionPoint(23);
            let v35 = new WebAssembly.Tag({parameters: ["i32", "f32", "f64", "f64"]});
FuzzerInjectionPoint(24);
            function f36() {
FuzzerInjectionPoint(25);
            }
FuzzerInjectionPoint(26);
            function f37(a38) {
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            Object.defineProperty(Symbol, "g", { enumerable: true, get: f36, set: f37 });
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    try { v39.m(); } catch (e) {}
FuzzerInjectionPoint(32);
    return f25;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f25();
FuzzerInjectionPoint(35);
const v42 = f25();
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(v42);
FuzzerInjectionPoint(37);
v42();