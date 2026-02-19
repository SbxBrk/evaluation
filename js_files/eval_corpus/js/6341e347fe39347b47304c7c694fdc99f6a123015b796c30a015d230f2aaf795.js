
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint32Array();
FuzzerInjectionPoint(2);
const v7 = [3.0,-3.0,1000.0];
FuzzerInjectionPoint(3);
function f8(a9) {
FuzzerInjectionPoint(4);
    let v10 = 8;
FuzzerInjectionPoint(5);
    --v10;
FuzzerInjectionPoint(6);
    Int8Array.g = Int8Array;
FuzzerInjectionPoint(7);
    const v13 = new Int8Array(v10);
FuzzerInjectionPoint(8);
    const v14 = v13[127];
FuzzerInjectionPoint(9);
    const v15 = v13[172];
FuzzerInjectionPoint(10);
    function F16(a18, a19, a20, a21) {
FuzzerInjectionPoint(11);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
        new a18(a20, 3030, a9);
FuzzerInjectionPoint(13);
        const v23 = new a18(a18, F16);
FuzzerInjectionPoint(14);
        v23.join(v14);
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    F16.arguments = F16;
FuzzerInjectionPoint(17);
    const v25 = new F16(Int8Array, f8, v13);
FuzzerInjectionPoint(18);
    try { v25.fromCodePoint(); } catch (e) {}
FuzzerInjectionPoint(19);
    const v27 = v25?.constructor;
FuzzerInjectionPoint(20);
    let v28;
FuzzerInjectionPoint(21);
    try { v28 = new v27(Int32Array, Int32Array, Int8Array, Uint16Array); } catch (e) {}
FuzzerInjectionPoint(22);
    const v29 = v28?.constructor;
FuzzerInjectionPoint(23);
    try { new v29(3030, v14, "g", v4); } catch (e) {}
FuzzerInjectionPoint(24);
    const v31 = v25?.constructor;
FuzzerInjectionPoint(25);
    v31.name;
FuzzerInjectionPoint(26);
    let v33;
FuzzerInjectionPoint(27);
    try { v33 = new v31(Uint32Array, v4, Uint32Array, v7); } catch (e) {}
FuzzerInjectionPoint(28);
    const v34 = v33?.constructor;
FuzzerInjectionPoint(29);
    try { new v34(v15, 3, v13, v15, v7, v34, v31); } catch (e) {}
FuzzerInjectionPoint(30);
    function f37() {
FuzzerInjectionPoint(31);
        const v46 = {

            ..."M",

            p(a39, a40) {
FuzzerInjectionPoint(34);
                this[256] = this;
FuzzerInjectionPoint(35);
                a39.toString();
FuzzerInjectionPoint(36);
                return v10;
FuzzerInjectionPoint(37);
            },

            [v10](a43, a44, a45) {
FuzzerInjectionPoint(39);
            },

            d: v25,

        };
FuzzerInjectionPoint(42);
        v46.p(v4);
FuzzerInjectionPoint(43);
        v13[255] &&= "p";
FuzzerInjectionPoint(44);
        return f37;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    f37.caller = f37;
FuzzerInjectionPoint(47);
    const v49 = f37();
FuzzerInjectionPoint(48);
    v49.caller = v49;
FuzzerInjectionPoint(49);
    f37();
FuzzerInjectionPoint(50);
    return a9;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
const t51 = f8(f8);
FuzzerInjectionPoint(53);
t51();
FuzzerInjectionPoint(54);
f8(Int32Array);
FuzzerInjectionPoint(55);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(56);
f8();