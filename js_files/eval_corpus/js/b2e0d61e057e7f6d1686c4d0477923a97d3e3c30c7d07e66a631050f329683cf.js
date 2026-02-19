
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(3);
    const v7 = {};
FuzzerInjectionPoint(4);
    function f8(a9) {
FuzzerInjectionPoint(5);
        f3(1000, -2019327355);
FuzzerInjectionPoint(6);
        return v7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(v7, "set", { configurable: true, enumerable: true, value: f8 });
FuzzerInjectionPoint(9);
    const v12 = new Proxy(v6, v7);
FuzzerInjectionPoint(10);
    const v13 = `
FuzzerInjectionPoint(11);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(12);
    `;
FuzzerInjectionPoint(13);
    JSON.parse(JSON.stringify({ h: true, type: v13 }));
FuzzerInjectionPoint(14);
    v12[4] = v12;
FuzzerInjectionPoint(15);
    return f8;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
try { f3(); } catch (e) {}
FuzzerInjectionPoint(18);