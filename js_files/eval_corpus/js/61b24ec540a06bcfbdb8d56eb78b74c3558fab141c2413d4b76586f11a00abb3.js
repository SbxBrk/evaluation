
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(Uint32Array);
FuzzerInjectionPoint(2);
const v5 = [v2,v2,v2];
FuzzerInjectionPoint(3);
const v6 = [3.0,-3.0,1000.0];
FuzzerInjectionPoint(4);
function f7(a8) {
FuzzerInjectionPoint(5);
    Int8Array.g = Int8Array;
FuzzerInjectionPoint(6);
    const v11 = new Int8Array(256);
FuzzerInjectionPoint(7);
    v11[127];
FuzzerInjectionPoint(8);
    v11[172];
FuzzerInjectionPoint(9);
    function F14(a16, a17, a18, a19) {
FuzzerInjectionPoint(10);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
        new a16(a18, 3030, a8);
FuzzerInjectionPoint(12);
        new a16(a16, F14);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    F14.arguments = F14;
FuzzerInjectionPoint(15);
    const v22 = new F14(Int8Array, f7, v11, v11);
FuzzerInjectionPoint(16);
    const v23 = v22?.constructor;
FuzzerInjectionPoint(17);
    try { new v23(Int32Array, Int32Array, Int8Array, Uint16Array); } catch (e) {}
FuzzerInjectionPoint(18);
    const v25 = v22?.constructor;
FuzzerInjectionPoint(19);
    try { new v25(Uint32Array, v5, Uint32Array, v6); } catch (e) {}
FuzzerInjectionPoint(20);
    function f28() {
FuzzerInjectionPoint(21);
        const v36 = {

            ..."M",

            p(a30, a31) {
FuzzerInjectionPoint(24);
                return 256;
FuzzerInjectionPoint(25);
            },

            [256](a33, a34, a35) {
FuzzerInjectionPoint(27);
            },

            d: v22,

        };
FuzzerInjectionPoint(30);
        try { v36.p(v2); } catch (e) {}
FuzzerInjectionPoint(31);
        v11[255] &&= "p";
FuzzerInjectionPoint(32);
        return f28;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    f28();
FuzzerInjectionPoint(35);
    f28();
FuzzerInjectionPoint(36);
    class C41 {

    }
FuzzerInjectionPoint(38);
    return a8;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v42 = f7(f7);
FuzzerInjectionPoint(41);
v42(v6, v42, 3030, v5);
FuzzerInjectionPoint(42);
f7(Int32Array);
FuzzerInjectionPoint(43);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(44);
f7(Uint32Array);