
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.7494214849775932,316216.4987450703,0.04852595334522636,0.7110484197614129,-1.7976931348623157e+308];
FuzzerInjectionPoint(2);
let v1 = [-10,10,-2147483649,127,60744,38882,31280,-23071,255];
FuzzerInjectionPoint(3);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        return F2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f8(a9) {
FuzzerInjectionPoint(9);
        with (/\11/msgiy) {
FuzzerInjectionPoint(10);
            v1 **= v0;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return a9;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f7, set: f8 });
FuzzerInjectionPoint(15);
    this.a = a4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v11 = new F2();
FuzzerInjectionPoint(18);
new F2(v0, v11, v0);
FuzzerInjectionPoint(19);