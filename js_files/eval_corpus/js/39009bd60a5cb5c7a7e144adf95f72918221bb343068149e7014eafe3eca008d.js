
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6() {
FuzzerInjectionPoint(2);
    BigInt64Array instanceof Int8Array;
FuzzerInjectionPoint(3);
    const v8 = %WasmArray();
FuzzerInjectionPoint(4);
    const v10 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(6);
        const v12 = v11 - v11;
FuzzerInjectionPoint(7);
        v12 & v12;
FuzzerInjectionPoint(8);
        ArrayBuffer.length;
FuzzerInjectionPoint(9);
        let v16;
FuzzerInjectionPoint(10);
        try { v16 = Int32Array(v10, v10, v12); } catch (e) {}
FuzzerInjectionPoint(11);
        const v17 = v16 ?? v16;
FuzzerInjectionPoint(12);
        const v18 = new Int32Array();
FuzzerInjectionPoint(13);
        function F19(a21, a22) {
FuzzerInjectionPoint(14);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        new F19(11, 6);
FuzzerInjectionPoint(17);
        new F19(v17, 7);
FuzzerInjectionPoint(18);
        new F19(7, 567);
FuzzerInjectionPoint(19);
        let v26;
FuzzerInjectionPoint(20);
        try { v26 = v18.map(); } catch (e) {}
FuzzerInjectionPoint(21);
        v26 ?? v26;
FuzzerInjectionPoint(22);
        v26 ?? v26;
FuzzerInjectionPoint(23);
        const v29 = [536870887,6];
FuzzerInjectionPoint(24);
        try { v29.lastIndexOf(ArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f6();
FuzzerInjectionPoint(28);
f6();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(30);
f6();
FuzzerInjectionPoint(31);