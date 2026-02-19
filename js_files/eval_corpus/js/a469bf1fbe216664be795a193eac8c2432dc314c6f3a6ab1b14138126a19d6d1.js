
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = 1073741825;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = new F2();
FuzzerInjectionPoint(6);
const v6 = new F2();
FuzzerInjectionPoint(7);
const v8 = Array(v6, v5);
FuzzerInjectionPoint(8);
function f11(a12, a13) {
FuzzerInjectionPoint(9);
    const v14 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(10);
    const v15 = {};
FuzzerInjectionPoint(11);
    function f16(a17) {
FuzzerInjectionPoint(12);
        f11(1000, -2019327355, a17, a17, a17);
FuzzerInjectionPoint(13);
        return F2;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    Object.defineProperty(v15, "set", { configurable: true, enumerable: true, value: f16 });
FuzzerInjectionPoint(16);
    const v20 = new Proxy(v14, v15);
FuzzerInjectionPoint(17);
    const v24 = JSON.parse(JSON.stringify({ h: v8 }, v6, true, undefined));
FuzzerInjectionPoint(18);
    v20[4] = v20;
FuzzerInjectionPoint(19);
    return v24;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
try { f11(); } catch (e) {}
FuzzerInjectionPoint(22);