
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C5 {

}
FuzzerInjectionPoint(3);
const v6 = [90.38772463432883,-3.0,5.968903574409827];
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    const v9 = ([4,-61572,9,1957989437,1073741824,128,-2])?.filter;
FuzzerInjectionPoint(6);
    try { v9.constructor(); } catch (e) {}
FuzzerInjectionPoint(7);
    let v11;
FuzzerInjectionPoint(8);
    try { v11 = v9(v6); } catch (e) {}
FuzzerInjectionPoint(9);
    v11 ?? v11;
FuzzerInjectionPoint(10);
    v11 ?? v11;
FuzzerInjectionPoint(11);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(12);
        v14 - v14;
FuzzerInjectionPoint(13);
        const v16 = v14 != v14;
FuzzerInjectionPoint(14);
        const v18 = ~-663532.7850352083;
FuzzerInjectionPoint(15);
        v18 != v18;
FuzzerInjectionPoint(16);
        new Uint16Array(255);
FuzzerInjectionPoint(17);
        new Int8Array();
FuzzerInjectionPoint(18);
        const v25 = new Float64Array();
FuzzerInjectionPoint(19);
        v25.__proto__ = Uint32Array;
FuzzerInjectionPoint(20);
        function F26(a28) {
FuzzerInjectionPoint(21);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        try { new F26(); } catch (e) {}
FuzzerInjectionPoint(24);
        const v31 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(25);
        const v32 = new Float32Array(F26, ...v31, 4096);
FuzzerInjectionPoint(26);
        v32[0] = v32;
FuzzerInjectionPoint(27);
        function F33(a35, a36, a37) {
FuzzerInjectionPoint(28);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
            this.propertyIsEnumerable(C5, v32);
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
        v16 && v16;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f7();
FuzzerInjectionPoint(35);
f7();
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(37);
f7();