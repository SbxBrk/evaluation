
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(3);
    const v6 = {};
FuzzerInjectionPoint(4);
    function f7(a8) {
FuzzerInjectionPoint(5);
        return f2(1000, -2019327355);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(v6, "set", { configurable: true, enumerable: true, value: f7 });
FuzzerInjectionPoint(8);
    const v11 = new Proxy(v5, v6);
FuzzerInjectionPoint(9);
    const v12 = `
FuzzerInjectionPoint(10);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(11);
    `;
FuzzerInjectionPoint(12);
    JSON.parse(JSON.stringify({ type: v12 }));
FuzzerInjectionPoint(13);
    v11[4] = v11;
FuzzerInjectionPoint(14);
    return -2019327355;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
try { f2(1000, f2); } catch (e) {}
FuzzerInjectionPoint(17);