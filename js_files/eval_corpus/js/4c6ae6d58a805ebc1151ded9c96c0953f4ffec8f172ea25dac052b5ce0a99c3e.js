
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = v2++;
FuzzerInjectionPoint(5);
        const v4 = v3 - v3;
FuzzerInjectionPoint(6);
        const v6 = ArrayBuffer.length;
FuzzerInjectionPoint(7);
        v6 + v6;
FuzzerInjectionPoint(8);
        const v8 = {};
FuzzerInjectionPoint(9);
        function f9() {
FuzzerInjectionPoint(10);
            return v4;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        const v13 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(13);
        Int32Array.name = Int32Array;
FuzzerInjectionPoint(14);
        let v15;
FuzzerInjectionPoint(15);
        try { v15 = new Int32Array(Int32Array, Int32Array, 257); } catch (e) {}
FuzzerInjectionPoint(16);
        try { v15.toString(); } catch (e) {}
FuzzerInjectionPoint(17);
        const v17 = new Int32Array(v13);
FuzzerInjectionPoint(18);
        try { v17.map(); } catch (e) {}
FuzzerInjectionPoint(19);
        const v19 = v2 & v2;
FuzzerInjectionPoint(20);
        v19 >>> v19;
FuzzerInjectionPoint(21);
        const v21 = v1[v2];
FuzzerInjectionPoint(22);
        v21 != v21;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);