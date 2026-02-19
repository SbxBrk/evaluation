
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /h\ud808\udf45*/mdy;
FuzzerInjectionPoint(2);
const v1 = /ta[a-z]/dsgi;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v8 = {

        set d(a6) {
FuzzerInjectionPoint(6);
            super[a6] = a6 >>> v0;
FuzzerInjectionPoint(7);
        },

        b: v0,

    };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2.g = f2;
FuzzerInjectionPoint(12);
f2(v1);
FuzzerInjectionPoint(13);
1000000000000.0 * 1000000000000.0;
FuzzerInjectionPoint(14);
Float32Array ?? Float32Array;
FuzzerInjectionPoint(15);
const v17 = new Float32Array();
FuzzerInjectionPoint(16);
const v18 = v17?.subarray;
FuzzerInjectionPoint(17);
try { new v18(true, v0); } catch (e) {}
FuzzerInjectionPoint(18);
532 ?? 532;
FuzzerInjectionPoint(19);
class C22 {

}
FuzzerInjectionPoint(21);
const v23 = [90.38772463432883,-3.0,5.968903574409827];
FuzzerInjectionPoint(22);
const v24 = v23 ?? v23;
FuzzerInjectionPoint(23);
function f25() {
FuzzerInjectionPoint(24);
    const v27 = ([4,-61572,9,1957989437,1073741824,128,-2])?.filter;
FuzzerInjectionPoint(25);
    try { v27.constructor(); } catch (e) {}
FuzzerInjectionPoint(26);
    let v29;
FuzzerInjectionPoint(27);
    try { v29 = new v27(v23); } catch (e) {}
FuzzerInjectionPoint(28);
    v29 ?? v29;
FuzzerInjectionPoint(29);
    v29 ?? v29;
FuzzerInjectionPoint(30);
    for (let v32 = 0; v32 < 5; v32++) {
FuzzerInjectionPoint(31);
        v32 - v32;
FuzzerInjectionPoint(32);
        const v34 = v32 != v32;
FuzzerInjectionPoint(33);
        const v36 = new Float64Array();
FuzzerInjectionPoint(34);
        v36.__proto__ = Uint32Array;
FuzzerInjectionPoint(35);
        function F37(a39) {
FuzzerInjectionPoint(36);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        try { new F37(v24); } catch (e) {}
FuzzerInjectionPoint(39);
        const v43 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(40);
        const v44 = new Float32Array(F37, ...v43, 4096);
FuzzerInjectionPoint(41);
        v44[0] = v44;
FuzzerInjectionPoint(42);
        function F45(a47, a48, a49) {
FuzzerInjectionPoint(43);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(44);
            this.propertyIsEnumerable(C22, v44);
FuzzerInjectionPoint(45);
        }
FuzzerInjectionPoint(46);
        v34 && v34;
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
f25();
FuzzerInjectionPoint(50);
f25();
FuzzerInjectionPoint(51);
%OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(52);
const v54 = f25();
FuzzerInjectionPoint(53);
v54 ?? v54;