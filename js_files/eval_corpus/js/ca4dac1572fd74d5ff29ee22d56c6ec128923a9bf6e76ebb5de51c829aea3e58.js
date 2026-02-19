
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = -48309;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
const v5 = Array(v3);
FuzzerInjectionPoint(7);
function f8(a9, a10) {
FuzzerInjectionPoint(8);
    const v11 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(9);
    const v12 = {};
FuzzerInjectionPoint(10);
    function f13(a14) {
FuzzerInjectionPoint(11);
        f8(1000, -2019327355);
FuzzerInjectionPoint(12);
        return v5;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    Object.defineProperty(v12, "set", { configurable: true, enumerable: true, value: f13 });
FuzzerInjectionPoint(15);
    const v17 = new Proxy(v11, v12);
FuzzerInjectionPoint(16);
    const v18 = `
FuzzerInjectionPoint(17);
    `;
FuzzerInjectionPoint(18);
    JSON.parse(JSON.stringify({ h: v5, type: a10 }));
FuzzerInjectionPoint(19);
    v17[4] = v17;
FuzzerInjectionPoint(20);
    return v5;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
try { f8(); } catch (e) {}
FuzzerInjectionPoint(23);