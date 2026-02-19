
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [10,-6,4096,8,512,512,-1037411396,2147483648,1057280419];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = BigUint64Array.name;
FuzzerInjectionPoint(4);
    new Float32Array();
FuzzerInjectionPoint(5);
    v3.codePointAt();
FuzzerInjectionPoint(6);
    v0++;
FuzzerInjectionPoint(7);
    const v9 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(8);
    const v11 = new DataView(v9);
FuzzerInjectionPoint(9);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(10);
        const v17 = ({ value: v11 }).value;
FuzzerInjectionPoint(11);
        try { v17.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f12();
FuzzerInjectionPoint(14);
    f12();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);