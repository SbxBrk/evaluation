
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = Array();
FuzzerInjectionPoint(5);
v5[202] = F0;
FuzzerInjectionPoint(6);
function f8(a9, a10) {
FuzzerInjectionPoint(7);
    const v11 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(8);
    const v12 = {};
FuzzerInjectionPoint(9);
    function f13(a14) {
FuzzerInjectionPoint(10);
        return f8(1000, -2019327355);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Object.defineProperty(v12, "set", { configurable: true, enumerable: true, value: f13 });
FuzzerInjectionPoint(13);
    const v17 = new Proxy(v11, v12);
FuzzerInjectionPoint(14);
    const v18 = `
FuzzerInjectionPoint(15);
    `;
FuzzerInjectionPoint(16);
    JSON.parse(JSON.stringify({ h: v5 }));
FuzzerInjectionPoint(17);
    v17[4] = v17;
FuzzerInjectionPoint(18);
    return -2019327355;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
try { f8(); } catch (e) {}
FuzzerInjectionPoint(21);