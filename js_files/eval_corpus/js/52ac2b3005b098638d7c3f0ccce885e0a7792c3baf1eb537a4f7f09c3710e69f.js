
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
const t0 = 2991;
FuzzerInjectionPoint(3);
t0(242, 109, Float32Array, Int16Array);
FuzzerInjectionPoint(4);
} catch (e) {}
FuzzerInjectionPoint(5);
const v9 = {};
FuzzerInjectionPoint(6);
function f10(a11, a12) {
FuzzerInjectionPoint(7);
    function f13() {
FuzzerInjectionPoint(8);
        return f10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    class C14 {

        constructor(a16, a17, a18, a19) {
FuzzerInjectionPoint(12);
            for (const v20 in a12) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            const v21 = this.constructor;
FuzzerInjectionPoint(15);
            v21?.[14];
FuzzerInjectionPoint(16);
            const v23 = (2991).buffer;
FuzzerInjectionPoint(17);
            v9.a;
FuzzerInjectionPoint(18);
            const v25 = new Uint16Array(v23);
FuzzerInjectionPoint(19);
            try { new v21(v25, C14, a12, a11, C14); } catch (e) {}
FuzzerInjectionPoint(20);
            this.constructor = f13;
FuzzerInjectionPoint(21);
            const v27 = this.constructor;
FuzzerInjectionPoint(22);
            let v28;
FuzzerInjectionPoint(23);
            try { v28 = new v27(); } catch (e) {}
FuzzerInjectionPoint(24);
            v28.length;
FuzzerInjectionPoint(25);
            for (let [i32, i33] = (() => {
FuzzerInjectionPoint(26);
                    0 >> 0;
FuzzerInjectionPoint(27);
                    return [0, Int16Array];
FuzzerInjectionPoint(28);
                })();

                i32;

                ) {
FuzzerInjectionPoint(31);
            }
FuzzerInjectionPoint(32);
        }

        [Int32Array] = Int16Array;

        [Int16Array] = C14;

    }
FuzzerInjectionPoint(36);
    new C14();
FuzzerInjectionPoint(37);
    return 242;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f10();