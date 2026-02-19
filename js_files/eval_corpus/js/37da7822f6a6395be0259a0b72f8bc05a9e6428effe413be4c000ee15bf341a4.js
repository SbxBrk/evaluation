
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
        Math.log1p();
FuzzerInjectionPoint(8);
        class C10 {

            static [1000.0];

            #valueOf(a12) {
FuzzerInjectionPoint(11);
            }

            constructor(a14, a15) {
FuzzerInjectionPoint(13);
                super[a15] = a14;
FuzzerInjectionPoint(14);
            }

        }
FuzzerInjectionPoint(16);
        v6 + v6;
FuzzerInjectionPoint(17);
        const v17 = {};
FuzzerInjectionPoint(18);
        function f18() {
FuzzerInjectionPoint(19);
            return v4;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        const v22 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(22);
        const v23 = f0 & f0;
FuzzerInjectionPoint(23);
        v23 - v23;
FuzzerInjectionPoint(24);
        function f25() {
FuzzerInjectionPoint(25);
            return f25;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f25();
FuzzerInjectionPoint(28);
        f25();
FuzzerInjectionPoint(29);
        Int32Array.name = Int32Array;
FuzzerInjectionPoint(30);
        let v29;
FuzzerInjectionPoint(31);
        try { v29 = new Int32Array(Int32Array, Int32Array, 257); } catch (e) {}
FuzzerInjectionPoint(32);
        try { v29.toString(257, v1, v29); } catch (e) {}
FuzzerInjectionPoint(33);
        const v31 = new Int32Array(v22);
FuzzerInjectionPoint(34);
        try { v31.map(); } catch (e) {}
FuzzerInjectionPoint(35);
        const v33 = v2 & v2;
FuzzerInjectionPoint(36);
        v33 >>> v33;
FuzzerInjectionPoint(37);
        v1[v2];
FuzzerInjectionPoint(38);
        function f36(a37, a38) {
FuzzerInjectionPoint(39);
            return f36;
FuzzerInjectionPoint(40);
        }
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    return v1;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f0();
FuzzerInjectionPoint(45);
f0();
FuzzerInjectionPoint(46);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(47);
f0();