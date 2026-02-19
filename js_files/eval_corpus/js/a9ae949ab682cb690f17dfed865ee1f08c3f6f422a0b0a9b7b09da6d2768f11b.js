
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-2106628158,0,-1013819009,1328679272,6,-2,2147483648,-50134,-17205,-206592434];
FuzzerInjectionPoint(2);
const v3 = [-10,10,-2147483649,127,60744,38882,31280,-23071,255];
FuzzerInjectionPoint(3);
function F4(a6, a7, a8) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f9() {
FuzzerInjectionPoint(6);
        return v2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f10(a11) {
FuzzerInjectionPoint(9);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(10);
            const v12 = [-983.5358627331157,0.5495627215473591,-1000000.0,-0.5076567772789726,0.16127806890355467];
FuzzerInjectionPoint(11);
            with (/\11/msgiy) {
FuzzerInjectionPoint(12);
                for (let v14 = 0; v14 < 12; v14++) {
FuzzerInjectionPoint(13);
                    f9();
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
                v12 != source;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f9, set: f10 });
FuzzerInjectionPoint(20);
    this.a = a6;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new F4(v3, "Zzj", "undefined");
FuzzerInjectionPoint(23);
[2.220446049250313e-16];
FuzzerInjectionPoint(24);