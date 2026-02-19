
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-2106628158,0,-1013819009,1328679272,6,-2,2147483648,-50134,-17205,-206592434];
FuzzerInjectionPoint(2);
const v4 = [-8350,7,-268435456,-38727,53737,1073741824,9];
FuzzerInjectionPoint(3);
const v5 = [-10,10,-2147483649,127,60744,38882,31280,-23071,255];
FuzzerInjectionPoint(4);
function F6(a8, a9, a10) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    function f11() {
FuzzerInjectionPoint(7);
        return v3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f12(a13) {
FuzzerInjectionPoint(10);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(11);
            const v14 = [-983.5358627331157,0.5495627215473591,-1000000.0,-0.5076567772789726,0.16127806890355467];
FuzzerInjectionPoint(12);
            const v15 = /\11/msgiy;
FuzzerInjectionPoint(13);
            Object.defineProperty(v15, "v17", { writable: true, configurable: true, enumerable: true, value: a13 });
FuzzerInjectionPoint(14);
            with (v15) {
FuzzerInjectionPoint(15);
                for (let v16 = 0; v16 < 12; v16++) {
FuzzerInjectionPoint(16);
                    f11();
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                v14 != source;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f11, set: f12 });
FuzzerInjectionPoint(23);
    this.a = a8;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
new F6(v3, "undefined", "undefined");
FuzzerInjectionPoint(26);
new F6(v5, "Zzj", "undefined");
FuzzerInjectionPoint(27);
new F6(v4, "function", "function");
FuzzerInjectionPoint(28);
const t27 = [2.220446049250313e-16];
FuzzerInjectionPoint(29);
t27.length = 3698;
FuzzerInjectionPoint(30);