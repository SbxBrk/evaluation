
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array();
FuzzerInjectionPoint(2);
1215 === 1215;
FuzzerInjectionPoint(3);
new Int8Array();
FuzzerInjectionPoint(4);
-5;
FuzzerInjectionPoint(5);
Float32Array.d = Float32Array;
FuzzerInjectionPoint(6);
function f11(a12) {
FuzzerInjectionPoint(7);
    const v23 = {

        set a(a14) {
FuzzerInjectionPoint(9);
            super[a14] = a14;
FuzzerInjectionPoint(10);
        },

        toString(a16, a17) {
FuzzerInjectionPoint(12);
        },

        next() {
FuzzerInjectionPoint(14);
        },

        n(a20) {
FuzzerInjectionPoint(16);
        },

        [2098](a22) {
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    function f24() {
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    function f25(a26) {
FuzzerInjectionPoint(23);
        f25.length = f25;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    Object.defineProperty(v23, 65536, { enumerable: true, get: f24, set: f25 });
FuzzerInjectionPoint(26);
    const v27 = {};
FuzzerInjectionPoint(27);
    class C28 {

        static {
FuzzerInjectionPoint(29);
            try { this.toString(); } catch (e) {}
FuzzerInjectionPoint(30);
            function f31() {
FuzzerInjectionPoint(31);
                return f31;
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            function f32(a33) {
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
            const v34 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(36);
            const v37 = new Proxy(v34, {});
FuzzerInjectionPoint(37);
            v37.pop();
FuzzerInjectionPoint(38);
            Object.defineProperty(this, -2, { enumerable: true, get: f31, set: f32 });
FuzzerInjectionPoint(39);
        }

    }
FuzzerInjectionPoint(41);
    try { Map(v27); } catch (e) {}
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f11();
FuzzerInjectionPoint(44);
f11();
FuzzerInjectionPoint(45);
%OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(46);
f11();