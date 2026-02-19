
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Set();
FuzzerInjectionPoint(2);
try { Set.forEach(); } catch (e) {}
FuzzerInjectionPoint(3);
Uint32Array.h = Uint32Array;
FuzzerInjectionPoint(4);
new Uint32Array(4);
FuzzerInjectionPoint(5);
~10;
FuzzerInjectionPoint(6);
const v10 = new Int16Array(10);
FuzzerInjectionPoint(7);
v10[8] = v10;
FuzzerInjectionPoint(8);
new Float64Array(2369);
FuzzerInjectionPoint(9);
new Float64Array(Float64Array, Float64Array, Float64Array);
FuzzerInjectionPoint(10);
Uint32Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(11);
class C20 {

    constructor(a22, a23, a24) {
FuzzerInjectionPoint(13);
        a23 ?? a23;
FuzzerInjectionPoint(14);
        a24 ?? a24;
FuzzerInjectionPoint(15);
        function f27() {
FuzzerInjectionPoint(16);
            a22 | a22;
FuzzerInjectionPoint(17);
            const v30 = new Uint32Array(a22, a22);
FuzzerInjectionPoint(18);
            const v31 = v30.entries();
FuzzerInjectionPoint(19);
            try { v31.every(this); } catch (e) {}
FuzzerInjectionPoint(20);
            const v33 = v31.next();
FuzzerInjectionPoint(21);
            v33.value = v33;
FuzzerInjectionPoint(22);
            return f27;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        const v34 = f27();
FuzzerInjectionPoint(25);
        f27();
FuzzerInjectionPoint(26);
        const v36 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(27);
        function f37(a38, a39) {
FuzzerInjectionPoint(28);
            a39 ?? a39;
FuzzerInjectionPoint(29);
            %OptimizeFunctionOnNextCall(v34);
FuzzerInjectionPoint(30);
            v34();
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        v36.toString = f37;
FuzzerInjectionPoint(33);
        class C43 extends Set {

            [v36] = v36;

        }
FuzzerInjectionPoint(36);
    }

}
FuzzerInjectionPoint(38);
C20.length = C20;
FuzzerInjectionPoint(39);
new C20();