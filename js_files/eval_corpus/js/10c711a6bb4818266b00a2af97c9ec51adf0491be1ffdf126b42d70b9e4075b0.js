
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array(16);
FuzzerInjectionPoint(2);
new Uint8Array(127);
FuzzerInjectionPoint(3);
new Int16Array(0);
FuzzerInjectionPoint(4);
const v15 = [-2106628158,0,-1013819009,1328679272,6,-2,2147483648,-50134,-17205,-206592434];
FuzzerInjectionPoint(5);
const v16 = [-8350,7,-268435456,-38727,53737,1073741824,9];
FuzzerInjectionPoint(6);
const v17 = [-10,10,-2147483649,127,60744,38882,31280,-23071,255];
FuzzerInjectionPoint(7);
function F18(a20, a21, a22) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    function f23() {
FuzzerInjectionPoint(10);
        return v15;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f24(a25) {
FuzzerInjectionPoint(13);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(14);
            const v26 = [-983.5358627331157,0.5495627215473591,-1000000.0,-0.5076567772789726,0.16127806890355467];
FuzzerInjectionPoint(15);
            const v27 = /\11/msgiy;
FuzzerInjectionPoint(16);
            Object.defineProperty(v27, "v17", { writable: true, configurable: true, enumerable: true, value: a25 });
FuzzerInjectionPoint(17);
            with (v27) {
FuzzerInjectionPoint(18);
                for (let v28 = 0; v28 < 12; v28++) {
FuzzerInjectionPoint(19);
                    f23();
FuzzerInjectionPoint(20);
                }
FuzzerInjectionPoint(21);
                v26 != source;
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
            const v32 = [1,10,-9223372036854775808,512,3];
FuzzerInjectionPoint(24);
            const v33 = [-16,36734,-2042238331,-43117,7,-526063823,-1353729957,-1];
FuzzerInjectionPoint(25);
            try { v33.toSorted(v32); } catch (e) {}
FuzzerInjectionPoint(26);
            Float32Array.prototype;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f23, set: f24 });
FuzzerInjectionPoint(30);
    this.a = a20;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
new F18(v15, "undefined", "undefined");
FuzzerInjectionPoint(33);
new F18(v17, "Zzj", "undefined");
FuzzerInjectionPoint(34);
new F18(v16, "function", "function");
FuzzerInjectionPoint(35);
const t34 = [2.220446049250313e-16];
FuzzerInjectionPoint(36);
t34.length = 3698;
FuzzerInjectionPoint(37);