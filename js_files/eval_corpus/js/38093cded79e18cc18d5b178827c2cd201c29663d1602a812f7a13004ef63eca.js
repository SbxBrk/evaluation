
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array();
FuzzerInjectionPoint(2);
class C6 {

}
FuzzerInjectionPoint(4);
[90.38772463432883,-3.0,5.968903574409827];
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(8);
        let v12;
FuzzerInjectionPoint(9);
        try { v12 = Float64Array.findIndex(); } catch (e) {}
FuzzerInjectionPoint(10);
        try { v12.forEach(); } catch (e) {}
FuzzerInjectionPoint(11);
        function F14(a16) {
FuzzerInjectionPoint(12);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v18 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(15);
        new Float32Array(F14, ...v18);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f8.call();
FuzzerInjectionPoint(19);
f8();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(21);
f8();