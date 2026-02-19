
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(4);
FuzzerInjectionPoint(2);
function f5(a6, a7) {
FuzzerInjectionPoint(3);
    const v8 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(4);
    const v9 = {};
FuzzerInjectionPoint(5);
    function f10(a11) {
FuzzerInjectionPoint(6);
        f5(1000, -2019327355);
FuzzerInjectionPoint(7);
        return a11;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(v9, "set", { configurable: true, enumerable: true, value: f10 });
FuzzerInjectionPoint(10);
    const v14 = new Proxy(v8, v9);
FuzzerInjectionPoint(11);
    const v15 = `
FuzzerInjectionPoint(12);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(13);
    `;
FuzzerInjectionPoint(14);
    JSON.parse(JSON.stringify({ h: v2, type: v15 }));
FuzzerInjectionPoint(15);
    v14[4] = v14;
FuzzerInjectionPoint(16);
    return v9;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
try { f5(); } catch (e) {}
FuzzerInjectionPoint(19);