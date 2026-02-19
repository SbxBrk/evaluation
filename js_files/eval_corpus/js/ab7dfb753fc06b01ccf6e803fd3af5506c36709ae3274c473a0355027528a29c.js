
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = Array(F1);
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    const v8 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(7);
    const v9 = {};
FuzzerInjectionPoint(8);
    function f10(a11) {
FuzzerInjectionPoint(9);
        f5(v8);
FuzzerInjectionPoint(10);
        return a6;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Object.defineProperty(v9, "set", { configurable: true, enumerable: true, value: f10 });
FuzzerInjectionPoint(13);
    const v14 = new Proxy(v8, v9);
FuzzerInjectionPoint(14);
    JSON.parse(JSON.stringify({ h: v4 }, v9, 6));
FuzzerInjectionPoint(15);
    v14[4] = v14;
FuzzerInjectionPoint(16);
    return v4;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
try { f5(); } catch (e) {}
FuzzerInjectionPoint(19);